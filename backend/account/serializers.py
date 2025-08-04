from rest_framework import serializers
from django.contrib.auth import get_user_model
from location.models import Profil

User = get_user_model()

class SignUpSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source='user.email', read_only=True)
    # email = serializers.EmailField(source='user.email')
    # email = serializers.EmailField(source='user.email', write_only=True) 
    mot_de_passe = serializers.CharField(write_only=True)
    user_id = serializers.IntegerField(source='user.id', read_only=True)

    class Meta:
        model = Profil
        fields = ('user_id', 'nom', 'prenom', 'telephone', 'adresse', 'usertype', 'email', 'mot_de_passe')
        extra_kwargs = {
            'usertype': {'required': True}
        }
        

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Cet e-mail est déjà utilisé.")
        return value

    def create(self, validated_data):
        # Extraire les champs
        email = validated_data.pop('email')
        mot_de_passe = validated_data.pop('mot_de_passe')

        # Créer l'utilisateur
        user = User.objects.create_user(username=email, email=email, password=mot_de_passe)

        # Créer le profil
        profil = Profil.objects.create(user=user, **validated_data)

        return profil
