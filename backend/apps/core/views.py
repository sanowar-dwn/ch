from django.conf import settings
from django.http import HttpResponse
from django.utils import timezone
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.academics.models import AcademicProgram
from apps.creative_it.models import ITCourse
from .models import SiteConfiguration
from .serializers import SiteConfigurationSerializer


class SiteConfigurationAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        config = SiteConfiguration.load()
        serializer = SiteConfigurationSerializer(config, context={"request": request})
        return Response(serializer.data)


class HealthCheckAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"status": "ok", "service": "cerebral-heights-api"})


def robots_txt_view(request):
    base = settings.FRONTEND_SITE_URL
    lines = [
        "User-agent: *",
        "Allow: /",
        "Disallow: /admin/",
        "Disallow: /api/v1/admissions/",
        f"Sitemap: {base}/sitemap.xml",
    ]
    return HttpResponse("\n".join(lines), content_type="text/plain")


def sitemap_xml_view(request):
    base = settings.FRONTEND_SITE_URL
    today = timezone.now().date().isoformat()
    static_paths = [
        ("/", "1.0", "weekly"),
        ("/about", "0.8", "monthly"),
        ("/academics", "0.9", "weekly"),
        ("/it-training", "0.9", "weekly"),
        ("/faculty", "0.8", "weekly"),
        ("/campus-life", "0.7", "weekly"),
        ("/achievements", "0.7", "weekly"),
        ("/admissions", "0.9", "monthly"),
        ("/contact", "0.8", "monthly"),
    ]

    urls_xml = []
    for path, priority, freq in static_paths:
        urls_xml.append(
            f"  <url><loc>{base}{path}</loc><lastmod>{today}</lastmod>"
            f"<changefreq>{freq}</changefreq><priority>{priority}</priority></url>"
        )

    for program in AcademicProgram.objects.filter(is_active=True):
        lastmod = program.updated_at.date().isoformat()
        urls_xml.append(
            f"  <url><loc>{base}/academics/{program.slug}</loc><lastmod>{lastmod}</lastmod>"
            f"<changefreq>monthly</changefreq><priority>0.8</priority></url>"
        )

    for course in ITCourse.objects.filter(is_active=True):
        lastmod = course.updated_at.date().isoformat()
        urls_xml.append(
            f"  <url><loc>{base}/it-training/{course.slug}</loc><lastmod>{lastmod}</lastmod>"
            f"<changefreq>weekly</changefreq><priority>0.8</priority></url>"
        )

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls_xml)
        + "\n</urlset>"
    )
    return HttpResponse(xml, content_type="application/xml")
