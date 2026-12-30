from rest_framework import serializers
from apps.core.utils import resolve_image_url
from .models import AcademicProgram, ProgramHighlight, Subject


class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = [
            "id",
            "name",
            "slug",
            "code",
            "short_description",
            "overview",
            "order",
        ]


class ProgramHighlightSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProgramHighlight
        fields = ["id", "title", "description", "order"]


class AcademicProgramListSerializer(serializers.ModelSerializer):
    tier_display = serializers.CharField(source="get_tier_display", read_only=True)
    subjects = SubjectSerializer(many=True, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = AcademicProgram
        fields = [
            "id",
            "title",
            "slug",
            "tier",
            "tier_display",
            "grade_label",
            "curriculum_framework",
            "tagline",
            "short_summary",
            "learning_focus",
            "subjects",
            "image_url",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )


class AcademicProgramDetailSerializer(AcademicProgramListSerializer):
    highlights = ProgramHighlightSerializer(many=True, read_only=True)

    class Meta(AcademicProgramListSerializer.Meta):
        fields = AcademicProgramListSerializer.Meta.fields + [
            "overview",
            "teaching_methodology",
            "assessment_approach",
            "highlights",
            "seo_title",
            "seo_description",
            "updated_at",
        ]
