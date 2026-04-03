from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid
import os

User = get_user_model()

def permit_upload_path(instance, filename):
    """Generate path for permit uploads"""
    return os.path.join('permits', str(instance.permit_id), filename)

class Permit(models.Model):
    """Main permit model for tree operations"""
    
    PERMIT_TYPES = [
        ('ETCP', 'Tree Cutting Permit'),
        ('TP', 'Tree Pruning Permit'),
        ('RP', 'Tree Retrieval Permit'),
    ]
    
    CLASSIFICATION_CHOICES = [
        ('construction', 'Construction'),
        ('non_construction', 'Non-Construction'),
    ]
    
    LAND_STATUS_CHOICES = [
        ('private', 'Private'),
        ('public', 'Public'),
    ]
    
    CONDITION_CHOICES = [
        ('dead', 'Dead'),
        ('live', 'Live'),
    ]
    
    # Common Fields
    permit_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    permit_type = models.CharField(max_length=10, choices=PERMIT_TYPES)
    control_no = models.CharField(max_length=50, verbose_name="CEPMO Control No")
    series_no = models.CharField(max_length=50, verbose_name="Series No")
    ufmd_no = models.CharField(max_length=50, verbose_name="UFMD No")
    
    # Applicant Information
    first_name = models.CharField(max_length=100)
    middle_name = models.CharField(max_length=100, blank=True, null=True)
    last_name = models.CharField(max_length=100)
    house_no = models.CharField(max_length=20, verbose_name="House No")
    street = models.CharField(max_length=200)
    barangay = models.CharField(max_length=100)
    city = models.CharField(max_length=100, default='Baguio')
    
    # Classification
    classification = models.CharField(max_length=20, choices=CLASSIFICATION_CHOICES, default='non_construction')
    
    # Technical Fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    status = models.CharField(max_length=20, default='pending', 
                          choices=[('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected')])
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Permit"
        verbose_name_plural = "Permits"
    
    @property
    def full_name(self):
        """Get full name of applicant"""
        return f"{self.first_name} {self.middle_name or ''} {self.last_name}".strip()
    
    @property
    def full_address(self):
        """Get full address"""
        return f"{self.house_no} {self.street}, {self.barangay}, {self.city}"

class TreeCuttingPermit(models.Model):
    """Specific fields for Tree Cutting Permits"""
    
    SPECIFIC_REQUEST_CHOICES = [
        ('ETCP', 'ETCP'),
        ('PP', 'Pruning Permit'),
        ('ETCP_PP', 'ETCP & PP'),
        ('RET', 'RET'),
        ('ETCP_RET', 'ETCP & RET'),
    ]
    
    permit = models.OneToOneField(Permit, on_delete=models.CASCADE, related_name='tree_cutting')
    specific_request = models.CharField(max_length=20, choices=SPECIFIC_REQUEST_CHOICES)
    
    # ETCP Fields
    cut_count = models.PositiveIntegerField(default=0, blank=True, null=True, 
                                       validators=[MinValueValidator(0)])
    species_name = models.CharField(max_length=100, blank=True, null=True)
    
    # PP Fields
    prune_count = models.PositiveIntegerField(default=0, blank=True, null=True,
                                      validators=[MinValueValidator(0)])
    prune_species = models.CharField(max_length=100, blank=True, null=True)
    
    # Common fields
    condition = models.CharField(max_length=10, choices=Permit.CONDITION_CHOICES, blank=True, null=True)
    land_status = models.CharField(max_length=10, choices=Permit.LAND_STATUS_CHOICES, blank=True, null=True)
    
    # Volume Calculation
    dbh = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True,
                           verbose_name="Diameter at Breast Height (cm)")
    merchantable_height = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True,
                                       verbose_name="Merchantable Height (m)")
    
    @property
    def calculated_volume(self):
        """Calculate volume using DBH^2 x MH x 0.00005109"""
        if self.dbh and self.merchantable_height:
            return float(self.dbh ** 2 * self.merchantable_height * 0.00005109)
        return 0

