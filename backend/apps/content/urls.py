from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    AboutPageContentAPIView,
    AchievementViewSet,
    AnnouncementViewSet,
    CampusEventViewSet,
    GalleryItemViewSet,
    HomepageContentAPIView,
    TestimonialViewSet,
)

router = DefaultRouter()
router.register("announcements", AnnouncementViewSet, basename="announcement")
router.register("achievements", AchievementViewSet, basename="achievement")
router.register("testimonials", TestimonialViewSet, basename="testimonial")
router.register("gallery", GalleryItemViewSet, basename="gallery-item")
router.register("events", CampusEventViewSet, basename="campus-event")

urlpatterns = [
    path("home/", HomepageContentAPIView.as_view(), name="homepage-content"),
    path("about/", AboutPageContentAPIView.as_view(), name="about-content"),
    path("", include(router.urls)),
]
