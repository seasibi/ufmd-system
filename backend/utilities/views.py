from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from common.models import Barangay
from .models import UtilityLog
from .serializers import BarangayManagementSerializer, UtilityLogSerializer

User = get_user_model()

def log_utility_action(request, action, model_name, obj, description=""):
    """Helper function to log utility actions"""
    UtilityLog.objects.create(
        action=action,
        model_name=model_name,
        object_id=str(obj.id),
        object_repr=str(obj),
        description=description,
        user=request.user if request.user.is_authenticated else None,
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')[:500]
    )

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def barangay_management_list(request):
    """Get list of all barangays for management (admin only)"""
    if request.user.role != 'admin':
        return Response(
            {'error': 'Only admin users can access barangay management'}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    barangays = Barangay.objects.all().order_by('name')
    serializer = BarangayManagementSerializer(barangays, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def create_barangay_utility(request):
    """Create a new barangay (admin only)"""
    serializer = BarangayManagementSerializer(data=request.data)
    if serializer.is_valid():
        barangay = serializer.save()
        log_utility_action(
            request, 
            'create', 
            'Barangay', 
            barangay, 
            f"Created barangay: {barangay.name}"
        )
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
@permission_classes([permissions.IsAuthenticated])
def update_barangay_utility(request, barangay_id):
    """Update a barangay (admin only)"""
    try:
        barangay = Barangay.objects.get(id=barangay_id)
        old_name = barangay.name
        old_status = barangay.is_active
        
        serializer = BarangayManagementSerializer(barangay, data=request.data, partial=True)
        if serializer.is_valid():
            updated_barangay = serializer.save()
            
            # Log changes
            changes = []
            if old_name != updated_barangay.name:
                changes.append(f"Name: {old_name} → {updated_barangay.name}")
            if old_status != updated_barangay.is_active:
                changes.append(f"Status: {'Active' if old_status else 'Inactive'} → {'Active' if updated_barangay.is_active else 'Inactive'}")
            
            log_utility_action(
                request,
                'update',
                'Barangay',
                updated_barangay,
                f"Updated barangay: {', '.join(changes)}"
            )
            
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Barangay.DoesNotExist:
        return Response(
            {'error': 'Barangay not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def delete_barangay_utility(request, barangay_id):
    """Delete a barangay (admin only)"""
    try:
        barangay = Barangay.objects.get(id=barangay_id)
        barangay_name = barangay.name
        barangay.delete()
        
        log_utility_action(
            request,
            'delete',
            'Barangay',
            barangay,
            f"Deleted barangay: {barangay_name}"
        )
        
        return Response(
            {'message': 'Barangay deleted successfully'}, 
            status=status.HTTP_200_OK
        )
    except Barangay.DoesNotExist:
        return Response(
            {'error': 'Barangay not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def utilities_test(request):
    """Test endpoint to verify utilities module is working"""
    return Response({
        'message': 'Utilities module is working',
        'user': request.user.get_full_name() if request.user.is_authenticated else 'Anonymous',
        'barangay_count': Barangay.objects.count(),
        'log_count': UtilityLog.objects.count()
    })

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def utility_logs_list(request):
    """Get utility logs (admin only)"""
    if request.user.role != 'admin':
        return Response(
            {'error': 'Only admin users can view utility logs'}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    # Filter by model if specified
    model_filter = request.query_params.get('model')
    logs = UtilityLog.objects.all()
    
    if model_filter:
        logs = logs.filter(model_name__iexact=model_filter)
    
    logs = logs.order_by('-created_at')[:100]  # Limit to last 100 logs
    serializer = UtilityLogSerializer(logs, many=True)
    return Response(serializer.data)
