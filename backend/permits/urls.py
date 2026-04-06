from django.urls import path
from . import views

app_name = 'permits'

urlpatterns = [
    path('', views.permit_list, name='permit-list'),
    path('types/', views.permit_types, name='permit-types'),
    path('next-ufmd/', views.get_next_ufmd_no, name='next-ufmd'),
    path('<uuid:permit_id>/', views.permit_detail, name='permit-detail'),
    path('<uuid:permit_id>/update/', views.update_permit, name='permit-update'),
    path('<uuid:permit_id>/delete/', views.delete_permit, name='permit-delete'),
    path('create/', views.create_permit, name='permit-create'),
]
