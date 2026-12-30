from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    CreativeITOverviewAPIView,
    ITCategoryViewSet,
    ITCourseViewSet,
    StudentProjectShowcaseViewSet,
)

router = DefaultRouter()
router.register("categories", ITCategoryViewSet, basename="it-category")
router.register("courses", ITCourseViewSet, basename="it-course")
router.register("projects", StudentProjectShowcaseViewSet, basename="it-project")

urlpatterns = [
    path("", CreativeITOverviewAPIView.as_view(), name="creative-it-overview"),
    path("", include(router.urls)),
]
