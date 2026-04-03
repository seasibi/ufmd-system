from rest_framework import serializers
from .models import (
    Permit, TreeCuttingPermit, TreePruningPermit, TreeRetrievalPermit,
    LegalRequirement, PlantingRequirement, PermitDocument
)

class PermitDocumentSerializer(serializers.ModelSerializer):
    """Serializer for permit documents"""
    class Meta:
        model = PermitDocument
        fields = ['id', 'document_type', 'file', 'uploaded_at']
        read_only_fields = ['id', 'uploaded_at']

class LegalRequirementSerializer(serializers.ModelSerializer):
    """Serializer for legal requirements"""
    class Meta:
        model = LegalRequirement
        fields = [
            'id', 'co_06s_2010_sec_11', 'co_06s_2010_sec_18',
            'total_amount', 'date_paid', 'official_receipt_no',
            'date_released', 'date_implemented'
        ]

class PlantingRequirementSerializer(serializers.ModelSerializer):
    """Serializer for planting requirements"""
    class Meta:
        model = PlantingRequirement
        fields = ['id', 'replanting_count', 'turnover_count', 'planting_remarks']

class TreeCuttingPermitSerializer(serializers.ModelSerializer):
    """Serializer for tree cutting permits"""
    calculated_volume = serializers.ReadOnlyField()
    
    class Meta:
        model = TreeCuttingPermit
        fields = [
            'id', 'specific_request', 'cut_count', 'species_name',
            'prune_count', 'prune_species', 'condition', 'land_status',
            'dbh', 'merchantable_height', 'calculated_volume'
        ]

class TreePruningPermitSerializer(serializers.ModelSerializer):
    """Serializer for tree pruning permits"""
    class Meta:
        model = TreePruningPermit
        fields = [
            'id', 'pruning_type', 'tree_count', 'species_name',
            'date_released', 'date_implemented', 'remarks',
            'replanting_count', 'turnover_count', 'planting_remarks'
        ]

class TreeRetrievalPermitSerializer(serializers.ModelSerializer):
    """Serializer for tree retrieval permits"""
    calculated_volume = serializers.ReadOnlyField()
    
    class Meta:
        model = TreeRetrievalPermit
        fields = [
            'id', 'retrieve_count', 'species_name', 'condition',
            'land_status', 'dbh', 'merchantable_height', 'calculated_volume'
        ]

class PermitSerializer(serializers.ModelSerializer):
    """Main serializer for permits"""
    full_name = serializers.ReadOnlyField()
    full_address = serializers.ReadOnlyField()
    
    # Include related serializers
    legal_requirements = LegalRequirementSerializer(read_only=True)
    planting_requirements = PlantingRequirementSerializer(read_only=True)
    documents = PermitDocumentSerializer(many=True, read_only=True)
    
    # Include specific permit type data
    tree_cutting = TreeCuttingPermitSerializer(read_only=True)
    tree_pruning = TreePruningPermitSerializer(read_only=True)
    tree_retrieval = TreeRetrievalPermitSerializer(read_only=True)
    
    class Meta:
        model = Permit
        fields = [
            'id', 'permit_id', 'permit_type', 'control_no', 'series_no', 'ufmd_no',
            'first_name', 'middle_name', 'last_name', 'house_no', 'street',
            'barangay', 'city', 'classification', 'status', 'created_at',
            'updated_at', 'created_by', 'full_name', 'full_address',
            'legal_requirements', 'planting_requirements', 'documents',
            'tree_cutting', 'tree_pruning', 'tree_retrieval'
        ]
        read_only_fields = ['id', 'permit_id', 'created_at', 'updated_at', 'full_name', 'full_address']

class PermitCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating permits (nested data)"""
    class Meta:
        model = Permit
        fields = [
            'permit_type', 'control_no', 'series_no', 'ufmd_no',
            'first_name', 'middle_name', 'last_name', 'house_no', 'street',
            'barangay', 'city', 'classification'
        ]
    
    def validate(self, data):
        """Validate permit data"""
        # Check required fields
        required_fields = ['control_no', 'series_no', 'ufmd_no', 'first_name', 'last_name', 'house_no', 'street', 'barangay']
        for field in required_fields:
            if not data.get(field):
                raise serializers.ValidationError({field: f'{field.replace("_", " ").title()} is required'})
        
        # Construction classification validation
        if data.get('classification') == 'construction':
            # Will validate document upload in the view
            pass
        
        return data

class TreeCuttingPermitCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating tree cutting permits"""
    calculated_volume = serializers.ReadOnlyField()
    
    class Meta:
        model = TreeCuttingPermit
        fields = [
            'specific_request', 'cut_count', 'species_name',
            'prune_count', 'prune_species', 'condition', 'land_status',
            'dbh', 'merchantable_height'
        ]
    
    def validate(self, data):
        """Validate tree cutting permit data"""
        specific_request = data.get('specific_request')
        
        # Validate ETCP requirements
        if 'ETCP' in specific_request:
            if not data.get('cut_count') or data.get('cut_count') <= 0:
                raise serializers.ValidationError({'cut_count': 'Cut count is required for ETCP'})
            if not data.get('species_name'):
                raise serializers.ValidationError({'species_name': 'Species name is required for ETCP'})
        
        # Validate PP requirements
        if 'PP' in specific_request or specific_request == 'Prune':
            if not data.get('prune_count') or data.get('prune_count') <= 0:
                raise serializers.ValidationError({'prune_count': 'Prune count is required for PP'})
            if not data.get('prune_species'):
                raise serializers.ValidationError({'prune_species': 'Species name is required for PP'})
        
        return data

class TreePruningPermitCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating tree pruning permits"""
    class Meta:
        model = TreePruningPermit
        fields = [
            'pruning_type', 'tree_count', 'species_name',
            'date_released', 'date_implemented', 'remarks',
            'replanting_count', 'turnover_count', 'planting_remarks'
        ]
    
    def validate(self, data):
        """Validate tree pruning permit data"""
        if not data.get('tree_count') or data.get('tree_count') <= 0:
            raise serializers.ValidationError({'tree_count': 'Tree count is required'})
        
        if not data.get('species_name'):
            raise serializers.ValidationError({'species_name': 'Species name is required'})
        
        return data

class TreeRetrievalPermitCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating tree retrieval permits"""
    calculated_volume = serializers.ReadOnlyField()
    
    class Meta:
        model = TreeRetrievalPermit
        fields = [
            'retrieve_count', 'species_name', 'condition', 'land_status',
            'dbh', 'merchantable_height'
        ]
    
    def validate(self, data):
        """Validate tree retrieval permit data"""
        if not data.get('retrieve_count') or data.get('retrieve_count') <= 0:
            raise serializers.ValidationError({'retrieve_count': 'Retrieve count is required'})
        
        if not data.get('species_name'):
            raise serializers.ValidationError({'species_name': 'Species name is required'})
        
        return data
