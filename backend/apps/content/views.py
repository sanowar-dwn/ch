from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    AboutPageContent,
    Achievement,
    Announcement,
    CampusEvent,
    GalleryItem,
    HomepageContent,
    Testimonial,
)
from .serializers import (
    AboutPageContentSerializer,
    AchievementSerializer,
    AnnouncementSerializer,
    CampusEventSerializer,
    GalleryItemSerializer,
    HomepageContentSerializer,
    TestimonialSerializer,
)


class HomepageContentAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        content = HomepageContent.load()
        return Response(
            HomepageContentSerializer(content, context={"request": request}).data
        )


class AboutPageContentAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        content = AboutPageContent.load()
        return Response(
            AboutPageContentSerializer(content, context={"request": request}).data
        )


class AnnouncementViewSet(viewsets.ModelViewSet):
    queryset = Announcement.objects.filter(is_active=True)
    serializer_class = AnnouncementSerializer
    pagination_class = None


class AchievementViewSet(viewsets.ModelViewSet):
    serializer_class = AchievementSerializer
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["category", "division", "is_verified", "is_placeholder"]
    search_fields = ["title", "recipient_label", "summary", "details"]

    def get_queryset(self):
        qs = Achievement.objects.all()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class TestimonialViewSet(viewsets.ModelViewSet):
    serializer_class = TestimonialSerializer
    pagination_class = None
    filterset_fields = ["role_category", "is_verified", "is_placeholder"]

    def get_queryset(self):
        qs = Testimonial.objects.all()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class GalleryItemViewSet(viewsets.ModelViewSet):
    serializer_class = GalleryItemSerializer
    pagination_class = None
    filterset_fields = ["category", "media_type", "is_placeholder"]
    search_fields = ["title", "caption", "recorded_label"]

    def get_queryset(self):
        qs = GalleryItem.objects.all()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class CampusEventViewSet(viewsets.ModelViewSet):
    serializer_class = CampusEventSerializer
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["event_type", "division", "is_upcoming", "is_placeholder"]
    search_fields = ["title", "summary", "description", "venue"]

    def get_queryset(self):
        qs = CampusEvent.objects.all()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs
