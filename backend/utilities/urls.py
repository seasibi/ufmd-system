from django.urls import path
from . import views

app_name = 'utilities'

urlpatterns = [
    path('test/', views.utilities_test, name='utilities-test'),
    path('barangays/', views.barangay_management_list, name='barangay-management-list'),
    path('barangays/create/', views.create_barangay_utility, name='barangay-create-utility'),
    path('barangays/<int:barangay_id>/update/', views.update_barangay_utility, name='barangay-update-utility'),
    path('barangays/<int:barangay_id>/delete/', views.delete_barangay_utility, name='barangay-delete-utility'),
    path('logs/', views.utility_logs_list, name='utility-logs'),
]
