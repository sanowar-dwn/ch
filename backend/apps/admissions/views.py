from rest_framework import status, viewsets
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .models import AdmissionEnquiry, ContactEnquiry
from .serializers import (
    PublicAdmissionEnquiryCreateSerializer,
    PublicContactEnquiryCreateSerializer,
    StaffAdmissionEnquirySerializer,
    StaffContactEnquirySerializer,
)


class AdmissionEnquiryViewSet(viewsets.ModelViewSet):
    """
    Public visitors may only POST new enquiries.
    Reading, updating, or listing student enquiries is strictly restricted to staff users.
    """

    queryset = AdmissionEnquiry.objects.select_related("academic_program", "it_course")
    filterset_fields = ["division", "status"]
    search_fields = ["reference_code", "student_name", "guardian_name", "phone", "email", "desired_program"]

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return [IsAdminUser()]

    def get_throttles(self):
        if self.action == "create":
            self.throttle_scope = "enquiry_submit"
            return [ScopedRateThrottle()]
        return super().get_throttles()

    def get_serializer_class(self):
        if self.action == "create":
            return PublicAdmissionEnquiryCreateSerializer
        return StaffAdmissionEnquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        return Response(
            {
                "status": "received",
                "reference_code": instance.reference_code,
                "division": instance.division,
                "desired_program": instance.desired_program,
                "message": (
                    "Thank you. Your enquiry has been logged with Cerebral Heights Admissions. "
                    "Our academic or IT training desk will contact you shortly."
                ),
            },
            status=status.HTTP_201_CREATED,
        )


class ContactEnquiryViewSet(viewsets.ModelViewSet):
    queryset = ContactEnquiry.objects.all()
    filterset_fields = ["department", "status"]
    search_fields = ["name", "email", "phone", "subject", "message"]

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return [IsAdminUser()]

    def get_throttles(self):
        if self.action == "create":
            self.throttle_scope = "enquiry_submit"
            return [ScopedRateThrottle()]
        return super().get_throttles()

    def get_serializer_class(self):
        if self.action == "create":
            return PublicContactEnquiryCreateSerializer
        return StaffContactEnquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "status": "received",
                "message": (
                    "Thank you for contacting Cerebral Heights. "
                    "Our office at Rasulpur R/A, Dhonia, Dhaka has received your message."
                ),
            },
            status=status.HTTP_201_CREATED,
        )
