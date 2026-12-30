from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ITCategory, ITCourse, StudentProjectShowcase
from .serializers import (
    ITCategorySerializer,
    ITCourseDetailSerializer,
    ITCourseListSerializer,
    StudentProjectShowcaseSerializer,
)


class ITCategoryViewSet(viewsets.ModelViewSet):
    serializer_class = ITCategorySerializer
    lookup_field = "slug"
    pagination_class = None

    def get_queryset(self):
        qs = ITCategory.objects.prefetch_related("courses__instructor", "courses__category")
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class ITCourseViewSet(viewsets.ModelViewSet):
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["category__slug", "availability_status", "is_featured"]
    search_fields = ["title", "tagline", "short_description", "introduction", "overview"]
    ordering_fields = ["order", "title"]

    def get_queryset(self):
        qs = ITCourse.objects.select_related("category", "instructor").prefetch_related(
            "modules",
            "instructor__specializations",
        )
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ITCourseDetailSerializer
        return ITCourseListSerializer


class StudentProjectShowcaseViewSet(viewsets.ModelViewSet):
    serializer_class = StudentProjectShowcaseSerializer
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["course__slug", "is_placeholder"]

    def get_queryset(self):
        qs = StudentProjectShowcase.objects.select_related("course")
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class CreativeITOverviewAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        categories = ITCategory.objects.filter(is_active=True).prefetch_related(
            "courses__instructor", "courses__category"
        )
        courses = ITCourse.objects.filter(is_active=True).select_related("category", "instructor")
        projects = StudentProjectShowcase.objects.filter(is_active=True).select_related("course")
        return Response(
            {
                "division": "IT Training",
                "headline": "Create. Innovate. Build Your Future.",
                "catalog_notice": (
                    "Course categories and syllabus frameworks below represent Cerebral Heights' "
                    "editable IT Training curriculum architecture. Individual cohorts open upon "
                    "official institutional confirmation."
                ),
                "categories": ITCategorySerializer(
                    categories, many=True, context={"request": request}
                ).data,
                "courses": ITCourseListSerializer(
                    courses, many=True, context={"request": request}
                ).data,
                "projects": StudentProjectShowcaseSerializer(
                    projects, many=True, context={"request": request}
                ).data,
            }
        )
