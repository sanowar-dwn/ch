from django.db import models
from django.utils.text import slugify
from apps.core.models import PublishableModel, SingletonModel


class HomepageContent(SingletonModel):
    hero_eyebrow = models.CharField(
        max_length=140,
        default="RASULPUR R/A, DHONIA, DHAKA · ACADEMIC EDUCATION & IT TRAINING",
    )
    hero_headline = models.CharField(
        max_length=200,
        default="Where Knowledge Meets Creativity.",
    )
    hero_supporting_copy = models.TextField(
        default="Building academic foundations and developing the skills to shape tomorrow."
    )
    hero_academic_summary = models.CharField(
        max_length=240,
        default="From school-level learning to international qualifications.",
    )
    hero_academic_cta = models.CharField(max_length=80, default="Explore Academics")
    hero_creative_it_summary = models.CharField(
        max_length=240,
        default="Developing practical digital and creative skills for the future.",
    )
    hero_creative_it_cta = models.CharField(max_length=80, default="Explore IT Training")
    hero_image = models.ImageField(upload_to="content/home/", blank=True, null=True)
    hero_fallback_image_url = models.CharField(
        max_length=500,
        blank=True,
        default="/images/editorial-hero-architecture.svg",
    )
    hero_image_caption = models.CharField(
        max_length=200,
        default="CEREBRAL HEIGHTS — DUAL-DISCIPLINE LEARNING ENVIRONMENT, DHAKA",
    )

    # Section 2: Introduction
    intro_headline = models.CharField(
        max_length=180,
        default="Education Beyond Boundaries.",
    )
    intro_lead = models.TextField(
        default=(
            "For approximately seven years in Dhaka, Cerebral Heights has operated on a clear conviction: "
            "intellectual discipline in core academics and fluency in creative technology belong under the same roof."
        )
    )
    intro_body = models.TextField(
        default=(
            "Traditional academic mastery cultivates analytical reasoning, conceptual depth, and disciplined study habits. "
            "Practical digital education translates that analytical foundation into contemporary creative, computational, "
            "and problem-solving capability. Rather than treating classroom excellence and modern digital literacy as "
            "separate worlds, Cerebral Heights brings both practices into one coherent learning culture."
        )
    )
    intro_primary_image = models.ImageField(upload_to="content/home/", blank=True, null=True)
    intro_primary_fallback_url = models.CharField(
        max_length=500,
        blank=True,
        default="/images/editorial-academic-study.svg",
    )
    intro_secondary_image = models.ImageField(upload_to="content/home/", blank=True, null=True)
    intro_secondary_fallback_url = models.CharField(
        max_length=500,
        blank=True,
        default="/images/editorial-creative-studio.svg",
    )

    # Section 3 & 5 & 6 & 11 Headlines
    divisions_headline = models.CharField(
        max_length=180,
        default="Two Distinct Disciplines. One Standard of Rigor.",
    )
    creative_it_headline = models.CharField(
        max_length=180,
        default="Create. Innovate. Build Your Future.",
    )
    creative_it_subcopy = models.TextField(
        default=(
            "Our IT Training division is Cerebral Heights' forward-looking skills initiative—structured around design, "
            "software development, digital media, and emerging technology tracks editable as cohorts are confirmed."
        )
    )
    approach_headline = models.CharField(
        max_length=180,
        default="Thoughtful Instruction Over Rote Memorization.",
    )
    approach_intro = models.TextField(
        default=(
            "Whether preparing for board examinations or exploring digital craft, our approach prioritizes "
            "conceptual clarity, deliberate practice, and individual intellectual maturity."
        )
    )
    admission_cta_headline = models.CharField(
        max_length=180,
        default="Your Next Chapter Starts Here.",
    )
    admission_cta_subcopy = models.TextField(
        default=(
            "Connect with our admissions desk in Rasulpur R/A, Dhonia, Dhaka to enquire about "
            "Academic Education placement or register interest in upcoming IT Training tracks."
        )
    )

    class Meta:
        verbose_name = "Homepage Editorial Content"
        verbose_name_plural = "Homepage Editorial Content"

    def __str__(self):
        return "Homepage Editorial Content"


class ApproachPillar(PublishableModel):
    index_label = models.CharField(max_length=12, default="01")
    title = models.CharField(max_length=140)
    description = models.TextField()
    division_focus = models.CharField(
        max_length=80,
        default="Institutional Principle",
    )

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Educational Approach Pillar"
        verbose_name_plural = "Educational Approach Pillars"

    def __str__(self):
        return f"{self.index_label} — {self.title}"


