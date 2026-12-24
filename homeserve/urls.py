from django.contrib import admin
from django.urls import path, include
from rest_framework.authtoken.views import obtain_auth_token
from booking.views import RegistrationView, LogoutView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/login/", obtain_auth_token, name="api_login"),
    path("api/register/", RegistrationView.as_view(), name="api_register"),
    path("api/logout/", LogoutView.as_view(), name="api_logout"),
    path("api/", include("booking.urls")),
] 