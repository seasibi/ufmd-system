from rest_framework import serializers
from .models import Barangay

class BarangaySerializer(serializers.ModelSerializer):
    """Serializer for Barangay model"""
    class Meta:
        model = Barangay
        fields = ['id', 'name', 'is_active']
        read_only_fields = ['id', 'created_at', 'updated_at']
