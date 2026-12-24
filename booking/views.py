from django.db.models import Avg, Count

from rest_framework import viewsets, generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.views import APIView
from rest_framework.authentication import TokenAuthentication
from rest_framework.response import Response
from rest_framework.decorators import action

from .models import ServiceCategory, Provider, Booking, Review

from .serializers import (
    ServiceCategorySerializer,
    ProviderSerializer,
    BookingSerializer,
    RegistrationSerializer,
    ReviewSerializer
)


class ServiceCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ServiceCategory.objects.all()
    serializer_class = ServiceCategorySerializer


class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    http_method_names = ["get", "post", "head", "options"]

    def get_queryset(self):
        if not self.request.user.is_authenticated:
            return Booking.objects.none()

        return Booking.objects.filter(
            owner=self.request.user
        ).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        booking = self.get_object()

        updated = self.get_queryset().filter(
            pk=booking.pk,
            status__in=["Pending", "Confirmed"]
        ).update(status="Cancelled")

        if not updated:
            return Response(
                {"error": "This booking cannot be cancelled."},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.refresh_from_db()

        return Response(
            self.get_serializer(booking).data
        )

    @action(detail=True, methods=["post"], url_path="review")
    def submit_review(self, request, pk=None):
        booking = self.get_object()

        if booking.status != "Completed":
            return Response(
                {"error": "Only completed bookings can be reviewed."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = ReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        review, created = Review.objects.get_or_create(
            booking=booking,
            defaults=serializer.validated_data
        )

        if not created:
            return Response(
                {"error": "You have already reviewed this booking."},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            ReviewSerializer(review).data,
            status=status.HTTP_201_CREATED
        )


class ProviderViewSet(viewsets.ReadOnlyModelViewSet):

    queryset = Provider.objects.annotate(
        average_rating=Avg("bookings__review__rating"),
        review_count=Count("bookings__review")
    )

    serializer_class = ProviderSerializer

    filterset_fields = [
        "category",
        "area",
        "is_available",
    ]

    search_fields = [
        "name",
        "area",
        "category__name",
    ]


class RegistrationView(generics.CreateAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [AllowAny]


class LogoutView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()

        return Response({
            "message": "Logged out successfully."
        }) 