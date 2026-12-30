from rest_framework import viewsets
from .models import FacultyMember, Specialization
from .serializers import FacultyMemberSerializer, SpecializationSerializer


class SpecializationViewSet(viewsets.ModelViewSet):
    queryset = Specialization.objects.filter(is_active=True)
    serializer_class = SpecializationSerializer
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["division"]


class FacultyMemberViewSet(viewsets.ModelViewSet):
    serializer_class = FacultyMemberSerializer
    lookup_field = "slug"
    pagination_class = None
    filterset_fields = ["division", "profile_type", "is_featured", "is_placeholder", "specializations__slug"]
    search_fields = ["name", "designation", "subject_or_specialization", "qualification", "biography"]
    ordering_fields = ["order", "name"]

    def get_queryset(self):
        qs = FacultyMember.objects.prefetch_related("specializations")
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs
