from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Voiture, Commentaire, Reservation, Profil


class VoitureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Voiture
        fields = "__all__"


class ProfilSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(source='user.id', read_only=True)
    first_name = serializers.CharField(source='prenom')  # Profil.prenom
    last_name = serializers.CharField(source='nom')      # Profil.nom
    email = serializers.EmailField(source='user.email')
    phone = serializers.CharField(source='telephone')
    adresse = serializers.CharField()
    usertype = serializers.BooleanField()

    class Meta:
        model = Profil
        # Liste précise des champs exposés
        fields = ('id', 'first_name', 'last_name', 'email', 'phone', 'adresse', 'usertype')



class CommentaireSerializer(serializers.ModelSerializer):
    class Meta:
        model = Commentaire
        fields = '__all__'


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = '__all__'
