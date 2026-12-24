
from django.contrib import admin
from .models import ServiceCategory, Provider, Booking


@admin.register(ServiceCategory)
class ServiceCategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    search_fields = ("name",)


@admin.register(Provider)
class ProviderAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "phone", "area", "category", "hourly_rate", "is_available")
    list_filter = ("category", "is_available", "area")
    search_fields = ("name", "phone", "area")


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("id", "customer_name", "provider", "booking_date", "status")
    list_filter = ("status", "booking_date")
    search_fields = ("customer_name", "customer_phone")
from .models import Review

admin.site.register(Review) 