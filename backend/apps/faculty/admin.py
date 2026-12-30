from django.contrib import admin
from apps.core.admin_mixins import ImagePreviewAdminMixin
from .models import FacultyMember, Specialization


@admin.register(Specialization)
class SpecializationAdmin(admin.ModelAdmin):
    list_display = ("name", "division", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("division", "is_active")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(FacultyMember)
class FacultyMemberAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    preview_field_name = "photo"
    list_display = (
        "image_preview",
        "name",
        "designation",
        "division",
        "profile_type",
        "subject_or_specialization",
        "is_placeholder",
        "is_featured",
        "order",
        "is_active",
    )
    list_display_links = ("name",)
    list_editable = ("is_placeholder", "is_featured", "order", "is_active")
    list_filter = ("division", "profile_type", "is_placeholder", "is_featured", "is_active", "specializations")
    search_fields = ("name", "designation", "subject_or_specialization", "qualification", "biography")
    prepopulated_fields = {"slug": ("name",)}
    filter_horizontal = ("specializations",)
    readonly_fields = ("image_preview",)
