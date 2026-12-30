import re
from django.utils.html import strip_tags


def sanitize_plain_text(value: str) -> str:
    """Strip HTML tags and normalize control characters from public form submissions."""
    if not value:
        return ""
    cleaned = strip_tags(str(value))
    cleaned = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", cleaned)
    return cleaned.strip()


def resolve_image_url(request, image_field, fallback_url: str = "") -> str:
    """Return uploaded CMS media URL when available, otherwise fallback asset URL."""
    if image_field and getattr(image_field, "name", ""):
        try:
            url = image_field.url
            if request is not None:
                return request.build_absolute_uri(url)
            return url
        except ValueError:
            pass
    return fallback_url or ""