class TreePruningPermit(models.Model):
    """Specific fields for Tree Pruning Permits"""
    
    PRUNING_TYPE_CHOICES = [
        ('prune', 'Prune Only'),
        ('top', 'Top Only'),
        ('both', 'Prune & Top'),
    ]
    
    permit = models.OneToOneField(Permit, on_delete=models.CASCADE, related_name='tree_pruning')
    pruning_type = models.CharField(max_length=20, choices=PRUNING_TYPE_CHOICES)
    
    tree_count = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    species_name = models.CharField(max_length=100)
    
    # Execution fields
    date_released = models.DateField(blank=True, null=True)
    date_implemented = models.DateField(blank=True, null=True)
    remarks = models.TextField(blank=True, null=True)
    
    # Planting requirements
    replanting_count = models.PositiveIntegerField(default=0, verbose_name="Replanting Count")
    turnover_count = models.PositiveIntegerField(default=0, verbose_name="Turn-over Count")
    planting_remarks = models.TextField(blank=True, null=True)

class TreeRetrievalPermit(models.Model):
    """Specific fields for Tree Retrieval Permits"""
    
    permit = models.OneToOneField(Permit, on_delete=models.CASCADE, related_name='tree_retrieval')
    
    retrieve_count = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    species_name = models.CharField(max_length=100)
    
    condition = models.CharField(max_length=10, choices=Permit.CONDITION_CHOICES)
    land_status = models.CharField(max_length=10, choices=Permit.LAND_STATUS_CHOICES)
    
    # Volume Calculation
    dbh = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True,
                           verbose_name="Diameter at Breast Height (cm)")
    merchantable_height = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True,
                                       verbose_name="Merchantable Height (m)")
    
    @property
    def calculated_volume(self):
        """Calculate volume using DBH^2 x MH x 0.00005109"""
        if self.dbh and self.merchantable_height:
            return float(self.dbh ** 2 * self.merchantable_height * 0.00005109)
        return 0

class LegalRequirement(models.Model):
    """Legal requirements for permits"""
    
    permit = models.OneToOneField(Permit, on_delete=models.CASCADE, related_name='legal_requirements')
    
    # City Ordinance compliance
    co_06s_2010_sec_11 = models.BooleanField(default=False, 
                                            verbose_name="C.O. 06s 2010 Sec. 11")
    co_06s_2010_sec_18 = models.BooleanField(default=False,
                                            verbose_name="C.O. 06s 2010 Sec. 18")
    
    # Payment details
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    date_paid = models.DateField(blank=True, null=True)
    official_receipt_no = models.CharField(max_length=50, blank=True, null=True,
                                      verbose_name="Official Receipt No")
    
    # Execution details
    date_released = models.DateField(blank=True, null=True)
    date_implemented = models.DateField(blank=True, null=True)

class PlantingRequirement(models.Model):
    """Planting requirements for permits"""
    
    permit = models.OneToOneField(Permit, on_delete=models.CASCADE, related_name='planting_requirements')
    
    replanting_count = models.PositiveIntegerField(default=0, verbose_name="Replanting Count")
    turnover_count = models.PositiveIntegerField(default=0, verbose_name="Turn-over Count")
    planting_remarks = models.TextField(blank=True, null=True)

class PermitDocument(models.Model):
    """Documents attached to permits"""
    
    DOCUMENT_TYPES = [
        ('request_letter', 'Request Letter'),
        ('ownership_evidence', 'Ownership Evidence'),
        ('barangay_cert', 'Barangay Certificate'),
        ('latest_photo', 'Latest Photo'),
        ('building_permit', 'Building Permit'),
        ('site_plan', 'Site Development Plan'),
    ]
    
    permit = models.ForeignKey(Permit, on_delete=models.CASCADE, related_name='documents')
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    file = models.FileField(upload_to=permit_upload_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['document_type']
