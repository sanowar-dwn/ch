from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import FacultyMemberViewSet, SpecializationViewSet

router = DefaultRouter()
router.register("specializations", SpecializationViewSet, basename="faculty-specialization")
router.register("", FacultyMemberViewSet, basename="faculty-member")

urlpatterns = [
    path("", include(router.urls)),
]
