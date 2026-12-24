from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator


class ServiceCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Provider(models.Model):
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=15)
    area = models.CharField(max_length=100)
    hourly_rate = models.DecimalField(max_digits=8, decimal_places=2)

    category = models.ForeignKey(
        ServiceCategory,
        on_delete=models.CASCADE,
        related_name="providers"
    )

    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Booking(models.Model):

    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Confirmed", "Confirmed"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="service_bookings"
    )

    customer_name = models.CharField(max_length=150)
    customer_phone = models.CharField(max_length=15)
    service_address = models.TextField()
    booking_date = models.DateField()

    provider = models.ForeignKey(
        Provider,
        on_delete=models.CASCADE,
        related_name="bookings"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer_name} - {self.provider.name}"


class Review(models.Model):

    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE,
        related_name="review"
    )

    rating = models.PositiveSmallIntegerField(
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5)
        ]
    )

    comment = models.TextField(
        max_length=500,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.booking.provider.name} - {self.rating}/5"  