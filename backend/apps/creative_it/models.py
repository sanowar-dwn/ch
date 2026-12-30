from django.db import models
from django.utils.text import slugify
from apps.core.models import PublishableModel


class ITCategory(PublishableModel):
    name = models.CharField(max_length=140, unique=True)
    slug = models.SlugField(max_length=160, unique=True, blank=True)
    code = models.CharField(max_length=24, blank=True, default="")
    tagline = models.CharField(max_length=220)
    description = models.TextField()
    featured_image = models.ImageField(
        upload_to="creative_it/categories/",
        blank=True,
        null=True,
    )
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")

    class Meta:
        ordering = ["order", "name"]
        verbose_name = "IT Training Category"
        verbose_name_plural = "IT Training Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class ITCourse(PublishableModel):
    AVAILABILITY_CHOICES = [
        ("enquiring", "Proposed Track — Register Interest"),
        ("upcoming", "Upcoming Cohort — Schedule Pending"),
        ("confirmed", "Confirmed & Open for Enrollment"),
    ]

    category = models.ForeignKey(
        ITCategory,
        on_delete=models.CASCADE,
        related_name="courses",
    )
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    availability_status = models.CharField(
        max_length=24,
        choices=AVAILABILITY_CHOICES,
        default="enquiring",
        db_index=True,
        help_text=(
            "Keep as 'Proposed Track' or 'Upcoming Cohort' until the institution "
            "officially confirms active enrollment for this course."
        ),
    )
    tagline = models.CharField(max_length=240, blank=True, default="")
    short_description = models.TextField()
    introduction = models.TextField()
    overview = models.TextField()
    skills_covered = models.JSONField(
        default=list,
        blank=True,
        help_text="JSON array of practical skills/tools covered.",
    )
    learning_outcomes = models.JSONField(
        default=list,
        blank=True,
        help_text="JSON array of learning objectives and outcomes.",
    )
    duration = models.CharField(
        max_length=160,
        blank=True,
        default="To be announced upon cohort confirmation",
        help_text="Editable duration field. Avoid inventing unconfirmed durations.",
    )
    prerequisites = models.CharField(
        max_length=240,
        blank=True,
        default="Foundational computer literacy; specific prerequisites confirmed per cohort",
    )
    eligibility = models.CharField(
        max_length=240,
        blank=True,
        default="Open to students, graduates, and aspiring digital practitioners",
    )
    instructor = models.ForeignKey(
        "faculty.FacultyMember",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="it_courses",
    )
    featured_image = models.ImageField(
        upload_to="creative_it/courses/",
        blank=True,
        null=True,
    )
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    is_featured = models.BooleanField(default=True)
    seo_title = models.CharField(max_length=160, blank=True, default="")
    seo_description = models.CharField(max_length=320, blank=True, default="")

    class Meta:
        ordering = ["order", "title"]
        verbose_name = "IT Training Course"
        verbose_name_plural = "IT Training Courses"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.get_availability_status_display()})"


class CourseModule(models.Model):
    course = models.ForeignKey(
        ITCourse,
        on_delete=models.CASCADE,
        related_name="modules",
    )
    module_number = models.CharField(max_length=20, default="01")
    title = models.CharField(max_length=160)
    summary = models.TextField(blank=True, default="")
    topics = models.JSONField(
        default=list,
        blank=True,
        help_text="JSON array of topics in this module.",
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Course Curriculum Module"
        verbose_name_plural = "Course Curriculum Modules"

    def __str__(self):
        return f"{self.course.title} — {self.module_number}: {self.title}"


class StudentProjectShowcase(PublishableModel):
    course = models.ForeignKey(
        ITCourse,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="project_showcases",
    )
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    discipline_label = models.CharField(max_length=120)
    attribution_label = models.CharField(
        max_length=160,
        default="Studio Curriculum Prototype Framework",
    )
    summary = models.TextField()
    featured_image = models.ImageField(
        upload_to="creative_it/projects/",
        blank=True,
        null=True,
    )
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    external_url = models.URLField(blank=True, default="")
    is_placeholder = models.BooleanField(
        default=True,
        help_text="Keep checked until verified student capstone submissions are published.",
    )

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Student Project Showcase"
        verbose_name_plural = "Student Project Showcases"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
