from rest_framework import serializers
from apps.core.utils import resolve_image_url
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


class ApproachPillarSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApproachPillar
        fields = ["id", "index_label", "title", "description", "division_focus", "order"]


class HomepageContentSerializer(serializers.ModelSerializer):
    hero_image_url = serializers.SerializerMethodField()
    intro_primary_image_url = serializers.SerializerMethodField()
    intro_secondary_image_url = serializers.SerializerMethodField()
    approach_pillars = serializers.SerializerMethodField()

    class Meta:
        model = HomepageContent
        fields = [
            "hero_eyebrow",
            "hero_headline",
            "hero_supporting_copy",
            "hero_academic_summary",
            "hero_academic_cta",
            "hero_creative_it_summary",
            "hero_creative_it_cta",
            "hero_image_url",
            "hero_image_caption",
            "intro_headline",
            "intro_lead",
            "intro_body",
            "intro_primary_image_url",
            "intro_secondary_image_url",
            "divisions_headline",
            "creative_it_headline",
            "creative_it_subcopy",
            "approach_headline",
            "approach_intro",
            "approach_pillars",
            "admission_cta_headline",
            "admission_cta_subcopy",
            "updated_at",
        ]

    def get_hero_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.hero_image,
            obj.hero_fallback_image_url,
        )

    def get_intro_primary_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.intro_primary_image,
            obj.intro_primary_fallback_url,
        )

    def get_intro_secondary_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.intro_secondary_image,
            obj.intro_secondary_fallback_url,
        )

    def get_approach_pillars(self, obj):
        pillars = ApproachPillar.objects.filter(is_active=True)
        return ApproachPillarSerializer(pillars, many=True).data


class AboutPageContentSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    approach_pillars = serializers.SerializerMethodField()

    class Meta:
        model = AboutPageContent
        fields = [
            "headline",
            "subheadline",
            "our_story",
            "mission",
            "vision",
            "educational_philosophy",
            "our_approach",
            "institutional_history",
            "campus_introduction",
            "image_url",
            "approach_pillars",
            "updated_at",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )

    def get_approach_pillars(self, obj):
        pillars = ApproachPillar.objects.filter(is_active=True)
        return ApproachPillarSerializer(pillars, many=True).data


class AnnouncementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Announcement
        fields = ["id", "title", "message", "link_label", "link_url", "order"]


class AchievementSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source="get_category_display", read_only=True)
    division_display = serializers.CharField(source="get_division_display", read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Achievement
        fields = [
            "id",
            "title",
            "slug",
            "category",
            "category_display",
            "division",
            "division_display",
            "year_label",
            "recipient_label",
            "summary",
            "details",
            "image_url",
            "is_verified",
            "is_placeholder",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )


class TestimonialSerializer(serializers.ModelSerializer):
    role_category_display = serializers.CharField(
        source="get_role_category_display", read_only=True
    )
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = Testimonial
        fields = [
            "id",
            "author_name",
            "role_category",
            "role_category_display",
            "role_detail",
            "quote",
            "photo_url",
            "is_verified",
            "is_placeholder",
            "order",
        ]

    def get_photo_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.photo,
            obj.fallback_image_url,
        )


class GalleryItemSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source="get_category_display", read_only=True)
    media_type_display = serializers.CharField(source="get_media_type_display", read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = GalleryItem
        fields = [
            "id",
            "title",
            "caption",
            "category",
            "category_display",
            "media_type",
            "media_type_display",
            "aspect_ratio",
            "image_url",
            "video_url",
            "recorded_label",
            "is_placeholder",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )


class CampusEventSerializer(serializers.ModelSerializer):
    event_type_display = serializers.CharField(source="get_event_type_display", read_only=True)
    division_display = serializers.CharField(source="get_division_display", read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = CampusEvent
        fields = [
            "id",
            "title",
            "slug",
            "event_type",
            "event_type_display",
            "division",
            "division_display",
            "date_label",
            "venue",
            "summary",
            "description",
            "image_url",
            "is_upcoming",
            "is_placeholder",
            "order",
        ]

    def get_image_url(self, obj):
        return resolve_image_url(
            self.context.get("request"),
            obj.featured_image,
            obj.fallback_image_url,
        )
