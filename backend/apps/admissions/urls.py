from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import AdmissionEnquiryViewSet

router = DefaultRouter()
router.register("enquiries", AdmissionEnquiryViewSet, basename="admission-enquiry")

urlpatterns = [
    path("", include(router.urls)),
]