class AboutPageContent(SingletonModel):
    headline = models.CharField(
        max_length=200,
        default="An Institution Built for Analytical Depth and Creative Fluency.",
    )
    subheadline = models.TextField(
        default=(
            "Based in Rasulpur R/A, Dhonia, Dhaka, Cerebral Heights brings together "
            "approximately seven years of academic teaching heritage with practical IT and digital skills training."
        )
    )
    our_story = models.TextField(
        default=(
            "Cerebral Heights began in Dhaka with a commitment to serious, concept-driven academic teaching—helping "
            "students move beyond mechanical memorization toward genuine understanding across Mathematics, the Sciences, "
            "English, and Bangla.\n\n"
            "Over approximately seven years of sustained work with school and international-curriculum learners, "
            "a second imperative became clear: academic qualifications alone are only half of an educated young person's "
            "preparation. Our IT Training division extends Cerebral Heights' mission into practical "
            "technology, design systems, programming, and digital creation."
        )
    )
    mission = models.TextField(
        default=(
            "To cultivate clear-thinking learners through disciplined academic education from primary classes to "
            "international qualifications, while equipping students and young practitioners with practical, "
            "relevant technology and creative capabilities."
        )
    )
    vision = models.TextField(
        default=(
            "To stand as a trusted multi-disciplinary learning institution in Dhaka where classical academic "
            "precision and contemporary creative technology reinforce one another."
        )
    )
    educational_philosophy = models.TextField(
        default=(
            "We believe lasting competence comes from first principles. In Academic Education, that means understanding "
            "why a mathematical proof or scientific law holds before practicing examination technique. In IT Training, "
            "that means mastering visual hierarchy, computational logic, and problem framing rather than merely memorizing software menus."
        )
    )
    our_approach = models.TextField(
        default=(
            "Instruction at Cerebral Heights combines structured syllabus progression, close attention to foundational "
            "gaps, regular conceptual dialogue, and hands-on studio practice for technology disciplines."
        )
    )
    institutional_history = models.TextField(
        default=(
            "With approximately seven years of educational experience serving families in Dhonia and surrounding "
            "communities in Dhaka, Cerebral Heights continues to evolve thoughtfully—expanding from core national and "
            "international academic guidance into a dual-division institution integrating practical IT Training."
        )
    )
    campus_introduction = models.TextField(
        default=(
            "Located at Rasulpur R/A, Dhonia, Dhaka, Bangladesh, our campus environment is organized for focused "
            "academic study, small-group conceptual discussion, and practical technology instruction."
        )
    )
    featured_image = models.ImageField(upload_to="content/about/", blank=True, null=True)
    fallback_image_url = models.CharField(
        max_length=500,
        blank=True,
        default="/images/editorial-campus-dhaka.svg",
    )

    class Meta:
        verbose_name = "About Page Content"
        verbose_name_plural = "About Page Content"

    def __str__(self):
        return "About Cerebral Heights Content"


class Announcement(PublishableModel):
    title = models.CharField(max_length=180)
    message = models.CharField(max_length=320)
    link_label = models.CharField(max_length=60, blank=True, default="Enquire Now")
    link_url = models.CharField(max_length=200, blank=True, default="/admissions")

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Institutional Announcement"
        verbose_name_plural = "Institutional Announcements"

    def __str__(self):
        return self.title


