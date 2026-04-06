from rest_framework import serializers
from common.models import Barangay
from .models import UtilityLog

class BarangayManagementSerializer(serializers.ModelSerializer):
    """Serializer for Barangay management in utilities"""
    class Meta:
        model = Barangay
        fields = ['id', 'name', 'is_active']
    
    def validate_name(self, value):
        """Validate that barangay name is unique (case-insensitive)"""
        if Barangay.objects.filter(name__iexact=value).exclude(id=self.instance.id if self.instance else None).exists():
            raise serializers.ValidationError("A barangay with this name already exists.")
        return value

class UtilityLogSerializer(serializers.ModelSerializer):
    """Serializer for utility logs"""
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    
    class Meta:
        model = UtilityLog
        fields = ['id', 'action', 'model_name', 'object_repr', 'description', 'user_name', 'ip_address', 'created_at']
        read_only_fields = ['id', 'created_at']
