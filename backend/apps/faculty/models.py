from django.db import models
from django.utils.text import slugify
from apps.core.models import PublishableModel


class Specialization(PublishableModel):
    DIVISION_CHOICES = [
        ("academic", "Academic Education"),
        ("creative_it", "IT Training"),
        ("both", "Cross-Divisional"),
    ]

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    division = models.CharField(max_length=30, choices=DIVISION_CHOICES, default="academic")

    class Meta:
        ordering = ["order", "name"]
        verbose_name = "Subject / Specialization Tag"
        verbose_name_plural = "Subject / Specialization Tags"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class FacultyMember(PublishableModel):
    PROFILE_TYPE_CHOICES = [
        ("academic", "Academic Teacher"),
        ("international", "International Curriculum Teacher"),
        ("creative_it", "IT Training Instructor"),
        ("trainer", "Professional Trainer"),
    ]
    DIVISION_CHOICES = [
        ("academic", "Academic Education"),
        ("creative_it", "IT Training"),
        ("both", "Academic & IT Training"),
    ]

    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True, blank=True)
    profile_type = models.CharField(
        max_length=30,
        choices=PROFILE_TYPE_CHOICES,
        db_index=True,
    )
    division = models.CharField(
        max_length=30,
        choices=DIVISION_CHOICES,
        default="academic",
        db_index=True,
    )
    designation = models.CharField(max_length=150)
    subject_or_specialization = models.CharField(max_length=180)
    specializations = models.ManyToManyField(
        Specialization,
        related_name="faculty_members",
        blank=True,
    )
    qualification = models.CharField(
        max_length=220,
        blank=True,
        default="",
        help_text="Verified academic or professional credentials. Leave blank or placeholder until verified.",
    )
    biography = models.TextField(blank=True, default="")
    photo = models.ImageField(upload_to="faculty/", blank=True, null=True)
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    is_placeholder = models.BooleanField(
        default=False,
        help_text="Mark true when this entry is an unverified directory placeholder awaiting official faculty details.",
    )
    is_featured = models.BooleanField(
        default=True,
        help_text="Include on homepage and division highlights.",
    )

    class Meta:
        ordering = ["order", "name"]
        verbose_name = "Faculty Member / Trainer"
        verbose_name_plural = "Faculty & Trainers"

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.name) or "faculty-profile"
            slug = base
            idx = 1
            while FacultyMember.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                idx += 1
                slug = f"{base}-{idx}"
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} — {self.designation}"
