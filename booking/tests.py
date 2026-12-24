from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status

from .models import ServiceCategory, Provider, Booking


class BookingSecurityTests(APITestCase):

    def test_unauthenticated_user_cannot_view_bookings(self):
        response = self.client.get("/api/bookings/")

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    def test_customer_can_only_view_own_bookings(self):

        customer1 = get_user_model().objects.create_user(
            username="customer_one"
        )

        customer2 = get_user_model().objects.create_user(
            username="customer_two"
        )

        category = ServiceCategory.objects.create(
            name="Plumbing"
        )

        provider = Provider.objects.create(
            name="Test Provider",
            phone="0000000000",
            area="Tenali",
            hourly_rate=300,
            category=category
        )

        booking1 = Booking.objects.create(
            owner=customer1,
            customer_name="Customer One",
            customer_phone="0000000000",
            service_address="Test Address One",
            booking_date=timezone.localdate(),
            provider=provider
        )

        booking2 = Booking.objects.create(
            owner=customer2,
            customer_name="Customer Two",
            customer_phone="0000000000",
            service_address="Test Address Two",
            booking_date=timezone.localdate(),
            provider=provider
        )

        self.client.force_authenticate(user=customer1)

        response = self.client.get("/api/bookings/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )

        self.assertEqual(len(response.data), 1)

        self.assertEqual(
            response.data[0]["id"],
            booking1.id
        )

        other_response = self.client.get(
            f"/api/bookings/{booking2.id}/"
        )

        self.assertEqual(
            other_response.status_code,
            status.HTTP_404_NOT_FOUND
        ) 