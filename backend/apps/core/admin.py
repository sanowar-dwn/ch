from django.contrib import admin
from django.utils.html import format_html
from .models import SiteConfiguration

admin.site.site_header = "Cerebral Heights — Institutional CMS"
admin.site.site_title = "Cerebral Heights Admin"
admin.site.index_title = "Editorial Content, Programs & Admissions Management"


@admin.register(SiteConfiguration)
class SiteConfigurationAdmin(admin.ModelAdmin):
    fieldsets = (
        (
            "Institution Identity",
            {
                "fields": (
                    "institution_name",
                    "tagline",
                    "institutional_intro",
                    "experience_statement",
                )
            },
        ),
        (
            "Brand Logo Assets (Proportions & Colors Preserved)",
            {
                "fields": (
                    "logo_on_light",
                    "logo_light_preview",
                    "logo_on_dark",
                    "logo_dark_preview",
                )
            },
        ),
        (
            "Campus Location & Direct Contact",
            {
                "fields": (
                    "address",
                    "city",
                    "country",
                    "phone_primary",
                    "phone_secondary",
                    "whatsapp_number",
                    "email_primary",
                    "email_admissions",
                    "opening_hours",
                    "google_maps_embed_url",
                    "google_maps_link",
                )
            },
        ),
        (
            "Social Channels",
            {
                "fields": (
                    "facebook_url",
                    "instagram_url",
                    "linkedin_url",
                    "youtube_url",
                )
            },
        ),
        (
            "SEO & Marketing Integrations",
            {
                "fields": (
                    "default_seo_title",
                    "default_seo_description",
                    "og_image",
                    "ga4_measurement_id",
                    "meta_pixel_id",
                    "google_site_verification",
                )
            },
        ),
    )
    readonly_fields = ("logo_light_preview", "logo_dark_preview")

    def has_add_permission(self, request):
        return not SiteConfiguration.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def logo_light_preview(self, obj):
        if obj.logo_on_light:
            return format_html(
                '<div style="background:#fff;padding:12px;border:1px solid #e5e5e5;display:inline-block;">'
                '<img src="{}" style="max-height:44px;width:auto;" /></div>',
                obj.logo_on_light.url,
            )
        return "Using default proportion-locked brand asset (/brand/logo-on-light.svg)"

    def logo_dark_preview(self, obj):
        if obj.logo_on_dark:
            return format_html(
                '<div style="background:#000;padding:12px;border:1px solid #262626;display:inline-block;">'
                '<img src="{}" style="max-height:44px;width:auto;" /></div>',
                obj.logo_on_dark.url,
            )
        return "Using default proportion-locked brand asset (/brand/logo-on-dark.svg)"
