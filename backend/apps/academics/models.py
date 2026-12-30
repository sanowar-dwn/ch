from django.db import models
from django.utils.text import slugify
from apps.core.models import PublishableModel


class Subject(PublishableModel):
    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    code = models.CharField(max_length=24, blank=True, default="")
    short_description = models.CharField(max_length=260)
    overview = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["order", "name"]
        verbose_name = "Academic Subject"
        verbose_name_plural = "Academic Subjects"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class AcademicProgram(PublishableModel):
    TIER_CHOICES = [
        ("primary", "Primary"),
        ("junior", "Junior"),
        ("secondary", "Secondary"),
        ("international", "International"),
    ]

    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    tier = models.CharField(max_length=30, choices=TIER_CHOICES, db_index=True)
    grade_label = models.CharField(
        max_length=80,
        help_text="Short program badge, e.g. Class 4–5, IGCSE, O Levels, A Levels.",
    )
    curriculum_framework = models.CharField(
        max_length=160,
        default="National & International Curriculum Alignment",
    )
    tagline = models.CharField(max_length=240)
    short_summary = models.TextField()
    overview = models.TextField()
    teaching_methodology = models.TextField(blank=True, default="")
    assessment_approach = models.TextField(blank=True, default="")
    learning_focus = models.JSONField(
        default=list,
        blank=True,
        help_text="List of key academic focus pillars (JSON array of strings).",
    )
    subjects = models.ManyToManyField(
        Subject,
        related_name="programs",
        blank=True,
    )
    featured_image = models.ImageField(
        upload_to="academics/programs/",
        blank=True,
        null=True,
    )
    fallback_image_url = models.CharField(
        max_length=500,
        blank=True,
        default="",
        help_text="Temporary or static editorial image URL used when no image file is uploaded.",
    )
    seo_title = models.CharField(max_length=160, blank=True, default="")
    seo_description = models.CharField(max_length=320, blank=True, default="")

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Academic Program"
        verbose_name_plural = "Academic Programs"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.grade_label or self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.get_tier_display()}: {self.grade_label}"


class ProgramHighlight(models.Model):
    program = models.ForeignKey(
        AcademicProgram,
        on_delete=models.CASCADE,
        related_name="highlights",
    )
    title = models.CharField(max_length=140)
    description = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Program Learning Pillar"
        verbose_name_plural = "Program Learning Pillars"

    def __str__(self):
        return f"{self.program.grade_label} — {self.title}"
