from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from location.models import Profil
from .serializers import SignUpSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = SignUpSerializer(data=request.data)

    if serializer.is_valid():
        profil = serializer.save()  # Le serializer crée User et Profil
        return Response(SignUpSerializer(profil).data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user(request):
    user = request.user
    try:
        profil = user.profil
    except Profil.DoesNotExist:
        return Response({"error": "Profil non trouvé"}, status=404)

    serializer = SignUpSerializer(profil)
    return Response(serializer.data)
