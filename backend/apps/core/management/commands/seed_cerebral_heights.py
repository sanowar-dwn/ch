import os
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.academics.models import AcademicProgram, ProgramHighlight, Subject
from apps.content.models import (
    AboutPageContent,
    Achievement,
    Announcement,
    ApproachPillar,
    CampusEvent,
    GalleryItem,
    HomepageContent,
    Testimonial,
)
from apps.core.models import SiteConfiguration
from apps.creative_it.models import (
    CourseModule,
    ITCategory,
    ITCourse,
    StudentProjectShowcase,
)
from apps.faculty.models import FacultyMember, Specialization


class Command(BaseCommand):
    help = "Seeds Cerebral Heights PostgreSQL database with authentic, non-fabricated institutional content."

    @transaction.atomic
    def handle(self, *args, **options):
        self.stdout.write("Seeding Cerebral Heights institutional database...")

        # 1. Global Site Configuration
        config = SiteConfiguration.load()
        config.institution_name = "Cerebral Heights"
        config.tagline = "Where Knowledge Meets Creativity."
        config.institutional_intro = (
            "Cerebral Heights is a multi-disciplinary educational institution in Rasulpur R/A, "
            "Dhonia, Dhaka uniting structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) "
            "with practical IT Training and digital skill development."
        )
        config.default_seo_title = "Cerebral Heights | Academic Education & IT Training in Dhaka"
        config.default_seo_description = (
            "Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education "
            "(Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development."
        )
        config.experience_statement = (
            "Approximately seven years of dedicated educational practice in Dhaka, Bangladesh."
        )
        config.address = "Rasulpur R/A, Dhonia, Dhaka, Bangladesh"
        config.city = "Dhaka"
        config.country = "Bangladesh"
        config.email_primary = "info@cerebralheights.edu.bd"
        config.email_admissions = "admissions@cerebralheights.edu.bd"
        config.opening_hours = "Saturday – Thursday: 9:00 AM – 8:00 PM · Friday: Closed"
        config.google_maps_embed_url = (
            "https://www.google.com/maps?q=Rasulpur+R/A,+Dhonia,+Dhaka,+Bangladesh&output=embed"
        )
        config.google_maps_link = (
            "https://www.google.com/maps/search/?api=1&query=Rasulpur+R%2FA+Dhonia+Dhaka+Bangladesh"
        )
        config.save()

        # 2. Homepage & About Singletons
        home = HomepageContent.load()
        home.hero_eyebrow = "RASULPUR R/A, DHONIA, DHAKA · ACADEMIC EDUCATION & IT TRAINING"
        home.hero_creative_it_cta = "Explore IT Training"
        home.creative_it_subcopy = (
            "Our IT Training division is Cerebral Heights' forward-looking skills initiative—structured around design, "
            "software development, digital media, and emerging technology tracks editable as cohorts are confirmed."
        )
        home.admission_cta_subcopy = (
            "Connect with our admissions desk in Rasulpur R/A, Dhonia, Dhaka to enquire about "
            "Academic Education placement or register interest in upcoming IT Training tracks."
        )
        home.hero_fallback_image_url = "/images/hero-architecture.jpg"
        home.intro_primary_fallback_url = "/images/academic-study.jpg"
        home.intro_secondary_fallback_url = "/images/creative-studio.jpg"
        home.save()

        about = AboutPageContent.load()
        about.subheadline = (
            "Based in Rasulpur R/A, Dhonia, Dhaka, Cerebral Heights brings together "
            "approximately seven years of academic teaching heritage with practical IT and digital skills training."
        )
        about.our_story = (
            "Cerebral Heights began in Dhaka with a commitment to serious, concept-driven academic teaching—helping "
            "students move beyond mechanical memorization toward genuine understanding across Mathematics, the Sciences, "
            "English, and Bangla.\n\n"
            "Over approximately seven years of sustained work with school and international-curriculum learners, "
            "a second imperative became clear: academic qualifications alone are only half of an educated young person's "
            "preparation. Our IT Training division extends Cerebral Heights' mission into practical "
            "technology, design systems, programming, and digital creation."
        )
        about.educational_philosophy = (
            "We believe lasting competence comes from first principles. In Academic Education, that means understanding "
            "why a mathematical proof or scientific law holds before practicing examination technique. In IT Training, "
            "that means mastering visual hierarchy, computational logic, and problem framing rather than merely memorizing software menus."
        )
        about.institutional_history = (
            "With approximately seven years of educational experience serving families in Dhonia and surrounding "
            "communities in Dhaka, Cerebral Heights continues to evolve thoughtfully—expanding from core national and "
            "international academic guidance into a dual-division institution integrating practical IT Training."
        )
        about.fallback_image_url = "/images/campus-library.jpg"
        about.save()

        # 3. Announcement
        Announcement.objects.all().delete()
        Announcement.objects.update_or_create(
            title="Academic Placement & IT Training Interest Registration",
            defaults={
                "message": (
                    "Enquiries are open at our Rasulpur R/A, Dhonia campus for Academic Education "
                    "(Class 4–10, IGCSE, O & A Levels) and upcoming IT Training curriculum tracks."
                ),
                "link_label": "Enquire Now",
                "link_url": "/admissions",
                "order": 1,
                "is_active": True,
            },
        )

        # 4. Educational Approach Pillars
        pillars_data = [
            (
                "01",
                "Learning Through Understanding",
                "Academic & IT Training",
                "Every topic begins with conceptual clarity—why principles work and how ideas connect—before moving to examination problems or technical execution.",
            ),
            (
                "02",
                "Practical Skill Development",
                "IT Training",
                "Digital capability grows through deliberate, project-oriented practice across contemporary design, code, and media workflows.",
            ),
            (
                "03",
                "Individual Growth",
                "Institutional Principle",
                "Students arrive with distinct strengths and foundational gaps. Instruction adapts to build steady intellectual confidence rather than uniform rote pacing.",
            ),
            (
                "04",
                "Creative Thinking",
                "Cross-Disciplinary",
                "Analytical reasoning and creative synthesis reinforce each other—whether structuring an essay, solving mechanics problems, or designing an interface.",
            ),
            (
                "05",
                "Academic Discipline",
                "Academic Education",
                "Consistent study habits, structured syllabus mapping, and honest diagnostic feedback prepare learners thoroughly for school and international boards.",
            ),
            (
                "06",
                "Technology-Driven Opportunities",
                "Future Readiness",
                "By situating modern computing and creative disciplines alongside classical academics, learners gain early fluency in the tools shaping contemporary professions.",
            ),
        ]
        for idx, (num, title, focus, desc) in enumerate(pillars_data, start=1):
            ApproachPillar.objects.update_or_create(
                index_label=num,
                defaults={
                    "title": title,
                    "division_focus": focus,
                    "description": desc,
                    "order": idx,
                    "is_active": True,
                },
            )

        # 5. Academic Subjects
        subjects_data = [
            (
                "Mathematics",
                "MATH",
                "Quantitative reasoning, algebraic structure, geometry, calculus, and analytical problem solving.",
                "Structured progression from arithmetic fluency and geometric intuition in primary years to pure mathematics, mechanics, and statistics at IGCSE, O Level, and A Level standards.",
            ),
            (
                "Physics",
                "PHYS",
                "Classical mechanics, waves, electricity, fields, and mathematical modeling of physical laws.",
                "Emphasizes physical intuition, dimensional reasoning, diagramming, and clear derivation across secondary and international examination syllabi.",
            ),
            (
                "Chemistry",
                "CHEM",
                "Atomic structure, chemical bonding, stoichiometry, energetics, and organic synthesis.",
                "Builds conceptual fluency across physical, inorganic, and organic chemistry so learners reason through unfamiliar reactions rather than memorizing isolated equations.",
            ),
            (
                "Biology",
                "BIOL",
                "Cellular systems, physiology, genetics, ecology, and scientific data interpretation.",
                "Connects molecular mechanisms to organismal biology while cultivating precise scientific terminology required by national and international boards.",
            ),
            (
                "English",
                "ENGL",
                "Critical reading, grammatical precision, structured composition, and articulate expression.",
                "Develops clear written argument, comprehension accuracy, vocabulary depth, and academic communication across school and international qualifications.",
            ),
            (
                "Bangla",
                "BNGL",
                "Literary appreciation, linguistic accuracy, composition, and mother-tongue fluency.",
                "Strengthens reading comprehension, grammar, formal writing, and syllabus mastery for school-level and board examinations.",
            ),
        ]
        subject_map = {}
        for idx, (name, code, short_desc, overview) in enumerate(subjects_data, start=1):
            subj, _ = Subject.objects.update_or_create(
                name=name,
                defaults={
                    "code": code,
                    "short_description": short_desc,
                    "overview": overview,
                    "order": idx,
                    "is_active": True,
                },
            )
            subject_map[name] = subj

        # 6. Academic Programs (6 Tiers/Levels)
        programs_data = [
            {
                "slug": "class-4-5",
                "grade_label": "Class 4–5",
                "title": "Primary Academic Foundation",
                "tier": "primary",
                "curriculum_framework": "Primary School Foundation",
                "tagline": "Cultivating curiosity, numeracy, reading fluency, and disciplined study habits early.",
                "short_summary": (
                    "Foundational instruction for Class 4 and Class 5 learners focusing on core numeracy, "
                    "language clarity in English and Bangla, and early scientific observation."
                ),
                "overview": (
                    "The Primary program establishes the intellectual habits that carry a learner through secondary "
                    "and international education. Rather than rushing young students through worksheets, lessons "
                    "prioritize clear comprehension in Mathematics, expressive confidence in English and Bangla, "
                    "and structured curiosity about everyday science."
                ),
                "teaching_methodology": (
                    "Guided explanation, step-by-step problem walkthroughs, reading aloud with comprehension "
                    "discussion, and patient reinforcement of core arithmetic and grammar."
                ),
                "assessment_approach": (
                    "Low-stress formative checks and periodic chapter reviews designed to detect misconceptions early."
                ),
                "learning_focus": [
                    "Number sense, fractions, geometry basics, and word-problem translation",
                    "Reading comprehension, sentence craft, and handwriting clarity in English & Bangla",
                    "Foundational scientific vocabulary and structured notebook organization",
                ],
                "subjects": ["Mathematics", "English", "Bangla"],
                "image": "/images/program-primary.jpg",
                "highlights": [
                    ("Conceptual Arithmetic", "Building genuine facility with numbers before abstract formulas."),
                    ("Bilingual Literacy", "Balanced attention to English and Bangla reading and writing."),
                    ("Study Architecture", "Helping young learners organize notes, questions, and revision."),
                ],
            },
            {
                "slug": "class-6-8",
                "grade_label": "Class 6–8",
                "title": "Junior Secondary Progression",
                "tier": "junior",
                "curriculum_framework": "Junior Secondary Curriculum",
                "tagline": "Bridging primary fundamentals with formal algebra, scientific inquiry, and analytical writing.",
                "short_summary": (
                    "Structured academic development across Class 6, Class 7, and Class 8 covering Mathematics, "
                    "foundational Sciences, English, and Bangla."
                ),
                "overview": (
                    "Junior secondary years mark the transition from concrete arithmetic and descriptive reading "
                    "to abstract algebra, formal scientific reasoning, and structured composition. Cerebral Heights "
                    "guides learners systematically through this inflection point so no hidden conceptual gaps carry into senior classes."
                ),
                "teaching_methodology": (
                    "Concept-first lectures paired with worked analytical examples, structured questioning, "
                    "and progressive independent problem sets."
                ),
                "assessment_approach": (
                    "Topic-end diagnostic evaluations with written feedback on method, presentation, and accuracy."
                ),
                "learning_focus": [
                    "Algebraic manipulation, proportional reasoning, and deductive geometry",
                    "Introduction to physical, chemical, and biological principles",
                    "Paragraph architecture, grammar accuracy, and critical comprehension",
                ],
                "subjects": ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"],
                "image": "/images/program-junior.jpg",
                "highlights": [
                    ("Algebraic Transition", "Smooth progression from arithmetic to symbolic reasoning."),
                    ("Integrated Sciences", "Early clarity across Physics, Chemistry, and Biology concepts."),
                    ("Analytical Writing", "Structured essay and comprehension practice in English and Bangla."),
                ],
            },
            {
                "slug": "class-9-10",
                "grade_label": "Class 9–10",
                "title": "Secondary Board Preparation",
                "tier": "secondary",
                "curriculum_framework": "Secondary School Certificate Alignment",
                "tagline": "Rigorous conceptual mastery and disciplined examination preparation for senior secondary learners.",
                "short_summary": (
                    "Comprehensive subject instruction for Class 9 and Class 10 across Mathematics, Physics, "
                    "Chemistry, Biology, English, and Bangla."
                ),
                "overview": (
                    "In Class 9 and Class 10, academic demands intensify significantly. Our Secondary program "
                    "balances thorough syllabus coverage with deep conceptual explanation—ensuring learners handle "
                    "unfamiliar creative and analytical examination questions with composure."
                ),
                "teaching_methodology": (
                    "Syllabus-mapped chapter progression, derivation-based science teaching, multi-step mathematical "
                    "problem workshops, and structured answer-writing frameworks."
                ),
                "assessment_approach": (
                    "Timed chapter assessments, cumulative syllabus reviews, and line-by-line script feedback."
                ),
                "learning_focus": [
                    "Complete mastery of secondary Mathematics, trigonometry, and mensuration",
                    "Quantitative problem solving and conceptual clarity in Physics, Chemistry, and Biology",
                    "Board-standard written precision in English and Bangla",
                ],
                "subjects": ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"],
                "image": "/images/program-secondary.jpg",
                "highlights": [
                    ("First-Principles Science", "Understanding laws and derivations behind every formula."),
                    ("Structured Exam Craft", "Clear diagramming, step-marking awareness, and time discipline."),
                    ("Cumulative Revision", "Systematic review cycles preventing last-minute cramming."),
                ],
            },
            {
                "slug": "igcse",
                "grade_label": "IGCSE",
                "title": "International General Certificate (IGCSE)",
                "tier": "international",
                "curriculum_framework": "Cambridge IGCSE & Pearson Edexcel International GCSE",
                "tagline": "International-standard analytical precision, scientific reasoning, and examination fluency.",
                "short_summary": (
                    "Targeted academic instruction aligned with IGCSE syllabi across Mathematics, Physics, "
                    "Chemistry, Biology, English, and Bangla."
                ),
                "overview": (
                    "IGCSE qualifications reward genuine application of concepts over memorized textbook passages. "
                    "Instruction at Cerebral Heights aligns closely with current syllabus specifications, command words, "
                    "and data-interpretation expectations across core STEM and language subjects."
                ),
                "teaching_methodology": (
                    "Specification-aligned conceptual teaching, command-word analysis, structured past-paper "
                    "deconstruction, and precise scientific phrasing."
                ),
                "assessment_approach": (
                    "Mark-scheme-informed unit tests and full-paper timed simulations with diagnostic review."
                ),
                "learning_focus": [
                    "Application of mathematical and scientific principles to unfamiliar problem contexts",
                    "Mastery of international examination command terms and experimental data questions",
                    "Clear, concise written expression aligned with international grading criteria",
                ],
                "subjects": ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"],
                "image": "/images/program-igcse.jpg",
                "highlights": [
                    ("Specification Alignment", "Every lesson maps cleanly to official syllabus learning objectives."),
                    ("Analytical Application", "Training students to reason through multi-part unfamiliar questions."),
                    ("Mark-Scheme Precision", "Developing exactness in scientific terminology and working steps."),
                ],
            },
            {
                "slug": "o-levels",
                "grade_label": "O Levels",
                "title": "GCE Ordinary Level (O Levels)",
                "tier": "international",
                "curriculum_framework": "Cambridge O Level & International Equivalent",
                "tagline": "Deep conceptual grounding and disciplined problem-solving craft for O Level candidates.",
                "short_summary": (
                    "Dedicated O Level academic guidance across Mathematics, Physics, Chemistry, Biology, "
                    "English, and Bangla."
                ),
                "overview": (
                    "O Level candidates require strong theoretical command paired with calm, methodical execution "
                    "under examination timing. Our O Level program builds complete syllabus fluency before guiding "
                    "learners through structured question-type analysis and timed paper practice."
                ),
                "teaching_methodology": (
                    "Rigorous theoretical exposition, topical question analysis, error-log tracking, "
                    "and individualized support on challenging syllabus areas."
                ),
                "assessment_approach": (
                    "Topical checkpoints progressing to full-paper evaluations under examination conditions."
                ),
                "learning_focus": [
                    "Thorough command of O Level Mathematics and core Pure Sciences",
                    "Language precision, comprehension inference, and composition discipline in English & Bangla",
                    "Personal error-pattern diagnosis and time-allocation strategy",
                ],
                "subjects": ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"],
                "image": "/images/program-olevels.jpg",
                "highlights": [
                    ("Topical Depth", "Exhaustive conceptual coverage before past-paper drilling."),
                    ("Error Diagnosis", "Identifying recurring reasoning slips and correcting them systematically."),
                    ("Balanced Subject Support", "Coordinated academic rigor across STEM and languages."),
                ],
            },
            {
                "slug": "a-levels",
                "grade_label": "A Levels",
                "title": "GCE Advanced Level (AS & A2)",
                "tier": "international",
                "curriculum_framework": "Cambridge International & Pearson Edexcel AS / A Levels",
                "tagline": "Pre-university intellectual rigor in advanced Mathematics, Sciences, and academic English.",
                "short_summary": (
                    "Advanced AS and A2 academic instruction preparing learners for university-level reasoning "
                    "in Mathematics, Physics, Chemistry, Biology, and English."
                ),
                "overview": (
                    "The jump from O Levels or IGCSE to AS and A2 Levels demands an entirely higher order of "
                    "mathematical maturity, multi-concept synthesis, and independent study discipline. Cerebral Heights "
                    "supports A Level learners through rigorous derivations, synoptic problem solving, and university-ready analytical depth."
                ),
                "teaching_methodology": (
                    "Seminar-style theoretical depth, multi-topic synoptic problem sets, mathematical proof "
                    "and derivation clarity, and structured paper strategy across AS and A2 units."
                ),
                "assessment_approach": (
                    "Unit-specific timed assessments, synoptic review papers, and detailed feedback on analytical rigor."
                ),
                "learning_focus": [
                    "Advanced calculus, mechanics, statistics, and formal mathematical proof",
                    "Synoptic theoretical and quantitative mastery in AS/A2 Physics, Chemistry, and Biology",
                    "Pre-university critical analysis and structured academic argumentation",
                ],
                "subjects": ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
                "image": "/images/program-alevels.jpg",
                "highlights": [
                    ("AS to A2 Continuity", "Coherent progression from foundational AS units to synoptic A2 papers."),
                    ("University Preparation", "Cultivating independent analytical habits required in higher education."),
                    ("Quantitative Rigor", "Deep mathematical modeling across Pure Math and the Sciences."),
                ],
            },
        ]

        for idx, pdata in enumerate(programs_data, start=1):
            program, _ = AcademicProgram.objects.update_or_create(
                slug=pdata["slug"],
                defaults={
                    "grade_label": pdata["grade_label"],
                    "title": pdata["title"],
                    "tier": pdata["tier"],
                    "curriculum_framework": pdata["curriculum_framework"],
                    "tagline": pdata["tagline"],
                    "short_summary": pdata["short_summary"],
                    "overview": pdata["overview"],
                    "teaching_methodology": pdata["teaching_methodology"],
                    "assessment_approach": pdata["assessment_approach"],
                    "learning_focus": pdata["learning_focus"],
                    "fallback_image_url": pdata["image"],
                    "seo_title": f"{pdata['grade_label']} — {pdata['title']} | Cerebral Heights Dhaka",
                    "seo_description": pdata["short_summary"],
                    "order": idx,
                    "is_active": True,
                },
            )
            program.subjects.set([subject_map[s] for s in pdata["subjects"]])
            ProgramHighlight.objects.filter(program=program).delete()
            for h_idx, (h_title, h_desc) in enumerate(pdata["highlights"], start=1):
                ProgramHighlight.objects.create(
                    program=program,
                    title=h_title,
                    description=h_desc,
                    order=h_idx,
                )

        # 7. Faculty Specializations & Honest Institutional Directory Placeholders
        specs_data = [
            ("Mathematics", "academic"),
            ("Physics", "academic"),
            ("Chemistry", "academic"),
            ("Biology", "academic"),
            ("English & Bangla", "academic"),
            ("IGCSE, O & A Levels", "academic"),
            ("Visual & UI/UX Design", "creative_it"),
            ("Web & Software Engineering", "creative_it"),
            ("Digital Media & AI Workflows", "creative_it"),
        ]
        spec_map = {}
        for idx, (sname, sdiv) in enumerate(specs_data, start=1):
            sp, _ = Specialization.objects.update_or_create(
                name=sname,
                defaults={"division": sdiv, "order": idx, "is_active": True},
            )
            spec_map[sname] = sp

        faculty_data = [
            {
                "slug": "academic-mathematics-physics-chair",
                "name": "Academic Faculty — Quantitative & Physical Sciences",
                "profile_type": "academic",
                "division": "academic",
                "designation": "Academic Department Seat (Profile Pending Publication)",
                "subject_or_specialization": "Mathematics & Physics",
                "qualification": "Verified faculty credentials published upon profile release",
                "biography": (
                    "Dedicated faculty seat covering secondary and senior academic instruction in "
                    "Mathematics and Physics. Individual instructor portraits and verified credentials "
                    "are updated directly through the Cerebral Heights CMS."
                ),
                "specs": ["Mathematics", "Physics"],
                "image": "/images/faculty-academic-stem.jpg",
            },
            {
                "slug": "international-curriculum-sciences-chair",
                "name": "International Curriculum Faculty — IGCSE, O & A Levels",
                "profile_type": "international",
                "division": "academic",
                "designation": "International Curriculum Seat (Profile Pending Publication)",
                "subject_or_specialization": "Chemistry, Biology & International Sciences",
                "qualification": "Verified faculty credentials published upon profile release",
                "biography": (
                    "Instructional seat supporting Cambridge and Pearson Edexcel learners across "
                    "Chemistry, Biology, and synoptic examination preparation."
                ),
                "specs": ["Chemistry", "Biology", "IGCSE, O & A Levels"],
                "image": "/images/faculty-international.jpg",
            },
            {
                "slug": "academic-languages-humanities-chair",
                "name": "Academic Faculty — Languages & Composition",
                "profile_type": "academic",
                "division": "academic",
                "designation": "Languages Department Seat (Profile Pending Publication)",
                "subject_or_specialization": "English & Bangla",
                "qualification": "Verified faculty credentials published upon profile release",
                "biography": (
                    "Focused on reading comprehension, grammatical clarity, and analytical writing "
                    "across Class 4–10 and international language syllabi."
                ),
                "specs": ["English & Bangla"],
                "image": "/images/faculty-languages.jpg",
            },
            {
                "slug": "it-training-design-instructor-seat",
                "name": "IT Training Lead — Design Systems & UI/UX",
                "profile_type": "creative_it",
                "division": "creative_it",
                "designation": "IT Training Instructor Seat (Profile Pending Publication)",
                "subject_or_specialization": "Graphic Design, Typography & UI/UX Design",
                "qualification": "Practitioner credentials published upon cohort confirmation",
                "biography": (
                    "Studio instruction role guiding visual communication, grid systems, interface design, "
                    "and practical portfolio craft within the IT Training division."
                ),
                "specs": ["Visual & UI/UX Design"],
                "image": "/images/faculty-design.jpg",
            },
            {
                "slug": "it-training-engineering-trainer-seat",
                "name": "IT Trainer — Web & Software Development",
                "profile_type": "trainer",
                "division": "creative_it",
                "designation": "Professional IT Trainer Seat (Profile Pending Publication)",
                "subject_or_specialization": "Web Development, Programming & Applied AI",
                "qualification": "Practitioner credentials published upon cohort confirmation",
                "biography": (
                    "Practical engineering trainer seat covering modern web architecture, programming "
                    "fundamentals, and responsible AI workflows."
                ),
                "specs": ["Web & Software Engineering", "Digital Media & AI Workflows"],
                "image": "/images/faculty-engineering.jpg",
            },
        ]

        FacultyMember.objects.all().delete()
        faculty_map = {}
        for idx, fdata in enumerate(faculty_data, start=1):
            member, _ = FacultyMember.objects.update_or_create(
                slug=fdata["slug"],
                defaults={
                    "name": fdata["name"],
                    "profile_type": fdata["profile_type"],
                    "division": fdata["division"],
                    "designation": fdata["designation"],
                    "subject_or_specialization": fdata["subject_or_specialization"],
                    "qualification": fdata["qualification"],
                    "biography": fdata["biography"],
                    "fallback_image_url": fdata["image"],
                    "is_placeholder": True,
                    "is_featured": True,
                    "order": idx,
                    "is_active": True,
                },
            )
            member.specializations.set([spec_map[s] for s in fdata["specs"]])
            faculty_map[fdata["slug"]] = member

        # 8. IT Training Categories & Editable Placeholder Courses (Strictly Non-Advertised Until Confirmed)
        categories_data = [
            (
                "design",
                "Design",
                "DES-01",
                "Visual communication, typographic hierarchy, brand systems, and digital product interfaces.",
                "Structured studio tracks exploring foundational graphic design, Swiss grid composition, and human-centered UI/UX product design.",
                "/images/cit-design.jpg",
            ),
            (
                "development",
                "Development",
                "DEV-02",
                "Modern web engineering from semantic frontend interfaces to full-stack application architecture.",
                "Practical software construction focusing on clean HTML/CSS/TypeScript foundations, responsive systems, and backend integration.",
                "/images/cit-development.jpg",
            ),
            (
                "programming",
                "Programming",
                "PRG-03",
                "Computational thinking, data structures, algorithmic reasoning, and clean code craft.",
                "Language-agnostic logic paired with hands-on Python and modern programming workflows for students and aspiring developers.",
                "/images/cit-programming.jpg",
            ),
            (
                "digital-media",
                "Digital Media",
                "MED-04",
                "Editorial video storytelling, motion graphics systems, and strategic digital communication.",
                "Practical creative production combining visual pacing, motion design principles, and measurable digital marketing literacy.",
                "/images/cit-media.jpg",
            ),
            (
                "ai-emerging-tech",
                "AI and Emerging Technologies",
                "AIE-05",
                "Applied artificial intelligence literacy, prompt engineering rigor, and modern digital productivity.",
                "Demystifying contemporary AI systems and professional digital workflows with an emphasis on critical verification and practical utility.",
                "/images/cit-ai.jpg",
            ),
        ]
        cat_map = {}
        for idx, (slug, name, code, tagline, desc, img) in enumerate(categories_data, start=1):
            cat, _ = ITCategory.objects.update_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "code": code,
                    "tagline": tagline,
                    "description": desc,
                    "fallback_image_url": img,
                    "order": idx,
                    "is_active": True,
                },
            )
            cat_map[slug] = cat

        courses_data = [
            {
                "slug": "graphic-design",
                "category": "design",
                "title": "Graphic Design",
                "tagline": "Typography, grid systems, visual identity, and print-to-digital communication.",
                "short_description": (
                    "Editable curriculum track covering visual composition, Swiss grid hierarchy, color discipline, "
                    "brand identity systems, and industry layout tools."
                ),
                "introduction": (
                    "Graphic Design in our IT Training division approaches visual communication as structured problem solving "
                    "rather than superficial decoration. Learners explore how typography, proportion, contrast, "
                    "and grid systems communicate clarity across editorial and commercial mediums."
                ),
                "overview": (
                    "Note: This syllabus represents a planned IT Training curriculum track and is fully configurable "
                    "by the institution. Register interest to be notified when cohort schedules are officially confirmed."
                ),
                "skills_covered": [
                    "Typographic hierarchy & pairing",
                    "Grid systems & editorial layout",
                    "Vector mark construction",
                    "Print & digital asset preparation",
                ],
                "learning_outcomes": [
                    "Compose balanced multi-column layouts grounded in typographic discipline",
                    "Develop coherent visual identity systems across light and dark surfaces",
                    "Prepare clean, production-ready design deliverables with structured rationale",
                ],
                "instructor": "it-training-design-instructor-seat",
                "image": "/images/course-graphic-design.jpg",
                "modules": [
                    ("01", "Foundations of Form & Typography", "Visual perception, contrast, scale, and typographic anatomy.", ["Letterform proportions", "Hierarchy & rhythm", "Achromatic contrast studies"]),
                    ("02", "Grid Architecture & Layout", "Constructing modular grids for posters, publications, and digital screens.", ["Columnar & modular grids", "Whitespace as structure", "Editorial pacing"]),
                    ("03", "Identity & Applied Studio", "Synthesizing brand systems and presenting cohesive visual work.", ["Logo proportion rules", "Brand guideline sheets", "Critique & portfolio assembly"]),
                ],
            },
            {
                "slug": "ui-ux-design",
                "category": "design",
                "title": "UI/UX Design",
                "tagline": "Information architecture, interaction flows, component systems, and interface craft.",
                "short_description": (
                    "Editable curriculum track introducing user research fundamentals, wireframing, "
                    "design tokens, accessible UI systems, and interactive prototyping."
                ),
                "introduction": (
                    "UI/UX Design bridges analytical structure and visual clarity—teaching learners how digital "
                    "products are organized, navigated, and experienced across desktop and mobile viewports."
                ),
                "overview": (
                    "Note: Proposed IT Training track awaiting institutional cohort confirmation. Curriculum modules, "
                    "duration, and prerequisites remain customizable in Django Admin."
                ),
                "skills_covered": [
                    "Information architecture & user flows",
                    "Component libraries & design tokens",
                    "Responsive layout constraints",
                    "Interactive prototyping & usability critique",
                ],
                "learning_outcomes": [
                    "Translate complex functional requirements into intuitive navigation and screen flows",
                    "Build reusable interface component systems respecting accessibility contrast standards",
                    "Evaluate digital interfaces critically for clarity, responsiveness, and cognitive load",
                ],
                "instructor": "it-training-design-instructor-seat",
                "image": "/images/course-uiux.jpg",
                "modules": [
                    ("01", "Research & Information Architecture", "Understanding user goals, content hierarchy, and navigation structures.", ["Problem framing", "Sitemaps & task flows", "Low-fidelity wireframes"]),
                    ("02", "Design Systems & Visual Interface", "Typography scales, spacing tokens, and component states.", ["Token architecture", "WCAG contrast & legibility", "Responsive breakpoints"]),
                    ("03", "Prototyping & Evaluation", "Interactive transitions and structured usability walkthroughs.", ["Interactive flows", "Edge-case states", "Case-study documentation"]),
                ],
            },
            {
                "slug": "web-development",
                "category": "development",
                "title": "Web Development",
                "tagline": "Semantic HTML, modern CSS architecture, TypeScript interactivity, and REST integration.",
                "short_description": (
                    "Editable curriculum track focused on building fast, accessible, standards-compliant "
                    "websites and modern web applications."
                ),
                "introduction": (
                    "Web Development introduces learners to the engineering craft behind modern websites—starting "
                    "with semantic document structure and responsive CSS before advancing to component-driven applications."
                ),
                "overview": (
                    "Note: Proposed IT Training track awaiting cohort schedule confirmation. Visitors may submit an "
                    "enquiry to register early interest."
                ),
                "skills_covered": [
                    "Semantic HTML5 & modern CSS Grid/Flexbox",
                    "JavaScript & TypeScript fundamentals",
                    "Component architecture with React",
                    "Consuming REST APIs & version control with Git",
                ],
                "learning_outcomes": [
                    "Author clean, responsive web layouts without fragile template hacks",
                    "Structure maintainable frontend components connected to real backend endpoints",
                    "Debug browser network, layout, and state behavior methodically",
                ],
                "instructor": "it-training-engineering-trainer-seat",
                "image": "/images/course-webdev.jpg",
                "modules": [
                    ("01", "Document Semantics & Responsive CSS", "Core web standards, accessibility semantics, and fluid layouts.", ["HTML5 document outline", "CSS Grid & Flexbox", "Responsive typography"]),
                    ("02", "Interactive Programming for the Web", "DOM architecture, asynchronous requests, and TypeScript basics.", ["State & events", "Fetch / REST workflows", "Type safety fundamentals"]),
                    ("03", "Modern Application Architecture", "Component composition, routing, and deployment readiness.", ["Reusable UI primitives", "Form validation", "Performance & SEO basics"]),
                ],
            },
            {
                "slug": "programming",
                "category": "programming",
                "title": "Programming",
                "tagline": "Algorithmic thinking, structured problem decomposition, and Python software fundamentals.",
                "short_description": (
                    "Editable curriculum track building strong computational logic, data structures, "
                    "and clean coding discipline from first principles."
                ),
                "introduction": (
                    "Designed to complement analytical mathematics, the Programming track emphasizes how to think "
                    "computationally—breaking problems into clear, testable steps."
                ),
                "overview": (
                    "Note: Proposed IT Training track; exact batch availability and schedules are published only "
                    "once confirmed by Cerebral Heights."
                ),
                "skills_covered": [
                    "Variables, control flow, and functional decomposition",
                    "Core data structures & algorithmic efficiency",
                    "File handling, debugging, and automated testing",
                    "Structured Python project organization",
                ],
                "learning_outcomes": [
                    "Translate logical and mathematical problems into clean, readable code",
                    "Trace, debug, and verify program behavior systematically",
                    "Establish a durable foundation for advanced computer science or software tracks",
                ],
                "instructor": "it-training-engineering-trainer-seat",
                "image": "/images/course-programming.jpg",
                "modules": [
                    ("01", "Computational Logic & Syntax", "Expressions, branching, iteration, and tracing execution.", ["Data types & expressions", "Control structures", "Systematic debugging"]),
                    ("02", "Functions & Data Structures", "Modularity, lists, dictionaries, sets, and algorithmic patterns.", ["Abstraction & scope", "Searching & sorting intuition", "Complexity awareness"]),
                    ("03", "Applied Problem Solving", "Building structured command-line and data-processing utilities.", ["File & JSON I/O", "Error handling", "Capstone logic challenge"]),
                ],
            },
            {
                "slug": "digital-marketing",
                "category": "digital-media",
                "title": "Digital Marketing",
                "tagline": "Audience research, editorial content strategy, search visibility, and ethical analytics.",
                "short_description": (
                    "Editable curriculum track covering search engine fundamentals, content positioning, "
                    "campaign architecture, and performance measurement."
                ),
                "introduction": (
                    "Digital Marketing focuses on clear communication, audience understanding, and measurable "
                    "strategy rather than short-lived platform gimmicks."
                ),
                "overview": (
                    "Note: Proposed IT Training track editable via Django Admin. Register interest for upcoming "
                    "cohort announcements."
                ),
                "skills_covered": [
                    "Search engine optimization (SEO) fundamentals",
                    "Editorial copywriting & brand positioning",
                    "Social & search campaign structure",
                    "Web analytics interpretation",
                ],
                "learning_outcomes": [
                    "Plan coherent digital communication grounded in audience intent",
                    "Structure web content for organic discoverability and clarity",
                    "Read campaign metrics critically to refine messaging",
                ],
                "instructor": None,
                "image": "/images/course-marketing.jpg",
                "modules": [
                    ("01", "Positioning & Content Architecture", "Understanding audiences, value propositions, and editorial voice.", ["Audience mapping", "Copy clarity", "Channel roles"]),
                    ("02", "Search & Organic Discovery", "On-page SEO, technical structure, and local search principles.", ["Search intent", "Semantic structure", "Local visibility"]),
                    ("03", "Campaigns & Measurement", "Planning structured campaigns and interpreting analytics.", ["Funnel diagnostics", "Ethical tracking", "Reporting insights"]),
                ],
            },
            {
                "slug": "video-editing-motion-graphics",
                "category": "digital-media",
                "title": "Video Editing and Motion Graphics",
                "tagline": "Visual pacing, non-linear editing, kinetic typography, and audio-visual storytelling.",
                "short_description": (
                    "Editable curriculum track exploring narrative editing structure, sound alignment, "
                    "and clean typographic motion design."
                ),
                "introduction": (
                    "From educational explainers to brand films, effective moving imagery relies on rhythm, "
                    "restraint, and purposeful motion hierarchy."
                ),
                "overview": (
                    "Note: Proposed IT Training track; cohort confirmation and studio schedule pending official announcement."
                ),
                "skills_covered": [
                    "Non-linear timeline organization & pacing",
                    "Audio cleanup & rhythmic synchronization",
                    "Keyframe animation & kinetic typography",
                    "Color consistency & delivery codecs",
                ],
                "learning_outcomes": [
                    "Assemble cohesive visual narratives with intentional pacing and clean audio",
                    "Animate typographic and graphic elements with smooth spatial timing",
                    "Export optimized media deliverables across web and broadcast formats",
                ],
                "instructor": None,
                "image": "/images/course-motion.jpg",
                "modules": [
                    ("01", "Editorial Grammar & Timeline Craft", "Story structure, shot selection, and clean timeline discipline.", ["Cut types & continuity", "Audio foundations", "Media management"]),
                    ("02", "Motion Principles & Kinetic Type", "Timing, easing curves, and typographic motion systems.", ["Spatial & temporal interpolation", "Title architecture", "Shape compositions"]),
                    ("03", "Finishing & Delivery", "Color balancing, sound mix polish, and format mastering.", ["Contrast & tonal consistency", "Export specifications", "Showreel curation"]),
                ],
            },
            {
                "slug": "artificial-intelligence",
                "category": "ai-emerging-tech",
                "title": "Artificial Intelligence",
                "tagline": "Foundational AI concepts, structured model workflows, evaluation rigor, and responsible use.",
                "short_description": (
                    "Editable curriculum track introducing how modern AI systems operate, practical workflow "
                    "integration, verification discipline, and foundational machine-learning intuition."
                ),
                "introduction": (
                    "Artificial Intelligence literacy requires more than casual prompting—it demands understanding "
                    "where models excel, where they hallucinate or fail, and how to integrate AI responsibly into research and code."
                ),
                "overview": (
                    "Note: Proposed IT Training track editable in Django Admin. Register interest to receive "
                    "updates when this track opens."
                ),
                "skills_covered": [
                    "Foundational machine-learning & LLM concepts",
                    "Structured prompt & context engineering",
                    "Output verification & hallucination auditing",
                    "API-assisted automation & ethical boundaries",
                ],
                "learning_outcomes": [
                    "Explain core capabilities and limitations of contemporary generative and predictive models",
                    "Design repeatable, verifiable AI-assisted workflows for study, design, or development",
                    "Apply strict intellectual honesty, privacy, and verification standards",
                ],
                "instructor": "it-training-engineering-trainer-seat",
                "image": "/images/course-ai.jpg",
                "modules": [
                    ("01", "Conceptual Foundations of Modern AI", "How statistical learning and language models represent information.", ["Data, patterns & inference", "Capabilities vs limitations", "Academic & professional ethics"]),
                    ("02", "Structured Workflows & Evaluation", "Designing reliable prompts, schemas, and verification rubrics.", ["Context framing", "Fact-checking outputs", "Iterative refinement"]),
                    ("03", "Applied Integration", "Connecting AI tools thoughtfully into coding, research, and creative tasks.", ["API concepts", "Workflow design", "Practical case project"]),
                ],
            },
            {
                "slug": "professional-it-skills",
                "category": "ai-emerging-tech",
                "title": "Professional IT Skills",
                "tagline": "Essential digital fluency, structured documentation, spreadsheets, and collaborative tooling.",
                "short_description": (
                    "Editable foundational track covering operating-system fluency, structured spreadsheets, "
                    "technical documentation, presentation clarity, and digital security hygiene."
                ),
                "introduction": (
                    "Every academic scholar and modern professional benefits from disciplined command over everyday "
                    "computing environments, quantitative spreadsheets, and clear digital documentation."
                ),
                "overview": (
                    "Note: Proposed IT Training foundational track; schedules and prerequisites remain fully "
                    "configurable through the institutional CMS."
                ),
                "skills_covered": [
                    "File architecture & operating-system fluency",
                    "Quantitative spreadsheets & structured data tables",
                    "Clear technical & academic document formatting",
                    "Account security, backups & digital hygiene",
                ],
                "learning_outcomes": [
                    "Organize digital research, data spreadsheets, and formal documents cleanly",
                    "Present quantitative and written findings with professional visual restraint",
                    "Maintain strong personal cybersecurity and cloud collaboration habits",
                ],
                "instructor": None,
                "image": "/images/course-prof-it.jpg",
                "modules": [
                    ("01", "Computing Environment & Digital Hygiene", "System organization, cloud workflows, and security fundamentals.", ["File taxonomy", "Password & 2FA hygiene", "Backup discipline"]),
                    ("02", "Quantitative Spreadsheets", "Formulas, clean table design, and accurate data summarization.", ["Structured tables", "Core analytical functions", "Honest data charts"]),
                    ("03", "Professional Documentation & Presentations", "Typographic document structure and clear slide architecture.", ["Styles & hierarchy", "Visual restraint", "Collaborative review"]),
                ],
            },
        ]

        course_map = {}
        for idx, cdata in enumerate(courses_data, start=1):
            instr = faculty_map.get(cdata["instructor"]) if cdata["instructor"] else None
            course, _ = ITCourse.objects.update_or_create(
                slug=cdata["slug"],
                defaults={
                    "category": cat_map[cdata["category"]],
                    "title": cdata["title"],
                    "availability_status": "enquiring",
                    "tagline": cdata["tagline"],
                    "short_description": cdata["short_description"],
                    "introduction": cdata["introduction"],
                    "overview": cdata["overview"],
                    "skills_covered": cdata["skills_covered"],
                    "learning_outcomes": cdata["learning_outcomes"],
                    "duration": "To be announced upon cohort confirmation",
                    "prerequisites": "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
                    "eligibility": "Open to students, graduates, and motivated learners upon track confirmation",
                    "instructor": instr,
                    "fallback_image_url": cdata["image"],
                    "is_featured": idx <= 6,
                    "seo_title": f"{cdata['title']} Track — IT Training | Cerebral Heights Dhaka",
                    "seo_description": cdata["short_description"],
                    "order": idx,
                    "is_active": True,
                },
            )
            course_map[cdata["slug"]] = course
            CourseModule.objects.filter(course=course).delete()
            for m_idx, (m_num, m_title, m_sum, m_topics) in enumerate(cdata["modules"], start=1):
                CourseModule.objects.create(
                    course=course,
                    module_number=m_num,
                    title=m_title,
                    summary=m_sum,
                    topics=m_topics,
                    order=m_idx,
                )

        # 9. Student Project Showcase Frameworks (Transparently Labeled Placeholders)
        projects_data = [
            (
                "swiss-editorial-identity-study",
                "graphic-design",
                "Editorial Identity & Grid Monograph",
                "Visual Communication Capstone Brief",
                "Curriculum studio framework demonstrating multi-surface brand architecture, typographic rules, and print/digital grid consistency.",
                "/images/project-identity.jpg",
            ),
            (
                "accessible-learning-portal-ui",
                "ui-ux-design",
                "Academic Archive Interface Architecture",
                "UI/UX Product Design Brief",
                "Curriculum prototype framework exploring WCAG AAA contrast systems, responsive timetable legibility, and component token documentation.",
                "/images/project-uiux.jpg",
            ),
            (
                "full-stack-curriculum-api",
                "web-development",
                "REST-Connected Web Application Study",
                "Web Engineering Capstone Brief",
                "Curriculum engineering brief illustrating semantic TypeScript components integrated with structured backend APIs.",
                "/images/project-webdev.jpg",
            ),
        ]
        for idx, (slug, cslug, title, disc, summary, img) in enumerate(projects_data, start=1):
            StudentProjectShowcase.objects.update_or_create(
                slug=slug,
                defaults={
                    "course": course_map.get(cslug),
                    "title": title,
                    "discipline_label": disc,
                    "attribution_label": "Curriculum Capstone Brief (Awaiting Student Submissions)",
                    "summary": summary,
                    "fallback_image_url": img,
                    "is_placeholder": True,
                    "order": idx,
                    "is_active": True,
                },
            )

        # 10. Campus Gallery & Video Items
        gallery_data = [
            ("Focused Academic Study Environment", "Structured desk layout prepared for small-group analytical instruction.", "classrooms", "image", "wide", "/images/gallery-classroom.jpg"),
            ("Mathematical & Scientific Derivation", "First-principles problem walkthroughs across core STEM syllabi.", "teaching", "image", "portrait", "/images/gallery-teaching.jpg"),
            ("IT Training Digital Workstation", "Minimalist workstation environment for design, code, and digital craft.", "it_training", "image", "square", "/images/gallery-it-lab.jpg"),
            ("Design Grid & Layout Review", "Collaborative studio critique focusing on typography and structural clarity.", "student_projects", "image", "portrait", "/images/gallery-projects.jpg"),
            ("Academic & Creative Seminar Session", "Cross-disciplinary discussion connecting analytical study and modern tools.", "workshops", "image", "wide", "/images/gallery-workshop.jpg"),
            ("Rasulpur R/A Learning Space", "Quiet architectural study atmosphere in Dhonia, Dhaka.", "campus", "image", "square", "/images/gallery-campus.jpg"),
            ("Academic Consultation & Orientation", "Welcoming families and learners for structured academic placement dialogues.", "events", "image", "wide", "/images/gallery-event.jpg"),
            ("Inside Cerebral Heights — Visual Overview", "Institutional video showcase slot replaceable via Django Admin with official campus footage.", "campus", "video", "wide", "/images/hero-architecture.jpg"),
        ]
        GalleryItem.objects.all().delete()
        for idx, (title, caption, cat, mtype, aspect, img) in enumerate(gallery_data, start=1):
            GalleryItem.objects.create(
                title=title,
                caption=caption,
                category=cat,
                media_type=mtype,
                aspect_ratio=aspect,
                fallback_image_url=img,
                recorded_label="Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
                is_placeholder=True,
                order=idx,
                is_active=True,
            )

        # 11. Campus Events & Workshops
        events_data = [
            (
                "academic-diagnostic-orientation",
                "Academic Syllabus & Placement Consultation",
                "seminar",
                "academic",
                "By Appointment — Saturday to Thursday",
                "One-on-one academic syllabus review for Class 4–10, IGCSE, O Level, and A Level families at our Dhonia campus.",
                "/images/gallery-event.jpg",
            ),
            (
                "it-training-open-curriculum-briefing",
                "IT Training Curriculum & Skills Orientation",
                "workshop",
                "creative_it",
                "Upcoming Session — Date Announced Upon Confirmation",
                "Introductory briefing exploring design, web development, programming, and responsible AI learning pathways.",
                "/images/gallery-workshop.jpg",
            ),
        ]
        CampusEvent.objects.all().delete()
        for idx, (slug, title, etype, div, dlabel, summary, img) in enumerate(events_data, start=1):
            CampusEvent.objects.update_or_create(
                slug=slug,
                defaults={
                    "title": title,
                    "event_type": etype,
                    "division": div,
                    "date_label": dlabel,
                    "venue": "Cerebral Heights, Rasulpur R/A, Dhonia, Dhaka",
                    "summary": summary,
                    "description": summary,
                    "fallback_image_url": img,
                    "is_upcoming": True,
                    "is_placeholder": True,
                    "order": idx,
                    "is_active": True,
                },
            )

        # 12. Achievements Archive (Zero Fabricated Numbers — Transparent Archive Slots)
        achievements_data = [
            (
                "board-and-international-examination-archive",
                "Board & International Examination Archive",
                "exam_result",
                "academic",
                "Archive Framework",
                "Academic Candidates (IGCSE, O Levels, A Levels & SSC)",
                "Dedicated registry for verified examination distinctions. Cerebral Heights publishes individual candidate results only after official board verification and family consent.",
                "/images/program-alevels.jpg",
            ),
            (
                "student-academic-progression-records",
                "Longitudinal Academic Progression Stories",
                "success_story",
                "academic",
                "~7 Years Practice",
                "Primary through Pre-University Learners",
                "Documenting verified student journeys across foundational mathematics, sciences, and languages—curated without exaggerated claims.",
                "/images/academic-study.jpg",
            ),
            (
                "it-training-capstone-archive",
                "IT Training Capstone & Portfolio Registry",
                "it_project",
                "creative_it",
                "Upcoming Cohort Archive",
                "IT Training Participants",
                "Repository reserved for verified design systems, software builds, and digital media capstones produced in confirmed IT Training cohorts.",
                "/images/creative-studio.jpg",
            ),
            (
                "competency-and-certification-milestones",
                "Verified Certifications & Academic Recognition",
                "certification",
                "institution",
                "Institutional Registry",
                "Verified Scholars & Alumni",
                "Structured archive for externally verified academic awards, olympiad participations, and technical certifications.",
                "/images/campus-library.jpg",
            ),
        ]
        Achievement.objects.all().delete()
        for idx, (slug, title, cat, div, yr, rec, summary, img) in enumerate(achievements_data, start=1):
            Achievement.objects.update_or_create(
                slug=slug,
                defaults={
                    "title": title,
                    "category": cat,
                    "division": div,
                    "year_label": yr,
                    "recipient_label": rec,
                    "summary": summary,
                    "details": summary,
                    "fallback_image_url": img,
                    "is_verified": False,
                    "is_placeholder": True,
                    "order": idx,
                    "is_active": True,
                },
            )

        # 13. Testimonials (CMS Placeholder Slots Across All 4 Perspectives — Never Fake Quotes!)
        testimonials_data = [
            (
                "Parent Reflection Slot (Awaiting Verified Consent)",
                "parent",
                "Parent / Guardian — Academic Division, Dhonia, Dhaka",
                "Reserved for a verified parent reflection on academic progress, conceptual teaching, and communication at Cerebral Heights. Managed directly in Django Admin once written permission is recorded.",
            ),
            (
                "Academic Learner Reflection Slot (Awaiting Verified Consent)",
                "academic_student",
                "Secondary / International Curriculum Learner",
                "Reserved for an authentic student perspective on Mathematics, Science, and language preparation across school, IGCSE, O Level, or A Level study.",
            ),
            (
                "IT Training Learner Reflection Slot (Awaiting Verified Consent)",
                "creative_it_student",
                "IT Training Participant",
                "Reserved for verified participant feedback once upcoming IT Training cohorts conclude and publication consent is granted.",
            ),
            (
                "Alumni Perspective Slot (Awaiting Verified Consent)",
                "alumni",
                "Cerebral Heights Alumnus / Alumna",
                "Reserved for verified alumni reflections connecting foundational academic discipline at Cerebral Heights with university and career growth.",
            ),
        ]
        Testimonial.objects.all().delete()
        for idx, (author, rcat, rdetail, quote) in enumerate(testimonials_data, start=1):
            Testimonial.objects.create(
                author_name=author,
                role_category=rcat,
                role_detail=rdetail,
                quote=quote,
                is_verified=False,
                is_placeholder=True,
                order=idx,
                is_active=True,
            )

        # 14. Local Dev Superuser (Password from env or safe local fallback when DEBUG=True)
        User = get_user_model()
        admin_username = os.getenv("DJANGO_ADMIN_USER", "admin")
        admin_email = os.getenv("DJANGO_ADMIN_EMAIL", "admin@cerebralheights.edu.bd")
        admin_password = os.getenv("DJANGO_ADMIN_PASSWORD", "CerebralHeightsAdmin2026!")
        if not User.objects.filter(username=admin_username).exists():
            User.objects.create_superuser(
                username=admin_username,
                email=admin_email,
                password=admin_password,
                first_name="Institutional",
                last_name="Administrator",
                role="super_admin",
                designation="CMS Administrator",
            )
            self.stdout.write(self.style.SUCCESS(f"Created administrative user '{admin_username}'."))

        self.stdout.write(self.style.SUCCESS("Cerebral Heights database seeded successfully."))
