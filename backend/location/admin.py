from django.contrib import admin

from .models import Voiture,Profil

# Register your models here.

admin.site.register(Voiture)
admin.site.register(Profil)
# admin.site.register(User)