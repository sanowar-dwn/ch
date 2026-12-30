from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = [
        ("super_admin", "Institutional Super Admin"),
        ("academic_coordinator", "Academic Coordinator"),
        ("creative_it_coordinator", "IT Training Coordinator"),
        ("admissions_officer", "Admissions & Communications Officer"),
    ]

    role = models.CharField(
        max_length=40,
        choices=ROLE_CHOICES,
        default="super_admin",
    )
    designation = models.CharField(max_length=120, blank=True, default="")
    phone = models.CharField(max_length=30, blank=True, default="")

    class Meta:
        verbose_name = "Administrative User"
        verbose_name_plural = "Administrative Users"

    def __str__(self):
        full = self.get_full_name()
        return f"{full or self.username} ({self.get_role_display()})"
