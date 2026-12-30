from django.contrib import admin
from apps.core.admin_mixins import ImagePreviewAdminMixin
from .models import AcademicProgram, ProgramHighlight, Subject


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "short_description", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "code", "short_description", "overview")
    prepopulated_fields = {"slug": ("name",)}


class ProgramHighlightInline(admin.TabularInline):
    model = ProgramHighlight
    extra = 1


@admin.register(AcademicProgram)
class AcademicProgramAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "grade_label",
        "title",
        "tier",
        "curriculum_framework",
        "order",
        "is_active",
    )
    list_display_links = ("grade_label", "title")
    list_editable = ("order", "is_active")
    list_filter = ("tier", "is_active", "subjects")
    search_fields = ("title", "grade_label", "short_summary", "overview")
    prepopulated_fields = {"slug": ("grade_label",)}
    filter_horizontal = ("subjects",)
    readonly_fields = ("image_preview",)
    inlines = [ProgramHighlightInline]
    fieldsets = (
        (
            "Program Identity",
            {
                "fields": (
                    "title",
                    "grade_label",
                    "slug",
                    "tier",
                    "curriculum_framework",
                    "tagline",
                    "order",
                    "is_active",
                )
            },
        ),
        (
            "Academic Narrative & Methodology",
            {
                "fields": (
                    "short_summary",
                    "overview",
                    "teaching_methodology",
                    "assessment_approach",
                    "learning_focus",
                    "subjects",
                )
            },
        ),
        (
            "Visual Media",
            {"fields": ("featured_image", "image_preview", "fallback_image_url")},
        ),
        (
            "Search Engine Optimization",
            {"fields": ("seo_title", "seo_description")},
        ),
    )
