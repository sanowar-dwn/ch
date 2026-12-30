from django.contrib import admin
from .models import AdmissionEnquiry, ContactEnquiry


@admin.register(AdmissionEnquiry)
class AdmissionEnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "reference_code",
        "student_name",
        "division",
        "desired_program",
        "phone",
        "status",
        "created_at",
    )
    list_display_links = ("reference_code", "student_name")
    list_editable = ("status",)
    list_filter = ("division", "status", "created_at", "academic_program", "it_course")
    search_fields = (
        "reference_code",
        "student_name",
        "guardian_name",
        "phone",
        "email",
        "desired_program",
        "subject_or_course",
        "message",
    )
    readonly_fields = ("reference_code", "created_at", "updated_at")
    list_per_page = 25
    fieldsets = (
        (
            "Enquiry Tracking",
            {"fields": ("reference_code", "division", "status", "source_page", "created_at", "updated_at")},
        ),
        (
            "Applicant & Guardian Information",
            {"fields": ("student_name", "guardian_name", "phone", "email", "current_background")},
        ),
        (
            "Program & Course Selection",
            {
                "fields": (
                    "academic_program",
                    "it_course",
                    "desired_program",
                    "subject_or_course",
                    "message",
                )
            },
        ),
        (
            "Internal Administration",
            {"fields": ("admin_notes",)},
        ),
    )


@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "department", "subject", "status", "created_at")
    list_editable = ("status",)
    list_filter = ("department", "status", "created_at")
    search_fields = ("name", "email", "phone", "subject", "message")
    readonly_fields = ("created_at", "updated_at")
    list_per_page = 25
