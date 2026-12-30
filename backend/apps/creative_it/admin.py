from django.contrib import admin
from apps.core.admin_mixins import ImagePreviewAdminMixin
from .models import CourseModule, ITCategory, ITCourse, StudentProjectShowcase


@admin.register(ITCategory)
class ITCategoryAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = ("image_preview", "name", "code", "tagline", "order", "is_active")
    list_display_links = ("name",)
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "code", "tagline", "description")
    prepopulated_fields = {"slug": ("name",)}
    readonly_fields = ("image_preview",)


class CourseModuleInline(admin.StackedInline):
    model = CourseModule
    extra = 1


@admin.register(ITCourse)
class ITCourseAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "title",
        "category",
        "availability_status",
        "duration",
        "instructor",
        "is_featured",
        "order",
        "is_active",
    )
    list_display_links = ("title",)
    list_editable = ("availability_status", "is_featured", "order", "is_active")
    list_filter = ("availability_status", "category", "is_featured", "is_active")
    search_fields = ("title", "short_description", "introduction", "overview")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview",)
    inlines = [CourseModuleInline]
    fieldsets = (
        (
            "Course Identity & Confirmation State",
            {
                "fields": (
                    "category",
                    "title",
                    "slug",
                    "availability_status",
                    "tagline",
                    "is_featured",
                    "order",
                    "is_active",
                )
            },
        ),
        (
            "Editorial Overview & Outcomes",
            {
                "fields": (
                    "short_description",
                    "introduction",
                    "overview",
                    "skills_covered",
                    "learning_outcomes",
                )
            },
        ),
        (
            "Editable Parameters & Instructor",
            {
                "fields": (
                    "duration",
                    "prerequisites",
                    "eligibility",
                    "instructor",
                )
            },
        ),
        (
            "Visual Assets & SEO",
            {
                "fields": (
                    "featured_image",
                    "image_preview",
                    "fallback_image_url",
                    "seo_title",
                    "seo_description",
                )
            },
        ),
    )


@admin.register(StudentProjectShowcase)
class StudentProjectShowcaseAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "title",
        "discipline_label",
        "course",
        "is_placeholder",
        "order",
        "is_active",
    )
    list_display_links = ("title",)
    list_editable = ("is_placeholder", "order", "is_active")
    list_filter = ("is_placeholder", "is_active", "course")
    search_fields = ("title", "discipline_label", "attribution_label", "summary")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview",)
