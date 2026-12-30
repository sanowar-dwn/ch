from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.admissions.views import ContactEnquiryViewSet
from apps.core.views import robots_txt_view, sitemap_xml_view

contact_router = DefaultRouter()
contact_router.register("", ContactEnquiryViewSet, basename="contact-enquiry")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("robots.txt", robots_txt_view, name="robots-txt"),
    path("sitemap.xml", sitemap_xml_view, name="sitemap-xml"),
    # REST API v1
    path("api/v1/core/", include("apps.core.urls")),
    path("api/v1/auth/", include("apps.users.urls")),
    path("api/v1/academics/", include("apps.academics.urls")),
    path("api/v1/it-training/", include("apps.creative_it.urls")),
    path("api/v1/creative-it/", include("apps.creative_it.urls")),
    path("api/v1/faculty/", include("apps.faculty.urls")),
    path("api/v1/content/", include("apps.content.urls")),
    path("api/v1/admissions/", include("apps.admissions.urls")),
    path("api/v1/contact/", include(contact_router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
