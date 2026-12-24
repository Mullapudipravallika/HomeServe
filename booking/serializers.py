from rest_framework import serializers
from django.utils import timezone
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

from .models import ServiceCategory, Provider, Booking, Review


class ServiceCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = ServiceCategory
        fields = "__all__"


class ProviderSerializer(serializers.ModelSerializer):

    average_rating = serializers.FloatField(
        read_only=True,
        allow_null=True
    )

    review_count = serializers.IntegerField(
        read_only=True
    )

    class Meta:
        model = Provider
        fields = "__all__" 


class ReviewSerializer(serializers.ModelSerializer):

    class Meta:
        model = Review
        fields = ["id", "rating", "comment", "created_at"]
        read_only_fields = ["id", "created_at"]


class BookingSerializer(serializers.ModelSerializer):

    provider_name = serializers.CharField(
        source="provider.name",
        read_only=True
    )

    category_name = serializers.CharField(
        source="provider.category.name",
        read_only=True
    )

    review = ReviewSerializer(read_only=True)

    def validate_provider(self, value):
        if not value.is_available:
            raise serializers.ValidationError(
                "This provider is currently unavailable."
            )
        return value

    def validate_booking_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError(
                "Booking date cannot be in the past."
            )
        return value

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["owner", "status", "created_at"]


class RegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        style={"input_type": "password"}
    )

    class Meta:
        model = get_user_model()
        fields = ["username", "email", "password"]

    def validate(self, attrs):
        user = get_user_model()(
            username=attrs["username"],
            email=attrs.get("email", "")
        )

        validate_password(attrs["password"], user)
        return attrs

    def create(self, validated_data):
        return get_user_model().objects.create_user(
            **validated_data
        ) 