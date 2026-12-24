from rest_framework.routers import DefaultRouter

from .views import (
    ServiceCategoryViewSet,
    ProviderViewSet,
    BookingViewSet
)

router = DefaultRouter()

router.register("categories", ServiceCategoryViewSet)
router.register("providers", ProviderViewSet)
router.register("bookings", BookingViewSet)

urlpatterns = router.urls 