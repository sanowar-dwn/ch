from django.contrib import admin
from apps.core.admin_mixins import ImagePreviewAdminMixin
from .models import (
    AboutPageContent,
    Achievement,
    Announcement,
    ApproachPillar,
    CampusEvent,
    GalleryItem,
    HomepageContent,
    Testimonial,
)


@admin.register(HomepageContent)
class HomepageContentAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not HomepageContent.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(AboutPageContent)
class AboutPageContentAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not AboutPageContent.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ApproachPillar)
class ApproachPillarAdmin(admin.ModelAdmin):
    list_display = ("index_label", "title", "division_focus", "order", "is_active")
    list_editable = ("order", "is_active")
    search_fields = ("title", "description")


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = ("title", "message", "link_url", "order", "is_active")
    list_editable = ("order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "message")


@admin.register(Achievement)
class AchievementAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "title",
        "category",
        "division",
        "year_label",
        "is_verified",
        "is_placeholder",
        "order",
        "is_active",
    )
    list_display_links = ("title",)
    list_editable = ("is_verified", "is_placeholder", "order", "is_active")
    list_filter = ("category", "division", "is_verified", "is_placeholder", "is_active")
    search_fields = ("title", "recipient_label", "summary", "details")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview",)


@admin.register(Testimonial)
class TestimonialAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    preview_field_name = "photo"
    list_display = (
        "author_name",
        "role_category",
        "role_detail",
        "is_verified",
        "is_placeholder",
        "order",
        "is_active",
    )
    list_editable = ("is_verified", "is_placeholder", "order", "is_active")
    list_filter = ("role_category", "is_verified", "is_placeholder", "is_active")
    search_fields = ("author_name", "role_detail", "quote")


@admin.register(GalleryItem)
class GalleryItemAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "title",
        "category",
        "media_type",
        "aspect_ratio",
        "is_placeholder",
        "order",
        "is_active",
    )
    list_display_links = ("title",)
    list_editable = ("category", "aspect_ratio", "is_placeholder", "order", "is_active")
    list_filter = ("category", "media_type", "is_placeholder", "is_active")
    search_fields = ("title", "caption", "recorded_label")
    readonly_fields = ("image_preview",)


@admin.register(CampusEvent)
class CampusEventAdmin(ImagePreviewAdminMixin, admin.ModelAdmin):
    list_display = (
        "image_preview",
        "title",
        "event_type",
        "division",
        "date_label",
        "is_upcoming",
        "is_placeholder",
        "order",
        "is_active",
    )
    list_display_links = ("title",)
    list_editable = ("is_upcoming", "is_placeholder", "order", "is_active")
    list_filter = ("event_type", "division", "is_upcoming", "is_placeholder", "is_active")
    search_fields = ("title", "summary", "description", "venue")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview",)
