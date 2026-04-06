from django.core.management.base import BaseCommand
from common.models import Barangay

class Command(BaseCommand):
    help = 'Initialize basic barangays for testing'

    def handle(self, *args, **options):
        # Basic barangays for testing
        basic_barangays = [
            'Abongan River',
            'Aguinaldo',
            'Alfonso T. Miro',
            'Andres Bonifacio',
            'Apugan-Loakan',
            'Asin',
            'Atok Trail',
            'AZCO-ROXAS',
            'Bagong Lipunan',
            'Bagtikan',
            'Balili',
            'Balsigan',
            'Basa',
            'Bayan Park',
            'Bayan ng San Carlos',
            'BGH Compound',
            'Brookspoint',
            'Camp 7',
            'Camp 8',
            'Camp Allen'
        ]

        created_count = 0
        for barangay_name in basic_barangays:
            barangay, created = Barangay.objects.get_or_create(
                name=barangay_name,
                defaults={'is_active': True}
            )
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created barangay: {barangay.name}')
                )

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully initialized {created_count} barangays. '
                f'Total barangays: {Barangay.objects.count()}'
            )
        )