class Achievement(PublishableModel):
    CATEGORY_CHOICES = [
        ("exam_result", "Examination Milestone"),
        ("success_story", "Student Progression"),
        ("it_project", "IT Training Project"),
        ("certification", "Certification & Competency"),
        ("recognition", "Academic Recognition"),
    ]
    DIVISION_CHOICES = [
        ("academic", "Academic Education"),
        ("creative_it", "IT Training"),
        ("institution", "Institutional"),
    ]

    title = models.CharField(max_length=180)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, db_index=True)
    division = models.CharField(max_length=24, choices=DIVISION_CHOICES, default="academic")
    year_label = models.CharField(max_length=40, blank=True, default="")
    recipient_label = models.CharField(max_length=160, blank=True, default="")
    summary = models.TextField()
    details = models.TextField(blank=True, default="")
    featured_image = models.ImageField(upload_to="content/achievements/", blank=True, null=True)
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    is_verified = models.BooleanField(
        default=False,
        help_text="Mark true only when verified institutional documentation is attached.",
    )
    is_placeholder = models.BooleanField(
        default=True,
        help_text="Marks archive structure entries awaiting verified publication; prevents fabricated claims.",
    )

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Achievement Record"
        verbose_name_plural = "Achievements Archive"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Testimonial(PublishableModel):
    ROLE_CHOICES = [
        ("parent", "Parent / Guardian"),
        ("academic_student", "Academic Student"),
        ("creative_it_student", "IT Training Learner"),
        ("alumni", "Alumni"),
    ]

    author_name = models.CharField(max_length=140)
    role_category = models.CharField(max_length=30, choices=ROLE_CHOICES, db_index=True)
    role_detail = models.CharField(max_length=160, blank=True, default="")
    quote = models.TextField()
    photo = models.ImageField(upload_to="content/testimonials/", blank=True, null=True)
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    is_verified = models.BooleanField(
        default=False,
        help_text="Mark true once written publication consent has been obtained.",
    )
    is_placeholder = models.BooleanField(
        default=True,
        help_text="Keep checked for CMS placeholder slots until real permitted testimonials are entered.",
    )

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Testimonial"
        verbose_name_plural = "Testimonials"

    def __str__(self):
        return f"{self.author_name} ({self.get_role_category_display()})"


class GalleryItem(PublishableModel):
    CATEGORY_CHOICES = [
        ("classrooms", "Classrooms"),
        ("teaching", "Teaching Activities"),
        ("it_training", "IT Training Sessions"),
        ("student_projects", "Student Projects"),
        ("events", "Events"),
        ("workshops", "Workshops"),
        ("campus", "Campus Environment"),
    ]
    MEDIA_TYPE_CHOICES = [
        ("image", "Photography"),
        ("video", "Video Feature"),
    ]
    ASPECT_CHOICES = [
        ("wide", "16:10 Landscape"),
        ("portrait", "4:5 Editorial Portrait"),
        ("square", "1:1 Architectural Study"),
    ]

    title = models.CharField(max_length=160)
    caption = models.TextField(blank=True, default="")
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, db_index=True)
    media_type = models.CharField(max_length=16, choices=MEDIA_TYPE_CHOICES, default="image")
    aspect_ratio = models.CharField(max_length=16, choices=ASPECT_CHOICES, default="wide")
    featured_image = models.ImageField(upload_to="content/gallery/", blank=True, null=True)
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    video_url = models.URLField(
        blank=True,
        default="",
        help_text="Optional YouTube/Vimeo embed URL when Media Type is Video.",
    )
    recorded_label = models.CharField(
        max_length=80,
        blank=True,
        default="Rasulpur R/A Campus, Dhaka",
    )
    is_placeholder = models.BooleanField(
        default=True,
        help_text="Indicates temporary editorial visual replaceable with campus photography via Admin.",
    )

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Campus Gallery Item"
        verbose_name_plural = "Campus Gallery"

    def __str__(self):
        return f"{self.title} ({self.get_category_display()})"


class CampusEvent(PublishableModel):
    EVENT_TYPE_CHOICES = [
        ("event", "Institutional Event"),
        ("workshop", "Skill Workshop"),
        ("seminar", "Academic Seminar"),
        ("showcase", "Project Showcase"),
    ]
    DIVISION_CHOICES = [
        ("academic", "Academic Education"),
        ("creative_it", "IT Training"),
        ("both", "All Divisions"),
    ]

    title = models.CharField(max_length=180)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    event_type = models.CharField(max_length=24, choices=EVENT_TYPE_CHOICES, default="workshop")
    division = models.CharField(max_length=24, choices=DIVISION_CHOICES, default="both")
    date_label = models.CharField(
        max_length=100,
        default="Schedule Announced via Campus Noticeboard",
    )
    venue = models.CharField(
        max_length=160,
        default="Cerebral Heights Campus, Rasulpur R/A, Dhonia, Dhaka",
    )
    summary = models.TextField()
    description = models.TextField(blank=True, default="")
    featured_image = models.ImageField(upload_to="content/events/", blank=True, null=True)
    fallback_image_url = models.CharField(max_length=500, blank=True, default="")
    is_upcoming = models.BooleanField(default=True)
    is_placeholder = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "-created_at"]
        verbose_name = "Campus Event / Workshop"
        verbose_name_plural = "Campus Events & Workshops"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
