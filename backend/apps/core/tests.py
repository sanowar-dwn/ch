from django.core.management import call_command
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APIClient

from apps.admissions.models import AdmissionEnquiry, ContactEnquiry


class CerebralHeightsAPITestSuite(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_cerebral_heights")

    def setUp(self):
        self.client = APIClient()

    def test_public_read_endpoints_return_200(self):
        endpoints = [
            "/api/v1/core/config/",
            "/api/v1/core/health/",
            "/api/v1/academics/",
            "/api/v1/academics/programs/",
            "/api/v1/academics/programs/igcse/",
            "/api/v1/academics/subjects/",
            "/api/v1/it-training/",
            "/api/v1/it-training/categories/",
            "/api/v1/it-training/courses/",
            "/api/v1/it-training/courses/graphic-design/",
            "/api/v1/it-training/projects/",
            "/api/v1/faculty/",
            "/api/v1/content/home/",
            "/api/v1/content/about/",
            "/api/v1/content/achievements/",
            "/api/v1/content/testimonials/",
            "/api/v1/content/gallery/",
            "/api/v1/content/events/",
            "/robots.txt",
            "/sitemap.xml",
        ]
        for url in endpoints:
            res = self.client.get(url)
            self.assertEqual(res.status_code, status.HTTP_200_OK, f"Failed GET {url}")

    def test_it_training_courses_are_not_falsely_confirmed(self):
        res = self.client.get("/api/v1/it-training/courses/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(res.data), 8)
        for course in res.data:
            self.assertEqual(course["availability_status"], "enquiring")

    def test_public_admission_enquiry_submission_and_privacy(self):
        payload = {
            "division": "academic",
            "student_name": "<b>Tahmid Rahman</b>",
            "guardian_name": "Farhana Rahman",
            "phone": "+880 1711-000000",
            "email": "guardian@example.com",
            "current_background": "Class 8, English Version",
            "desired_program": "O Levels",
            "subject_or_course": "Mathematics, Physics, Chemistry",
            "message": "<script>alert(1)</script>Interested in foundational assessment.",
            "website_url": "",
        }
        post_res = self.client.post("/api/v1/admissions/enquiries/", payload, format="json")
        self.assertEqual(post_res.status_code, status.HTTP_201_CREATED)
        self.assertIn("reference_code", post_res.data)

        saved = AdmissionEnquiry.objects.get(reference_code=post_res.data["reference_code"])
        self.assertEqual(saved.student_name, "Tahmid Rahman")
        self.assertNotIn("<script>", saved.message)

        # Public visitors MUST NOT be able to list student enquiries
        list_res = self.client.get("/api/v1/admissions/enquiries/")
        self.assertIn(
            list_res.status_code,
            (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN),
        )

    def test_honeypot_blocks_spam_submissions(self):
        spam_payload = {
            "division": "creative_it",
            "student_name": "Spam Bot",
            "phone": "+8801711000000",
            "current_background": "N/A",
            "desired_program": "Web Development",
            "website_url": "https://spambot.invalid",
        }
        res = self.client.post("/api/v1/admissions/enquiries/", spam_payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)

    def test_public_contact_submission_and_privacy(self):
        payload = {
            "name": "Nusrat Jahan",
            "email": "nusrat@example.com",
            "phone": "+880 1811-000000",
            "department": "campus",
            "subject": "Campus Visit Appointment",
            "message": "We would like to visit Rasulpur R/A campus on Saturday afternoon.",
            "website_url": "",
        }
        res = self.client.post("/api/v1/contact/", payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactEnquiry.objects.count(), 1)

        list_res = self.client.get("/api/v1/contact/")
        self.assertIn(
            list_res.status_code,
            (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN),
        )
