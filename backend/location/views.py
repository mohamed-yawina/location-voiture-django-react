from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Voiture, Commentaire, Reservation, Profil
from .serializers import (
    VoitureSerializer,
    CommentaireSerializer,
    ReservationSerializer,
    ProfilSerializer,
    
)

from account.serializers import SignUpSerializer

from django.contrib.auth.models import User

import stripe
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail
import json


# -------------------- Voiture --------------------

@api_view(['GET'])
def get_all_voitures(request):
    voitures = Voiture.objects.all()
    serializer = VoitureSerializer(voitures, many=True)
    return Response({"voitures": serializer.data})

@api_view(['GET'])
def get_by_id_voiture(request, pk):
    voiture = get_object_or_404(Voiture, id=pk)
    serializer = VoitureSerializer(voiture)
    return Response({"voiture": serializer.data})

@api_view(['POST'])
def create_voiture(request):
    serializer = VoitureSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
def update_voiture(request, pk):
    voiture = get_object_or_404(Voiture, pk=pk)
    serializer = VoitureSerializer(voiture, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def delete_voiture(request, pk):
    voiture = get_object_or_404(Voiture, pk=pk)
    voiture.delete()
    return Response({"message": "Voiture supprimée"}, status=204)


# -------------------- Utilisateurs / Profils --------------------

@api_view(['GET'])
def get_all_users(request):
    profils = Profil.objects.all()
    serializer = ProfilSerializer(profils, many=True)
    return Response({"users": serializer.data})

@api_view(['GET'])
def get_user_by_id(request, pk):
    profil = get_object_or_404(Profil, id=pk)
    serializer = ProfilSerializer(profil)
    return Response({"user": serializer.data})

@api_view(['POST'])
def create_user(request):
    serializer = SignUpSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


# -------------------- Commentaires --------------------

@api_view(['GET'])
def get_all_commentaires(request):
    commentaires = Commentaire.objects.all()
    serializer = CommentaireSerializer(commentaires, many=True)
    return Response({"commentaires": serializer.data})

@api_view(['POST'])
def ajouter_commentaire(request):
    serializer = CommentaireSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
def update_commentaire(request, pk):
    commentaire = get_object_or_404(Commentaire, pk=pk)
    serializer = CommentaireSerializer(commentaire, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def delete_commentaire(request, pk):
    commentaire = get_object_or_404(Commentaire, pk=pk)
    commentaire.delete()
    return Response({"message": "Commentaire supprimé"}, status=204)


# -------------------- Réservations --------------------

@api_view(['GET'])
def get_all_reservations(request):
    reservations = Reservation.objects.all()
    serializer = ReservationSerializer(reservations, many=True)
    return Response({"reservations": serializer.data})

@api_view(['GET'])
def get_reservation(request, pk):
    reservation = get_object_or_404(Reservation, pk=pk)
    serializer = ReservationSerializer(reservation)
    return Response(serializer.data)

@api_view(['POST'])
def create_reservation(request):
    serializer = ReservationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
def update_reservation(request, pk):
    reservation = get_object_or_404(Reservation, pk=pk)
    serializer = ReservationSerializer(reservation, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def delete_reservation(request, pk):
    reservation = get_object_or_404(Reservation, pk=pk)
    reservation.delete()
    return Response({"message": "Réservation supprimée"}, status=204)

stripe.api_key = settings.STRIPE_SECRET_KEY
@csrf_exempt
def create_checkout_session(request):
    data = json.loads(request.body)

    user_email = data.get("email")
    amount = data.get("amount")  # en dirhams, ex: 108.29

    if not user_email or not amount:
        return JsonResponse({"error": "email et amount requis"}, status=400)

    try:
        amount_cents = int(float(amount) * 100)  # ex: 108.29 -> 10829
    except ValueError:
        return JsonResponse({"error": "Montant invalide"}, status=400)

    session = stripe.checkout.Session.create(
        payment_method_types=['card'],
        line_items=[{
            'price_data': {
                'currency': 'mad',
                'product_data': {
                    'name': 'Réservation voiture',
                },
                'unit_amount': amount_cents,
            },
            'quantity': 1,
        }],
        mode='payment',
        customer_email=user_email,
        success_url='http://localhost:5173/?session_id={CHECKOUT_SESSION_ID}',
        cancel_url='http://localhost:3000/cancel',
    )
    return JsonResponse({'url': session.url})

def send_payment_success_email(to_email):
    subject = "Confirmation de paiement"
    message = "Bonjour,\n\nVotre paiement a été effectué avec succès. Merci pour votre achat !"
    from_email = None  # utilisera DEFAULT_FROM_EMAIL
    recipient_list = [to_email]
    
    send_mail(subject, message, from_email, recipient_list)

@api_view(['GET'])
def verify_payment(request):
    session_id = request.GET.get("session_id")
    if not session_id:
        return JsonResponse({'error': 'session_id manquant'}, status=400)

    try:
        session = stripe.checkout.Session.retrieve(session_id)

        if session.payment_status == 'paid':
            email = session.get('customer_email')
            if email:
                send_mail(
                    "Confirmation de paiement",
                    "Bonjour,\n\nVotre paiement a bien été reçu. Merci pour votre réservation !",
                    None,
                    [email],
                )
            return JsonResponse({'status': 'ok'})
        else:
            return JsonResponse({'status': 'non payé'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)



    
