from rest_framework import serializers
from .models import SiteConfiguration
from .utils import resolve_image_url


class SiteConfigurationSerializer(serializers.ModelSerializer):
    logo_on_light_url = serializers.SerializerMethodField()
    logo_on_dark_url = serializers.SerializerMethodField()
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = SiteConfiguration
        fields = [
            "institution_name",
            "tagline",
            "institutional_intro",
            "experience_statement",
            "logo_on_light_url",
            "logo_on_dark_url",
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
            "facebook_url",
            "instagram_url",
            "linkedin_url",
            "youtube_url",
            "default_seo_title",
            "default_seo_description",
            "og_image_url",
            "ga4_measurement_id",
            "meta_pixel_id",
            "google_site_verification",
            "updated_at",
        ]

    def get_logo_on_light_url(self, obj):
        return resolve_image_url(self.context.get("request"), obj.logo_on_light, "")

    def get_logo_on_dark_url(self, obj):
        return resolve_image_url(self.context.get("request"), obj.logo_on_dark, "")

    def get_og_image_url(self, obj):
        return resolve_image_url(self.context.get("request"), obj.og_image, "")
