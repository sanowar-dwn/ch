from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import AcademicProgram, Subject
from .serializers import (
    AcademicProgramDetailSerializer,
    AcademicProgramListSerializer,
    SubjectSerializer,
)


class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.filter(is_active=True)
    serializer_class = SubjectSerializer
    lookup_field = "slug"
    pagination_class = None


class AcademicProgramViewSet(viewsets.ModelViewSet):
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["tier", "subjects__slug"]
    search_fields = ["title", "grade_label", "short_summary", "overview"]
    ordering_fields = ["order", "title"]

    def get_queryset(self):
        qs = AcademicProgram.objects.prefetch_related("subjects", "highlights")
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs

    def get_serializer_class(self):
        if self.action == "retrieve":
            return AcademicProgramDetailSerializer
        return AcademicProgramListSerializer


class AcademicsOverviewAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        programs = AcademicProgram.objects.filter(is_active=True).prefetch_related(
            "subjects", "highlights"
        )
        subjects = Subject.objects.filter(is_active=True)
        return Response(
            {
                "division": "Academic Education",
                "headline": "Structured Academic Foundations from Primary Learning to International Qualifications.",
                "programs": AcademicProgramListSerializer(
                    programs, many=True, context={"request": request}
                ).data,
                "subjects": SubjectSerializer(subjects, many=True).data,
            }
        )
