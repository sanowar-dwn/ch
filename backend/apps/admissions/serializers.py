from rest_framework import serializers
from apps.core.utils import sanitize_plain_text
from .models import AdmissionEnquiry, ContactEnquiry


class PublicAdmissionEnquiryCreateSerializer(serializers.ModelSerializer):
    website_url = serializers.CharField(
        required=False,
        allow_blank=True,
        write_only=True,
        help_text="Anti-spam honeypot field; must remain empty.",
    )

    class Meta:
        model = AdmissionEnquiry
        fields = [
            "reference_code",
            "division",
            "student_name",
            "guardian_name",
            "phone",
            "email",
            "current_background",
            "academic_program",
            "it_course",
            "desired_program",
            "subject_or_course",
            "message",
            "source_page",
            "website_url",
        ]
        read_only_fields = ["reference_code"]

    def validate_website_url(self, value):
        if value and value.strip():
            raise serializers.ValidationError("Spam submission rejected.")
        return ""

    def validate(self, attrs):
        attrs.pop("website_url", None)
        for key in (
            "student_name",
            "guardian_name",
            "phone",
            "current_background",
            "desired_program",
            "subject_or_course",
            "message",
            "source_page",
        ):
            if key in attrs and isinstance(attrs[key], str):
                attrs[key] = sanitize_plain_text(attrs[key])

        if len(attrs.get("student_name", "")) < 2:
            raise serializers.ValidationError(
                {"student_name": "Please enter the student's full name."}
            )
        if not attrs.get("desired_program"):
            raise serializers.ValidationError(
                {"desired_program": "Please select a desired program or course track."}
            )
        if not attrs.get("current_background"):
            raise serializers.ValidationError(
                {"current_background": "Please share your current academic level or background."}
            )
        return attrs


class StaffAdmissionEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = AdmissionEnquiry
        fields = "__all__"


class PublicContactEnquiryCreateSerializer(serializers.ModelSerializer):
    website_url = serializers.CharField(
        required=False,
        allow_blank=True,
        write_only=True,
    )

    class Meta:
        model = ContactEnquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "department",
            "subject",
            "message",
            "website_url",
        ]
        read_only_fields = ["id"]

    def validate_website_url(self, value):
        if value and value.strip():
            raise serializers.ValidationError("Spam submission rejected.")
        return ""

    def validate(self, attrs):
        attrs.pop("website_url", None)
        for key in ("name", "phone", "subject", "message"):
            if key in attrs and isinstance(attrs[key], str):
                attrs[key] = sanitize_plain_text(attrs[key])
        if len(attrs.get("message", "")) < 10:
            raise serializers.ValidationError(
                {"message": "Please enter a brief message (at least 10 characters)."}
            )
        return attrs


class StaffContactEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactEnquiry
        fields = "__all__"
