from django.urls import path
from . import views

app_name = 'common'

urlpatterns = [
    path('barangays/', views.barangay_list, name='barangay-list'),
    path('barangays/create/', views.create_barangay, name='barangay-create'),
]
