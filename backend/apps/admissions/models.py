import secrets
from django.core.validators import RegexValidator
from django.db import models
from django.utils import timezone
from apps.core.models import TimeStampedModel

phone_validator = RegexValidator(
    regex=r"^[0-9+\-\s()]{7,24}$",
    message="Enter a valid phone number (7–24 digits, spaces, or + prefix).",
)


def generate_enquiry_reference() -> str:
    year = timezone.now().year
    token = secrets.token_hex(2).upper()
    return f"CH-{year}-{token}"


class AdmissionEnquiry(TimeStampedModel):
    DIVISION_CHOICES = [
        ("academic", "Academic Education"),
        ("creative_it", "IT Training"),
    ]
    STATUS_CHOICES = [
        ("new", "New Enquiry"),
        ("in_review", "In Review"),
        ("contacted", "Contacted"),
        ("counseling", "Counseling Scheduled"),
        ("enrolled", "Enrolled"),
        ("archived", "Archived"),
    ]

    reference_code = models.CharField(
        max_length=24,
        unique=True,
        default=generate_enquiry_reference,
        editable=False,
    )
    division = models.CharField(max_length=24, choices=DIVISION_CHOICES, db_index=True)
    student_name = models.CharField(max_length=150)
    guardian_name = models.CharField(
        max_length=150,
        blank=True,
        default="",
        help_text="Parent or guardian name (recommended for school-level Academic programs).",
    )
    phone = models.CharField(max_length=30, validators=[phone_validator])
    email = models.EmailField(blank=True, default="")
    current_background = models.CharField(
        max_length=180,
        help_text="Current class/school or educational/professional background.",
    )
    academic_program = models.ForeignKey(
        "academics.AcademicProgram",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="enquiries",
    )
    it_course = models.ForeignKey(
        "creative_it.ITCourse",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="enquiries",
    )
    desired_program = models.CharField(max_length=180)
    subject_or_course = models.CharField(max_length=200, blank=True, default="")
    message = models.TextField(blank=True, default="")
    source_page = models.CharField(max_length=120, blank=True, default="/admissions")

    status = models.CharField(
        max_length=24,
        choices=STATUS_CHOICES,
        default="new",
        db_index=True,
    )
    admin_notes = models.TextField(
        blank=True,
        default="",
        help_text="Internal staff notes (never exposed publicly).",
    )

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Admission & Course Enquiry"
        verbose_name_plural = "Admission & Course Enquiries"

    def __str__(self):
        return f"[{self.reference_code}] {self.student_name} — {self.get_division_display()}"


class ContactEnquiry(TimeStampedModel):
    STATUS_CHOICES = [
        ("new", "New Message"),
        ("responded", "Responded"),
        ("archived", "Archived"),
    ]
    DEPARTMENT_CHOICES = [
        ("general", "General Institutional Enquiry"),
        ("academic", "Academic Education Desk"),
        ("creative_it", "IT Training Desk"),
        ("campus", "Campus Visit / Appointment"),
    ]

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True, default="")
    department = models.CharField(
        max_length=30,
        choices=DEPARTMENT_CHOICES,
        default="general",
    )
    subject = models.CharField(max_length=200)
    message = models.TextField()
    status = models.CharField(
        max_length=24,
        choices=STATUS_CHOICES,
        default="new",
        db_index=True,
    )
    admin_notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self):
        return f"{self.name} — {self.subject}"
