from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from django.core.files.storage import default_storage
from django.db import transaction
from django.contrib.auth import get_user_model

from .models import (
    Permit, TreeCuttingPermit, TreePruningPermit, TreeRetrievalPermit,
    LegalRequirement, PlantingRequirement, PermitDocument
)
from .serializers import (
    PermitSerializer, PermitCreateSerializer,
    TreeCuttingPermitSerializer, TreeCuttingPermitCreateSerializer,
    TreePruningPermitSerializer, TreePruningPermitCreateSerializer,
    TreeRetrievalPermitSerializer, TreeRetrievalPermitCreateSerializer,
    LegalRequirementSerializer, PlantingRequirementSerializer,
    PermitDocumentSerializer
)

User = get_user_model()

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def permit_list(request):
    """Get list of permits with filtering"""
    permits = Permit.objects.all()
    
    # Filter by permit type
    permit_type = request.query_params.get('type')
    if permit_type:
        permits = permits.filter(permit_type=permit_type)
    
    # Filter by status
    status = request.query_params.get('status')
    if status:
        permits = permits.filter(status=status)
    
    # Filter by user (for forestry users)
    if request.user.role != 'admin':
        permits = permits.filter(created_by=request.user)
    
    serializer = PermitSerializer(permits, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def permit_detail(request, permit_id):
    """Get permit details"""
    try:
        permit = Permit.objects.get(permit_id=permit_id)
        
        # Check permissions
        if request.user.role != 'admin' and permit.created_by != request.user:
            return Response(
                {'error': 'Permission denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        serializer = PermitSerializer(permit)
        return Response(serializer.data)
    except Permit.DoesNotExist:
        return Response(
            {'error': 'Permit not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def create_permit(request):
    """Create a new permit with documents"""
    try:
        with transaction.atomic():
            # Create main permit
            permit_data = {
                'permit_type': request.data.get('permit_type'),
                'control_no': request.data.get('control_no'),
                'series_no': request.data.get('series_no'),
                'ufmd_no': request.data.get('ufmd_no'),
                'first_name': request.data.get('first_name'),
                'middle_name': request.data.get('middle_name', ''),
                'last_name': request.data.get('last_name'),
                'house_no': request.data.get('house_no'),
                'street': request.data.get('street'),
                'barangay': request.data.get('barangay'),
                'city': request.data.get('city', 'Baguio'),
                'classification': request.data.get('classification', 'non_construction'),
                'created_by': request.user.id
            }
            
            permit_serializer = PermitCreateSerializer(data=permit_data)
            if permit_serializer.is_valid():
                permit = permit_serializer.save()
            else:
                return Response(
                    permit_serializer.errors, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Create specific permit type data
            permit_type = request.data.get('permit_type')
            
            if permit_type == 'ETCP':
                cutting_data = {
                    'permit': permit.id,
                    'specific_request': request.data.get('specific_request'),
                    'cut_count': request.data.get('cut_count'),
                    'species_name': request.data.get('species_name'),
                    'prune_count': request.data.get('prune_count'),
                    'prune_species': request.data.get('prune_species'),
                    'condition': request.data.get('condition'),
                    'land_status': request.data.get('land_status'),
                    'dbh': request.data.get('dbh'),
                    'merchantable_height': request.data.get('merchantable_height'),
                }
                
                cutting_serializer = TreeCuttingPermitCreateSerializer(data=cutting_data)
                if cutting_serializer.is_valid():
                    cutting_serializer.save()
                else:
                    return Response(
                        cutting_serializer.errors, 
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            elif permit_type == 'TP':
                pruning_data = {
                    'permit': permit.id,
                    'pruning_type': request.data.get('pruning_type'),
                    'tree_count': request.data.get('tree_count'),
                    'species_name': request.data.get('species_name'),
                    'date_released': request.data.get('date_released'),
                    'date_implemented': request.data.get('date_implemented'),
                    'remarks': request.data.get('remarks'),
                    'replanting_count': request.data.get('replanting_count'),
                    'turnover_count': request.data.get('turnover_count'),
                    'planting_remarks': request.data.get('planting_remarks'),
                }
                
                pruning_serializer = TreePruningPermitCreateSerializer(data=pruning_data)
                if pruning_serializer.is_valid():
                    pruning_serializer.save()
                else:
                    return Response(
                        pruning_serializer.errors, 
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            elif permit_type == 'RP':
                retrieval_data = {
                    'permit': permit.id,
                    'retrieve_count': request.data.get('retrieve_count'),
                    'species_name': request.data.get('species_name'),
                    'condition': request.data.get('condition'),
                    'land_status': request.data.get('land_status'),
                    'dbh': request.data.get('dbh'),
                    'merchantable_height': request.data.get('merchantable_height'),
                }
                
                retrieval_serializer = TreeRetrievalPermitCreateSerializer(data=retrieval_data)
                if retrieval_serializer.is_valid():
                    retrieval_serializer.save()
                else:
                    return Response(
                        retrieval_serializer.errors, 
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            # Create legal requirements
            legal_data = {
                'permit': permit.id,
                'co_06s_2010_sec_11': request.data.get('co_06s_2010_sec_11', False),
                'co_06s_2010_sec_18': request.data.get('co_06s_2010_sec_18', False),
                'total_amount': request.data.get('total_amount'),
                'date_paid': request.data.get('date_paid'),
                'official_receipt_no': request.data.get('official_receipt_no'),
                'date_released': request.data.get('date_released'),
                'date_implemented': request.data.get('date_implemented'),
            }
            
            legal_serializer = LegalRequirementSerializer(data=legal_data)
            if legal_serializer.is_valid():
                legal_serializer.save()
            
            # Create planting requirements
            planting_data = {
                'permit': permit.id,
                'replanting_count': request.data.get('replanting_count', 0),
                'turnover_count': request.data.get('turnover_count', 0),
                'planting_remarks': request.data.get('planting_remarks'),
            }
            
            planting_serializer = PlantingRequirementSerializer(data=planting_data)
            if planting_serializer.is_valid():
                planting_serializer.save()
            
            # Handle document uploads
            documents = request.FILES.getlist('documents')
            for i, document in enumerate(documents):
                doc_type = request.data.get(f'document_type_{i}')
                if doc_type and document:
                    PermitDocument.objects.create(
                        permit=permit,
                        document_type=doc_type,
                        file=document
                    )
            
            # Validate construction requirements
            if permit.classification == 'construction':
                required_docs = ['building_permit', 'site_plan']
                uploaded_docs = [doc.document_type for doc in permit.documents.all()]
                
                missing_docs = [doc for doc in required_docs if doc not in uploaded_docs]
                if missing_docs:
                    return Response(
                        {
                            'error': 'Building Permit and Site Development Plan are required for construction classification',
                            'missing_documents': missing_docs
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            # Return created permit
            serializer = PermitSerializer(permit)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['PUT'])
@permission_classes([permissions.IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def update_permit(request, permit_id):
    """Update an existing permit"""
    try:
        permit = Permit.objects.get(permit_id=permit_id)
        
        # Check permissions
        if request.user.role != 'admin' and permit.created_by != request.user:
            return Response(
                {'error': 'Permission denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        with transaction.atomic():
            # Update main permit fields
            permit.control_no = request.data.get('control_no', permit.control_no)
            permit.series_no = request.data.get('series_no', permit.series_no)
            permit.ufmd_no = request.data.get('ufmd_no', permit.ufmd_no)
            permit.first_name = request.data.get('first_name', permit.first_name)
            permit.middle_name = request.data.get('middle_name', permit.middle_name)
            permit.last_name = request.data.get('last_name', permit.last_name)
            permit.house_no = request.data.get('house_no', permit.house_no)
            permit.street = request.data.get('street', permit.street)
            permit.barangay = request.data.get('barangay', permit.barangay)
            permit.city = request.data.get('city', permit.city)
            permit.classification = request.data.get('classification', permit.classification)
            permit.status = request.data.get('status', permit.status)
            permit.save()
            
            # Handle document updates
            documents = request.FILES.getlist('documents')
            for i, document in enumerate(documents):
                doc_type = request.data.get(f'document_type_{i}')
                if doc_type and document:
                    PermitDocument.objects.create(
                        permit=permit,
                        document_type=doc_type,
                        file=document
                    )
            
            serializer = PermitSerializer(permit)
            return Response(serializer.data)
    
    except Permit.DoesNotExist:
        return Response(
            {'error': 'Permit not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def delete_permit(request, permit_id):
    """Delete a permit"""
    try:
        permit = Permit.objects.get(permit_id=permit_id)
        
        # Check permissions (only admin can delete)
        if request.user.role != 'admin':
            return Response(
                {'error': 'Only admin users can delete permits'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Delete all related documents
        documents = permit.documents.all()
        for doc in documents:
            if doc.file and default_storage.exists(doc.file.path):
                default_storage.delete(doc.file.path)
            doc.delete()
        
        permit.delete()
        return Response(
            {'message': 'Permit deleted successfully'}, 
            status=status.HTTP_200_OK
        )
    
    except Permit.DoesNotExist:
        return Response(
            {'error': 'Permit not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def permit_types(request):
    """Get available permit types"""
    permit_types = [
        {'value': 'ETCP', 'label': 'Emergency Tree Cutting Permit'},
        {'value': 'TCC', 'label': 'Tree Cutting Clearance'},
        {'value': 'TP', 'label': 'Tree Pruning Permit'},
        {'value': 'RP', 'label': 'Tree Retrieval Permit'},
    ]
    return Response(permit_types)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_next_ufmd_no(request):
    """Get the next UFMD number for a given permit type (preview only)"""
    permit_type = request.query_params.get('type')
    
    if not permit_type:
        return Response(
            {'error': 'Permit type is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    valid_types = ['ETCP', 'TCC', 'TP', 'RP']
    if permit_type not in valid_types:
        return Response(
            {'error': f'Invalid permit type. Must be one of: {", ".join(valid_types)}'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    next_ufmd = Permit.generate_ufmd_no(permit_type)
    return Response({'ufmd_no': next_ufmd, 'permit_type': permit_type})
