from rest_framework import serializers
from apps.core.utils import resolve_image_url
from .models import FacultyMember, Specialization


class SpecializationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Specialization
        fields = ["id", "name", "slug", "division", "order"]


class FacultyMemberSerializer(serializers.ModelSerializer):
    profile_type_display = serializers.CharField(source="get_profile_type_display", read_only=True)
    division_display = serializers.CharField(source="get_division_display", read_only=True)
    specializations = SpecializationSerializer(many=True, read_only=True)
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = FacultyMember
        fields = [
            "id",
            "name",
            "slug",
            "profile_type",
            "profile_type_display",
            "division",
            "division_display",
            "designation",
            "subject_or_specialization",
            "specializations",
            "qualification",
            "biography",
            "photo_url",
            "is_placeholder",
            "is_featured",
            "order",
        ]

    def get_photo_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.photo,
            obj.fallback_image_url,
        )
