from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class PublishableModel(TimeStampedModel):
    is_active = models.BooleanField(
        default=True,
        help_text="Uncheck to hide this item from the public website without deleting it.",
    )
    order = models.PositiveIntegerField(
        default=0,
        db_index=True,
        help_text="Lower numbers appear first.",
    )

    class Meta:
        abstract = True
        ordering = ["order", "-created_at"]


class SingletonModel(TimeStampedModel):
    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class SiteConfiguration(SingletonModel):
    institution_name = models.CharField(max_length=150, default="Cerebral Heights")
    tagline = models.CharField(
        max_length=220,
        default="Where Knowledge Meets Creativity.",
    )
    institutional_intro = models.TextField(
        default=(
            "Cerebral Heights is a multi-disciplinary educational institution in Dhaka "
            "uniting rigorous academic foundations with contemporary technology and creative skill development."
        )
    )
    experience_statement = models.CharField(
        max_length=240,
        default="Approximately seven years of dedicated educational practice in Dhaka.",
    )

    # Brand Logos (Light surface & Dark surface variants)
    logo_on_light = models.ImageField(
        upload_to="brand/",
        blank=True,
        null=True,
        help_text="Official logo for white/light backgrounds. Original proportions and colors are preserved.",
    )
    logo_on_dark = models.ImageField(
        upload_to="brand/",
        blank=True,
        null=True,
        help_text="Official logo for black/dark backgrounds. Original proportions and colors are preserved.",
    )

    # Location & Contact
    address = models.CharField(
        max_length=255,
        default="Rasulpur R/A, Dhonia, Dhaka, Bangladesh",
    )
    city = models.CharField(max_length=100, default="Dhaka")
    country = models.CharField(max_length=100, default="Bangladesh")
    phone_primary = models.CharField(
        max_length=40,
        blank=True,
        default="",
        help_text="Primary institutional contact number (leave blank until confirmed or update in Admin).",
    )
    phone_secondary = models.CharField(max_length=40, blank=True, default="")
    whatsapp_number = models.CharField(
        max_length=40,
        blank=True,
        default="",
        help_text="Digits with country code, e.g. 8801XXXXXXXXX.",
    )
    email_primary = models.EmailField(
        blank=True,
        default="info@cerebralheights.edu.bd",
    )
    email_admissions = models.EmailField(
        blank=True,
        default="admissions@cerebralheights.edu.bd",
    )
    opening_hours = models.CharField(
        max_length=255,
        default="Saturday – Thursday: 9:00 AM – 8:00 PM · Friday: Closed",
    )

    # Maps & Socials
    google_maps_embed_url = models.URLField(
        max_length=600,
        blank=True,
        default="https://www.google.com/maps?q=Rasulpur+R/A,+Dhonia,+Dhaka,+Bangladesh&output=embed",
    )
    google_maps_link = models.URLField(
        max_length=600,
        blank=True,
        default="https://www.google.com/maps/search/?api=1&query=Rasulpur+R%2FA+Dhonia+Dhaka+Bangladesh",
    )
    facebook_url = models.URLField(blank=True, default="")
    instagram_url = models.URLField(blank=True, default="")
    linkedin_url = models.URLField(blank=True, default="")
    youtube_url = models.URLField(blank=True, default="")

    # SEO & Marketing Integration
    default_seo_title = models.CharField(
        max_length=160,
        default="Cerebral Heights | Academic Education & IT Training in Dhaka",
    )
    default_seo_description = models.TextField(
        max_length=320,
        default=(
            "Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education "
            "(Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development."
        ),
    )
    og_image = models.ImageField(upload_to="brand/seo/", blank=True, null=True)
    ga4_measurement_id = models.CharField(
        max_length=40,
        blank=True,
        default="",
        help_text="Optional Google Analytics 4 ID (e.g. G-XXXXXXXXXX).",
    )
    meta_pixel_id = models.CharField(
        max_length=40,
        blank=True,
        default="",
        help_text="Optional Meta Pixel ID.",
    )
    google_site_verification = models.CharField(
        max_length=120,
        blank=True,
        default="",
        help_text="Optional Google Search Console verification token.",
    )

    class Meta:
        verbose_name = "Site Configuration"
        verbose_name_plural = "Site Configuration"

    def __str__(self):
        return f"{self.institution_name} — Global Configuration"
