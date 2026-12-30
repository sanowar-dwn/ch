from django.urls import path
from .views import HealthCheckAPIView, SiteConfigurationAPIView

urlpatterns = [
    path("config/", SiteConfigurationAPIView.as_view(), name="site-configuration"),
    path("health/", HealthCheckAPIView.as_view(), name="health-check"),
]
