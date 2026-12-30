from rest_framework import serializers
from apps.core.utils import resolve_image_url
from apps.faculty.serializers import FacultyMemberSerializer
from .models import CourseModule, ITCategory, ITCourse, StudentProjectShowcase


class CourseModuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseModule
        fields = ["id", "module_number", "title", "summary", "topics", "order"]


class ITCourseListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)
    availability_display = serializers.CharField(
        source="get_availability_status_display", read_only=True
    )
    instructor_name = serializers.CharField(
        source="instructor.name", read_only=True, default=""
    )
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = ITCourse
        fields = [
            "id",
            "title",
            "slug",
            "category",
            "category_name",
            "category_slug",
            "availability_status",
            "availability_display",
            "tagline",
            "short_description",
            "skills_covered",
            "learning_outcomes",
            "duration",
            "prerequisites",
            "eligibility",
            "instructor_name",
            "image_url",
            "is_featured",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )


class ITCourseDetailSerializer(ITCourseListSerializer):
    modules = CourseModuleSerializer(many=True, read_only=True)
    instructor = FacultyMemberSerializer(read_only=True)

    class Meta(ITCourseListSerializer.Meta):
        fields = ITCourseListSerializer.Meta.fields + [
            "introduction",
            "overview",
            "instructor",
            "modules",
            "seo_title",
            "seo_description",
            "updated_at",
        ]


class ITCategorySerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    course_count = serializers.SerializerMethodField()
    courses = serializers.SerializerMethodField()

    class Meta:
        model = ITCategory
        fields = [
            "id",
            "name",
            "slug",
            "code",
            "tagline",
            "description",
            "image_url",
            "course_count",
            "courses",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )

    def get_course_count(self, obj):
        active_courses = [c for c in obj.courses.all() if c.is_active]
        return len(active_courses)

    def get_courses(self, obj):
        active_courses = [c for c in obj.courses.all() if c.is_active]
        return ITCourseListSerializer(
            active_courses,
            many=True,
            context=self.context,
        ).data


class StudentProjectShowcaseSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source="course.title", read_only=True, default="")
    course_slug = serializers.CharField(source="course.slug", read_only=True, default="")
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = StudentProjectShowcase
        fields = [
            "id",
            "title",
            "slug",
            "course",
            "course_title",
            "course_slug",
            "discipline_label",
            "attribution_label",
            "summary",
            "image_url",
            "external_url",
            "is_placeholder",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )
