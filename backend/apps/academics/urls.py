from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import AcademicProgramViewSet, AcademicsOverviewAPIView, SubjectViewSet

router = DefaultRouter()
router.register("programs", AcademicProgramViewSet, basename="academic-program")
router.register("subjects", SubjectViewSet, basename="academic-subject")

urlpatterns = [
    path("", AcademicsOverviewAPIView.as_view(), name="academics-overview"),
    path("", include(router.urls)),
]
