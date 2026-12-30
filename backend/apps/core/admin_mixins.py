from django.utils.html import format_html


class ImagePreviewAdminMixin:
    """Reusable Django Admin helper for rendering clean image thumbnails."""

    preview_field_name = "featured_image"
    fallback_url_field_name = "fallback_image_url"

    def image_preview(self, obj):
        image_field = getattr(obj, self.preview_field_name, None)
        url = ""
        if image_field and getattr(image_field, "name", ""):
            try:
                url = image_field.url
            except ValueError:
                url = ""
        if not url and self.fallback_url_field_name:
            url = getattr(obj, self.fallback_url_field_name, "") or ""
        if url:
            return format_html(
                '<img src="{}" style="height:48px;width:72px;object-fit:cover;border:1px solid #d4d4d4;" />',
                url,
            )
        return "—"

    image_preview.short_description = "Preview"
