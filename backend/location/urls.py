from django.urls import path
from .views import (
    get_all_voitures, get_by_id_voiture, create_voiture, update_voiture, delete_voiture,
    get_all_users, get_user_by_id, create_user,
    get_all_commentaires, ajouter_commentaire, update_commentaire, delete_commentaire,
    get_all_reservations, get_reservation, create_reservation, update_reservation, delete_reservation,create_checkout_session,
    verify_payment,
)

urlpatterns = [
    # Voitures
    path('voitures/', get_all_voitures, name='voitures-list'),
    path('voitures/create/', create_voiture, name='voiture-create'),
    path('voitures/<int:pk>/', get_by_id_voiture, name='voiture-detail'),
    path('voitures/update/<int:pk>/', update_voiture, name='voiture-update'),
    path('voitures/delete/<int:pk>/', delete_voiture, name='voiture-delete'),

    # Profils utilisateurs
    path('users/', get_all_users, name='users-list'),
    path('users/<int:pk>/', get_user_by_id, name='user-detail'),
    path('users/create/', create_user, name='user-create'),

    # Commentaires
    path('commentaires/', get_all_commentaires, name='commentaires-list'),
    path('commentaires/ajouter/', ajouter_commentaire, name='commentaire-ajouter'),
    path('commentaires/update/<int:pk>/', update_commentaire, name='commentaire-update'),
    path('commentaires/delete/<int:pk>/', delete_commentaire, name='commentaire-delete'),

    # Réservations
    path('reservations/', get_all_reservations, name='reservations-list'),
    path('reservations/<int:pk>/', get_reservation, name='reservation-detail'),
    path('reservations/create/', create_reservation, name='reservation-create'),
    path('reservations/update/<int:pk>/', update_reservation, name='reservation-update'),
    path('reservations/delete/<int:pk>/', delete_reservation, name='reservation-delete'),
    path('create-checkout-session/', create_checkout_session, name='create-checkout-session'),
     path('verify-payment/', verify_payment, name='verify_payment'),
    
]
