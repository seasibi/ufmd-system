from django.core.management.base import BaseCommand
from common.models import Barangay

class Command(BaseCommand):
    help = 'Populate barangays table with Baguio City barangays'

    def handle(self, *args, **options):
        # Baguio City barangays
        barangays_data = [
            {'name': 'Abongan River', 'district': 'Baguio'},
            {'name': 'Aguinaldo', 'district': 'Baguio'},
            {'name': 'Alfonso T. Miro', 'district': 'Baguio'},
            {'name': 'Andres Bonifacio', 'district': 'Baguio'},
            {'name': 'Apugan-Loakan', 'district': 'Baguio'},
            {'name': 'Asin', 'district': 'Baguio'},
            {'name': 'Atok Trail', 'district': 'Baguio'},
            {'name': 'AZCO-ROXAS', 'district': 'Baguio'},
            {'name': 'Bagong Lipunan', 'district': 'Baguio'},
            {'name': 'Bagtikan', 'district': 'Baguio'},
            {'name': 'Balili', 'district': 'Baguio'},
            {'name': 'Balsigan', 'district': 'Baguio'},
            {'name': 'Basa', 'district': 'Baguio'},
            {'name': 'Bayan Park', 'district': 'Baguio'},
            {'name': 'Bayan ng San Carlos', 'district': 'Baguio'},
            {'name': 'BGH Compound', 'district': 'Baguio'},
            {'name': 'Brookspoint', 'district': 'Baguio'},
            {'name': 'Cabinuangan', 'district': 'Baguio'},
            {'name': 'Camp 7', 'district': 'Baguio'},
            {'name': 'Camp 8', 'district': 'Baguio'},
            {'name': 'Camp Allen', 'district': 'Baguio'},
            {'name': 'Carabao', 'district': 'Baguio'},
            {'name': 'Caringal', 'district': 'Baguio'},
            {'name': 'Carrieta', 'district': 'Baguio'},
            {'name': 'Cresencia Village', 'district': 'Baguio'},
            {'name': 'Dianalan', 'district': 'Baguio'},
            {'name': 'Dizon', 'district': 'Baguio'},
            {'name': 'Dontogan', 'district': 'Baguio'},
            {'name': 'Fairview', 'district': 'Baguio'},
            {'name': 'Ferguson', 'district': 'Baguio'},
            {'name': 'Fort del Pilar', 'district': 'Baguio'},
            {'name': 'Gabao', 'district': 'Baguio'},
            {'name': 'Gandara', 'district': 'Baguio'},
            {'name': 'General de Jesus', 'district': 'Baguio'},
            {'name': 'General Emilio Aguinaldo', 'district': 'Baguio'},
            {'name': 'General Lim', 'district': 'Baguio'},
            {'name': 'Gibraltar', 'district': 'Baguio'},
            {'name': 'Greenwater', 'district': 'Baguio'},
            {'name': 'Guerrero', 'district': 'Baguio'},
            {'name': 'Hillside', 'district': 'Baguio'},
            {'name': 'Holy Ghost', 'district': 'Baguio'},
            {'name': 'Honeymoon', 'district': 'Baguio'},
            {'name': 'Imelda Village', 'district': 'Baguio'},
            {'name': 'Irisan', 'district': 'Baguio'},
            {'name': 'Kias', 'district': 'Baguio'},
            {'name': 'Kisad', 'district': 'Baguio'},
            {'name': 'Lamut', 'district': 'Baguio'},
            {'name': 'Legarda', 'district': 'Baguio'},
            {'name': 'Lilam', 'district': 'Baguio'},
            {'name': 'Lourdes Northwest', 'district': 'Baguio'},
            {'name': 'Lourdes Subdivision Proper', 'district': 'Baguio'},
            {'name': 'Lourdes Extension', 'district': 'Baguio'},
            {'name': 'Lower Dagsian', 'district': 'Baguio'},
            {'name': 'Lower Rock Quarry', 'district': 'Baguio'},
            {'name': 'Lubas', 'district': 'Baguio'},
            {'name': 'Lucban', 'district': 'Baguio'},
            {'name': 'Magsaysay', 'district': 'Baguio'},
            {'name': 'Malvar', 'district': 'Baguio'},
            {'name': 'Manuel A. Roxas', 'district': 'Baguio'},
            {'name': 'Marcial', 'district': 'Baguio'},
            {'name': 'Market Area', 'district': 'Baguio'},
            {'name': 'MRR', 'district': 'Baguio'},
            {'name': 'Naguilian Road', 'district': 'Baguio'},
            {'name': 'New Lucban', 'district': 'Baguio'},
            {'name': 'Pacdal', 'district': 'Baguio'},
            {'name': 'Pader', 'district': 'Baguio'},
            {'name': 'P. Burgos', 'district': 'Baguio'},
            {'name': 'Palma', 'district': 'Baguio'},
            {'name': 'Pangat', 'district': 'Baguio'},
            {'name': 'Pico', 'district': 'Baguio'},
            {'name': 'Pinget', 'district': 'Baguio'},
            {'name': 'Quirino', 'district': 'Baguio'},
            {'name': 'Rizal Monument', 'district': 'Baguio'},
            {'name': 'Rock Quarry', 'district': 'Baguio'},
            {'name': 'San Antonio', 'district': 'Baguio'},
            {'name': 'San Antonio Village', 'district': 'Baguio'},
            {'name': 'San Carlos', 'district': 'Baguio'},
            {'name': 'San Felipe', 'district': 'Baguio'},
            {'name': 'San Francisco', 'district': 'Baguio'},
            {'name': 'San Ignacio', 'district': 'Baguio'},
            {'name': 'San Jose', 'district': 'Baguio'},
            {'name': 'San Luis', 'district': 'Baguio'},
            {'name': 'San Miguel', 'district': 'Baguio'},
            {'name': 'San Pablo', 'district': 'Baguio'},
            {'name': 'San Roque', 'district': 'Baguio'},
            {'name': 'San Vicente', 'district': 'Baguio'},
            {'name': 'Santa Escolastica', 'district': 'Baguio'},
            {'name': 'Santa Lucia', 'district': 'Baguio'},
            {'name': 'Santa Monica', 'district': 'Baguio'},
            {'name': 'Santo Niño', 'district': 'Baguio'},
            {'name': 'Santo Niño Proper', 'district': 'Baguio'},
            {'name': 'Santo Rosario', 'district': 'Baguio'},
            {'name': 'Santo Tomas', 'district': 'Baguio'},
            {'name': 'Santo Tomas School Area', 'district': 'Baguio'},
            {'name': 'Shilan', 'district': 'Baguio'},
            {'name': 'SLU-SVP', 'district': 'Baguio'},
            {'name': 'Speedball', 'district': 'Baguio'},
            {'name': 'St. Joseph Village', 'district': 'Baguio'},
            {'name': 'T. Alonzo', 'district': 'Baguio'},
            {'name': 'Tadiangan', 'district': 'Baguio'},
            {'name': 'Tebtec', 'district': 'Baguio'},
            {'name': 'Tuding', 'district': 'Baguio'},
            {'name': 'Victoria', 'district': 'Baguio'},
            {'name': 'Wright Park', 'district': 'Baguio'},
        ]

        created_count = 0
        updated_count = 0
        
        for barangay_data in barangays_data:
            barangay, created = Barangay.objects.get_or_create(
                name=barangay_data['name'],
                defaults=barangay_data
            )
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created barangay: {barangay.name}')
                )
            else:
                updated_count += 1
                self.stdout.write(
                    self.style.WARNING(f'Barangay already exists: {barangay.name}')
                )
        
        self.stdout.write(
            self.style.SUCCESS(
                f'\nSummary:\n'
                f'Created: {created_count} barangays\n'
                f'Already existed: {updated_count} barangays\n'
                f'Total: {created_count + updated_count} barangays'
            )
        )
