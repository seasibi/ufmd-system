from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_ROLES = (
        ('admin', 'Admin'),
        ('forestry', 'Forestry'),
    )
    
    username = None  # Remove username field since we'll use email as login
    email = models.EmailField(unique=True)
    middle_name = models.CharField(max_length=50, blank=True, null=True)
    role = models.CharField(max_length=20, choices=USER_ROLES, default='forestry')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']
    
    def __str__(self):
        return f"{self.email} ({self.role})"
