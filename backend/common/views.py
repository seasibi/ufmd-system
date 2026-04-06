from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Barangay
from .serializers import BarangaySerializer

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def barangay_list(request):
    """Get list of active barangays"""
    barangays = Barangay.objects.filter(is_active=True)
    serializer = BarangaySerializer(barangays, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([permissions.IsAdminUser])
def create_barangay(request):
    """Create a new barangay (admin only)"""
    serializer = BarangaySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
