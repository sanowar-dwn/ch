import type {
  AboutPageContent,
  AcademicProgram,
  AcademicsOverview,
  Achievement,
  Announcement,
  ApproachPillar,
  CampusEvent,
  CreativeITOverview,
  FacultyMember,
  GalleryItem,
  HomepageContent,
  ITCategory,
  ITCourse,
  SiteConfiguration,
  Specialization,
  StudentProjectShowcase,
  Subject,
  Testimonial,
} from "../types/api";

const NOW_ISO = new Date().toISOString();

export const MOCK_SITE_CONFIG: SiteConfiguration = {
  institution_name: "Cerebral Heights",
  tagline: "Where Knowledge Meets Creativity.",
  institutional_intro:
    "Cerebral Heights is a multi-disciplinary educational institution in Rasulpur R/A, Dhonia, Dhaka uniting structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development.",
  experience_statement:
    "Approximately seven years of dedicated educational practice in Dhaka, Bangladesh.",
  logo_on_light_url: "",
  logo_on_dark_url: "",
  address: "Rasulpur R/A, Dhonia, Dhaka, Bangladesh",
  city: "Dhaka",
  country: "Bangladesh",
  phone_primary: "",
  phone_secondary: "",
  whatsapp_number: "",
  email_primary: "info@cerebralheights.edu.bd",
  email_admissions: "admissions@cerebralheights.edu.bd",
  opening_hours: "Saturday – Thursday: 9:00 AM – 8:00 PM · Friday: Closed",
  google_maps_embed_url:
    "https://www.google.com/maps?q=Rasulpur+R/A,+Dhonia,+Dhaka,+Bangladesh&output=embed",
  google_maps_link:
    "https://www.google.com/maps/search/?api=1&query=Rasulpur+R%2FA+Dhonia+Dhaka+Bangladesh",
  facebook_url: "",
  instagram_url: "",
  linkedin_url: "",
  youtube_url: "",
  default_seo_title: "Cerebral Heights | Academic Education & IT Training in Dhaka",
  default_seo_description:
    "Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development.",
  og_image_url: "",
  ga4_measurement_id: "",
  meta_pixel_id: "",
  google_site_verification: "",
  updated_at: NOW_ISO,
};

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: "Academic Placement & IT Training Interest Registration",
    message:
      "Enquiries are open at our Rasulpur R/A, Dhonia campus for Academic Education (Class 4–10, IGCSE, O & A Levels) and upcoming IT Training curriculum tracks.",
    link_label: "Enquire Now",
    link_url: "/admissions",
    order: 1,
  },
];

export const MOCK_APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 1,
    index_label: "01",
    title: "Learning Through Understanding",
    division_focus: "Academic & IT Training",
    description:
      "Every topic begins with conceptual clarity—why principles work and how ideas connect—before moving to examination problems or technical execution.",
    order: 1,
  },
  {
    id: 2,
    index_label: "02",
    title: "Practical Skill Development",
    division_focus: "IT Training",
    description:
      "Digital capability grows through deliberate, project-oriented practice across contemporary design, code, and media workflows.",
    order: 2,
  },
  {
    id: 3,
    index_label: "03",
    title: "Individual Growth",
    division_focus: "Institutional Principle",
    description:
      "Students arrive with distinct strengths and foundational gaps. Instruction adapts to build steady intellectual confidence rather than uniform rote pacing.",
    order: 3,
  },
  {
    id: 4,
    index_label: "04",
    title: "Creative Thinking",
    division_focus: "Cross-Disciplinary",
    description:
      "Analytical reasoning and creative synthesis reinforce each other—whether structuring an essay, solving mechanics problems, or designing an interface.",
    order: 4,
  },
  {
    id: 5,
    index_label: "05",
    title: "Academic Discipline",
    division_focus: "Academic Education",
    description:
      "Consistent study habits, structured syllabus mapping, and honest diagnostic feedback prepare learners thoroughly for school and international boards.",
    order: 5,
  },
  {
    id: 6,
    index_label: "06",
    title: "Technology-Driven Opportunities",
    division_focus: "Future Readiness",
    description:
      "By situating modern computing and creative disciplines alongside classical academics, learners gain early fluency in the tools shaping contemporary professions.",
    order: 6,
  },
];

export const MOCK_HOMEPAGE_CONTENT: HomepageContent = {
  hero_eyebrow: "RASULPUR R/A, DHONIA, DHAKA · ACADEMIC EDUCATION & IT TRAINING",
  hero_headline: "Where Knowledge Meets Creativity.",
  hero_supporting_copy:
    "Building academic foundations and developing the skills to shape tomorrow.",
  hero_academic_summary:
    "From school-level learning to international qualifications.",
  hero_academic_cta: "Explore Academics",
  hero_creative_it_summary:
    "Developing practical digital and creative skills for the future.",
  hero_creative_it_cta: "Explore IT Training",
  hero_image_url: "/images/hero-architecture.jpg",
  hero_image_caption:
    "CEREBRAL HEIGHTS — DUAL-DISCIPLINE LEARNING ENVIRONMENT, DHAKA",
  intro_headline: "Education Beyond Boundaries.",
  intro_lead:
    "For approximately seven years in Dhaka, Cerebral Heights has operated on a clear conviction: intellectual discipline in core academics and fluency in creative technology belong under the same roof.",
  intro_body:
    "Traditional academic mastery cultivates analytical reasoning, conceptual depth, and disciplined study habits. Practical digital education translates that analytical foundation into contemporary creative, computational, and problem-solving capability. Rather than treating classroom excellence and modern digital literacy as separate worlds, Cerebral Heights brings both practices into one coherent learning culture.",
  intro_primary_image_url: "/images/academic-study.jpg",
  intro_secondary_image_url: "/images/creative-studio.jpg",
  divisions_headline: "Two Distinct Disciplines. One Standard of Rigor.",
  creative_it_headline: "Create. Innovate. Build Your Future.",
  creative_it_subcopy:
    "Our IT Training division is Cerebral Heights' forward-looking skills initiative—structured around design, software development, digital media, and emerging technology tracks editable as cohorts are confirmed.",
  approach_headline: "Thoughtful Instruction Over Rote Memorization.",
  approach_intro:
    "Whether preparing for board examinations or exploring digital craft, our approach prioritizes conceptual clarity, deliberate practice, and individual intellectual maturity.",
  approach_pillars: MOCK_APPROACH_PILLARS,
  admission_cta_headline: "Your Next Chapter Starts Here.",
  admission_cta_subcopy:
    "Connect with our admissions desk in Rasulpur R/A, Dhonia, Dhaka to enquire about Academic Education placement or register interest in upcoming IT Training tracks.",
  updated_at: NOW_ISO,
};

export const MOCK_ABOUT_CONTENT: AboutPageContent = {
  headline: "An Institution Built for Analytical Depth and Creative Fluency.",
  subheadline:
    "Based in Rasulpur R/A, Dhonia, Dhaka, Cerebral Heights brings together approximately seven years of academic teaching heritage with practical IT and digital skills training.",
  our_story:
    "Cerebral Heights began in Dhaka with a commitment to serious, concept-driven academic teaching—helping students move beyond mechanical memorization toward genuine understanding across Mathematics, the Sciences, English, and Bangla.\n\nOver approximately seven years of sustained work with school and international-curriculum learners, a second imperative became clear: academic qualifications alone are only half of an educated young person's preparation. Our IT Training division extends Cerebral Heights' mission into practical technology, design systems, programming, and digital creation.",
  mission:
    "To cultivate clear-thinking learners through disciplined academic education from primary classes to international qualifications, while equipping students and young practitioners with practical, relevant technology and creative capabilities.",
  vision:
    "To stand as a trusted multi-disciplinary learning institution in Dhaka where classical academic precision and contemporary creative technology reinforce one another.",
  educational_philosophy:
    "We believe lasting competence comes from first principles. In Academic Education, that means understanding why a mathematical proof or scientific law holds before practicing examination technique. In IT Training, that means mastering visual hierarchy, computational logic, and problem framing rather than merely memorizing software menus.",
  our_approach:
    "Instruction at Cerebral Heights combines structured syllabus progression, close attention to foundational gaps, regular conceptual dialogue, and hands-on studio practice for technology disciplines.",
  institutional_history:
    "With approximately seven years of educational experience serving families in Dhonia and surrounding communities in Dhaka, Cerebral Heights continues to evolve thoughtfully—expanding from core national and international academic guidance into a dual-division institution integrating practical IT Training.",
  campus_introduction:
    "Located at Rasulpur R/A, Dhonia, Dhaka, Bangladesh, our campus environment is organized for focused academic study, small-group conceptual discussion, and practical technology instruction.",
  image_url: "/images/campus-library.jpg",
  approach_pillars: MOCK_APPROACH_PILLARS,
  updated_at: NOW_ISO,
};

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    name: "Mathematics",
    slug: "mathematics",
    code: "MATH",
    short_description:
      "Quantitative reasoning, algebraic structure, geometry, calculus, and analytical problem solving.",
    overview:
      "Structured progression from arithmetic fluency and geometric intuition in primary years to pure mathematics, mechanics, and statistics at IGCSE, O Level, and A Level standards.",
    order: 1,
  },
  {
    id: 2,
    name: "Physics",
    slug: "physics",
    code: "PHYS",
    short_description:
      "Classical mechanics, waves, electricity, fields, and mathematical modeling of physical laws.",
    overview:
      "Emphasizes physical intuition, dimensional reasoning, diagramming, and clear derivation across secondary and international examination syllabi.",
    order: 2,
  },
  {
    id: 3,
    name: "Chemistry",
    slug: "chemistry",
    code: "CHEM",
    short_description:
      "Atomic structure, chemical bonding, stoichiometry, energetics, and organic synthesis.",
    overview:
      "Builds conceptual fluency across physical, inorganic, and organic chemistry so learners reason through unfamiliar reactions rather than memorizing isolated equations.",
    order: 3,
  },
  {
    id: 4,
    name: "Biology",
    slug: "biology",
    code: "BIOL",
    short_description:
      "Cellular systems, physiology, genetics, ecology, and scientific data interpretation.",
    overview:
      "Connects molecular mechanisms to organismal biology while cultivating precise scientific terminology required by national and international boards.",
    order: 4,
  },
  {
    id: 5,
    name: "English",
    slug: "english",
    code: "ENGL",
    short_description:
      "Critical reading, grammatical precision, structured composition, and articulate expression.",
    overview:
      "Develops clear written argument, comprehension accuracy, vocabulary depth, and academic communication across school and international qualifications.",
    order: 5,
  },
  {
    id: 6,
    name: "Bangla",
    slug: "bangla",
    code: "BNGL",
    short_description:
      "Literary appreciation, linguistic accuracy, composition, and mother-tongue fluency.",
    overview:
      "Strengthens reading comprehension, grammar, formal writing, and syllabus mastery for school-level and board examinations.",
    order: 6,
  },
];

const subjectByName = (names: string[]) =>
  MOCK_SUBJECTS.filter((s) => names.includes(s.name));

export const MOCK_ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 1,
    slug: "class-4-5",
    grade_label: "Class 4–5",
    title: "Primary Academic Foundation",
    tier: "primary",
    tier_display: "Primary",
    curriculum_framework: "Primary School Foundation",
    tagline:
      "Cultivating curiosity, numeracy, reading fluency, and disciplined study habits early.",
    short_summary:
      "Foundational instruction for Class 4 and Class 5 learners focusing on core numeracy, language clarity in English and Bangla, and early scientific observation.",
    overview:
      "The Primary program establishes the intellectual habits that carry a learner through secondary and international education. Rather than rushing young students through worksheets, lessons prioritize clear comprehension in Mathematics, expressive confidence in English and Bangla, and structured curiosity about everyday science.",
    teaching_methodology:
      "Guided explanation, step-by-step problem walkthroughs, reading aloud with comprehension discussion, and patient reinforcement of core arithmetic and grammar.",
    assessment_approach:
      "Low-stress formative checks and periodic chapter reviews designed to detect misconceptions early.",
    learning_focus: [
      "Number sense, fractions, geometry basics, and word-problem translation",
      "Reading comprehension, sentence craft, and handwriting clarity in English & Bangla",
      "Foundational scientific vocabulary and structured notebook organization",
    ],
    subjects: subjectByName(["Mathematics", "English", "Bangla"]),
    highlights: [
      { id: 1, title: "Conceptual Arithmetic", description: "Building genuine facility with numbers before abstract formulas.", order: 1 },
      { id: 2, title: "Bilingual Literacy", description: "Balanced attention to English and Bangla reading and writing.", order: 2 },
      { id: 3, title: "Study Architecture", description: "Helping young learners organize notes, questions, and revision.", order: 3 },
    ],
    image_url: "/images/program-primary.jpg",
    seo_title: "Class 4–5 — Primary Academic Foundation | Cerebral Heights Dhaka",
    order: 1,
  },
  {
    id: 2,
    slug: "class-6-8",
    grade_label: "Class 6–8",
    title: "Junior Secondary Progression",
    tier: "junior",
    tier_display: "Junior",
    curriculum_framework: "Junior Secondary Curriculum",
    tagline:
      "Bridging primary fundamentals with formal algebra, scientific inquiry, and analytical writing.",
    short_summary:
      "Structured academic development across Class 6, Class 7, and Class 8 covering Mathematics, foundational Sciences, English, and Bangla.",
    overview:
      "Junior secondary years mark the transition from concrete arithmetic and descriptive reading to abstract algebra, formal scientific reasoning, and structured composition. Cerebral Heights guides learners systematically through this inflection point so no hidden conceptual gaps carry into senior classes.",
    teaching_methodology:
      "Concept-first lectures paired with worked analytical examples, structured questioning, and progressive independent problem sets.",
    assessment_approach:
      "Topic-end diagnostic evaluations with written feedback on method, presentation, and accuracy.",
    learning_focus: [
      "Algebraic manipulation, proportional reasoning, and deductive geometry",
      "Introduction to physical, chemical, and biological principles",
      "Paragraph architecture, grammar accuracy, and critical comprehension",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 4, title: "Algebraic Transition", description: "Smooth progression from arithmetic to symbolic reasoning.", order: 1 },
      { id: 5, title: "Integrated Sciences", description: "Early clarity across Physics, Chemistry, and Biology concepts.", order: 2 },
      { id: 6, title: "Analytical Writing", description: "Structured essay and comprehension practice in English and Bangla.", order: 3 },
    ],
    image_url: "/images/program-junior.jpg",
    seo_title: "Class 6–8 — Junior Secondary Progression | Cerebral Heights Dhaka",
    order: 2,
  },
  {
    id: 3,
    slug: "class-9-10",
    grade_label: "Class 9–10",
    title: "Secondary Board Preparation",
    tier: "secondary",
    tier_display: "Secondary",
    curriculum_framework: "Secondary School Certificate Alignment",
    tagline:
      "Rigorous conceptual mastery and disciplined examination preparation for senior secondary learners.",
    short_summary:
      "Comprehensive subject instruction for Class 9 and Class 10 across Mathematics, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "In Class 9 and Class 10, academic demands intensify significantly. Our Secondary program balances thorough syllabus coverage with deep conceptual explanation—ensuring learners handle unfamiliar creative and analytical examination questions with composure.",
    teaching_methodology:
      "Syllabus-mapped chapter progression, derivation-based science teaching, multi-step mathematical problem workshops, and structured answer-writing frameworks.",
    assessment_approach:
      "Timed chapter assessments, cumulative syllabus reviews, and line-by-line script feedback.",
    learning_focus: [
      "Complete mastery of secondary Mathematics, trigonometry, and mensuration",
      "Quantitative problem solving and conceptual clarity in Physics, Chemistry, and Biology",
      "Board-standard written precision in English and Bangla",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 7, title: "First-Principles Science", description: "Understanding laws and derivations behind every formula.", order: 1 },
      { id: 8, title: "Structured Exam Craft", description: "Clear diagramming, step-marking awareness, and time discipline.", order: 2 },
      { id: 9, title: "Cumulative Revision", description: "Systematic review cycles preventing last-minute cramming.", order: 3 },
    ],
    image_url: "/images/program-secondary.jpg",
    seo_title: "Class 9–10 — Secondary Board Preparation | Cerebral Heights Dhaka",
    order: 3,
  },
  {
    id: 4,
    slug: "igcse",
    grade_label: "IGCSE",
    title: "International General Certificate (IGCSE)",
    tier: "international",
    tier_display: "International",
    curriculum_framework: "Cambridge IGCSE & Pearson Edexcel International GCSE",
    tagline:
      "International-standard analytical precision, scientific reasoning, and examination fluency.",
    short_summary:
      "Targeted academic instruction aligned with IGCSE syllabi across Mathematics, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "IGCSE qualifications reward genuine application of concepts over memorized textbook passages. Instruction at Cerebral Heights aligns closely with current syllabus specifications, command words, and data-interpretation expectations across core STEM and language subjects.",
    teaching_methodology:
      "Specification-aligned conceptual teaching, command-word analysis, structured past-paper deconstruction, and precise scientific phrasing.",
    assessment_approach:
      "Mark-scheme-informed unit tests and full-paper timed simulations with diagnostic review.",
    learning_focus: [
      "Application of mathematical and scientific principles to unfamiliar problem contexts",
      "Mastery of international examination command terms and experimental data questions",
      "Clear, concise written expression aligned with international grading criteria",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 10, title: "Specification Alignment", description: "Every lesson maps cleanly to official syllabus learning objectives.", order: 1 },
      { id: 11, title: "Analytical Application", description: "Training students to reason through multi-part unfamiliar questions.", order: 2 },
      { id: 12, title: "Mark-Scheme Precision", description: "Developing exactness in scientific terminology and working steps.", order: 3 },
    ],
    image_url: "/images/program-igcse.jpg",
    seo_title: "IGCSE — International General Certificate | Cerebral Heights Dhaka",
    order: 4,
  },
  {
    id: 5,
    slug: "o-levels",
    grade_label: "O Levels",
    title: "GCE Ordinary Level (O Levels)",
    tier: "international",
    tier_display: "International",
    curriculum_framework: "Cambridge O Level & International Equivalent",
    tagline:
      "Deep conceptual grounding and disciplined problem-solving craft for O Level candidates.",
    short_summary:
      "Dedicated O Level academic guidance across Mathematics, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "O Level candidates require strong theoretical command paired with calm, methodical execution under examination timing. Our O Level program builds complete syllabus fluency before guiding learners through structured question-type analysis and timed paper practice.",
    teaching_methodology:
      "Rigorous theoretical exposition, topical question analysis, error-log tracking, and individualized support on challenging syllabus areas.",
    assessment_approach:
      "Topical checkpoints progressing to full-paper evaluations under examination conditions.",
    learning_focus: [
      "Thorough command of O Level Mathematics and core Pure Sciences",
      "Language precision, comprehension inference, and composition discipline in English & Bangla",
      "Personal error-pattern diagnosis and time-allocation strategy",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 13, title: "Topical Depth", description: "Exhaustive conceptual coverage before past-paper drilling.", order: 1 },
      { id: 14, title: "Error Diagnosis", description: "Identifying recurring reasoning slips and correcting them systematically.", order: 2 },
      { id: 15, title: "Balanced Subject Support", description: "Coordinated academic rigor across STEM and languages.", order: 3 },
    ],
    image_url: "/images/program-olevels.jpg",
    seo_title: "O Levels — GCE Ordinary Level | Cerebral Heights Dhaka",
    order: 5,
  },
  {
    id: 6,
    slug: "a-levels",
    grade_label: "A Levels",
    title: "GCE Advanced Level (AS & A2)",
    tier: "international",
    tier_display: "International",
    curriculum_framework: "Cambridge International & Pearson Edexcel AS / A Levels",
    tagline:
      "Pre-university intellectual rigor in advanced Mathematics, Sciences, and academic English.",
    short_summary:
      "Advanced AS and A2 academic instruction preparing learners for university-level reasoning in Mathematics, Physics, Chemistry, Biology, and English.",
    overview:
      "The jump from O Levels or IGCSE to AS and A2 Levels demands an entirely higher order of mathematical maturity, multi-concept synthesis, and independent study discipline. Cerebral Heights supports A Level learners through rigorous derivations, synoptic problem solving, and university-ready analytical depth.",
    teaching_methodology:
      "Seminar-style theoretical depth, multi-topic synoptic problem sets, mathematical proof and derivation clarity, and structured paper strategy across AS and A2 units.",
    assessment_approach:
      "Unit-specific timed assessments, synoptic review papers, and detailed feedback on analytical rigor.",
    learning_focus: [
      "Advanced calculus, mechanics, statistics, and formal mathematical proof",
      "Synoptic theoretical and quantitative mastery in AS/A2 Physics, Chemistry, and Biology",
      "Pre-university critical analysis and structured academic argumentation",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English"]),
    highlights: [
      { id: 16, title: "AS to A2 Continuity", description: "Coherent progression from foundational AS units to synoptic A2 papers.", order: 1 },
      { id: 17, title: "University Preparation", description: "Cultivating independent analytical habits required in higher education.", order: 2 },
      { id: 18, title: "Quantitative Rigor", description: "Deep mathematical modeling across Pure Math and the Sciences.", order: 3 },
    ],
    image_url: "/images/program-alevels.jpg",
    seo_title: "A Levels — GCE Advanced Level (AS & A2) | Cerebral Heights Dhaka",
    order: 6,
  },
];

export const MOCK_ACADEMICS_OVERVIEW: AcademicsOverview = {
  division: "Academic Education",
  headline:
    "Structured Academic Foundations from Primary Learning to International Qualifications.",
  programs: MOCK_ACADEMIC_PROGRAMS,
  subjects: MOCK_SUBJECTS,
};

export const MOCK_SPECIALIZATIONS: Specialization[] = [
  { id: 1, name: "Mathematics", slug: "mathematics", division: "academic", order: 1 },
  { id: 2, name: "Physics", slug: "physics", division: "academic", order: 2 },
  { id: 3, name: "Chemistry", slug: "chemistry", division: "academic", order: 3 },
  { id: 4, name: "Biology", slug: "biology", division: "academic", order: 4 },
  { id: 5, name: "English & Bangla", slug: "english-bangla", division: "academic", order: 5 },
  { id: 6, name: "IGCSE, O & A Levels", slug: "igcse-o-a-levels", division: "academic", order: 6 },
  { id: 7, name: "Visual & UI/UX Design", slug: "visual-ui-ux-design", division: "creative_it", order: 7 },
  { id: 8, name: "Web & Software Engineering", slug: "web-software-engineering", division: "creative_it", order: 8 },
  { id: 9, name: "Digital Media & AI Workflows", slug: "digital-media-ai-workflows", division: "creative_it", order: 9 },
];

const specByNames = (names: string[]) =>
  MOCK_SPECIALIZATIONS.filter((s) => names.includes(s.name));

export const MOCK_FACULTY: FacultyMember[] = [
  {
    id: 1,
    slug: "academic-mathematics-physics-chair",
    name: "Academic Faculty — Quantitative & Physical Sciences",
    profile_type: "academic",
    profile_type_display: "Academic Teacher",
    division: "academic",
    division_display: "Academic Education",
    designation: "Academic Department Seat (Profile Pending Publication)",
    subject_or_specialization: "Mathematics & Physics",
    specializations: specByNames(["Mathematics", "Physics"]),
    qualification: "Verified faculty credentials published upon profile release",
    biography:
      "Dedicated faculty seat covering secondary and senior academic instruction in Mathematics and Physics. Individual instructor portraits and verified credentials are updated directly through the Cerebral Heights CMS.",
    photo_url: "/images/faculty-academic-stem.jpg",
    is_placeholder: true,
    is_featured: true,
    order: 1,
  },
  {
    id: 2,
    slug: "international-curriculum-sciences-chair",
    name: "International Curriculum Faculty — IGCSE, O & A Levels",
    profile_type: "international",
    profile_type_display: "International Curriculum Teacher",
    division: "academic",
    division_display: "Academic Education",
    designation: "International Curriculum Seat (Profile Pending Publication)",
    subject_or_specialization: "Chemistry, Biology & International Sciences",
    specializations: specByNames(["Chemistry", "Biology", "IGCSE, O & A Levels"]),
    qualification: "Verified faculty credentials published upon profile release",
    biography:
      "Instructional seat supporting Cambridge and Pearson Edexcel learners across Chemistry, Biology, and synoptic examination preparation.",
    photo_url: "/images/faculty-international.jpg",
    is_placeholder: true,
    is_featured: true,
    order: 2,
  },
  {
    id: 3,
    slug: "academic-languages-humanities-chair",
    name: "Academic Faculty — Languages & Composition",
    profile_type: "academic",
    profile_type_display: "Academic Teacher",
    division: "academic",
    division_display: "Academic Education",
    designation: "Languages Department Seat (Profile Pending Publication)",
    subject_or_specialization: "English & Bangla",
    specializations: specByNames(["English & Bangla"]),
    qualification: "Verified faculty credentials published upon profile release",
    biography:
      "Focused on reading comprehension, grammatical clarity, and analytical writing across Class 4–10 and international language syllabi.",
    photo_url: "/images/faculty-languages.jpg",
    is_placeholder: true,
    is_featured: true,
    order: 3,
  },
  {
    id: 4,
    slug: "it-training-design-instructor-seat",
    name: "IT Training Lead — Design Systems & UI/UX",
    profile_type: "creative_it",
    profile_type_display: "IT Training Instructor",
    division: "creative_it",
    division_display: "IT Training",
    designation: "IT Training Instructor Seat (Profile Pending Publication)",
    subject_or_specialization: "Graphic Design, Typography & UI/UX Design",
    specializations: specByNames(["Visual & UI/UX Design"]),
    qualification: "Practitioner credentials published upon cohort confirmation",
    biography:
      "Studio instruction role guiding visual communication, grid systems, interface design, and practical portfolio craft within the IT Training division.",
    photo_url: "/images/faculty-design.jpg",
    is_placeholder: true,
    is_featured: true,
    order: 4,
  },
  {
    id: 5,
    slug: "it-training-engineering-trainer-seat",
    name: "IT Trainer — Web & Software Development",
    profile_type: "trainer",
    profile_type_display: "Professional Trainer",
    division: "creative_it",
    division_display: "IT Training",
    designation: "Professional IT Trainer Seat (Profile Pending Publication)",
    subject_or_specialization: "Web Development, Programming & Applied AI",
    specializations: specByNames(["Web & Software Engineering", "Digital Media & AI Workflows"]),
    qualification: "Practitioner credentials published upon cohort confirmation",
    biography:
      "Practical engineering trainer seat covering modern web architecture, programming fundamentals, and responsible AI workflows.",
    photo_url: "/images/faculty-engineering.jpg",
    is_placeholder: true,
    is_featured: true,
    order: 5,
  },
];

const designInstructor = MOCK_FACULTY[3];
const devInstructor = MOCK_FACULTY[4];

export const MOCK_IT_COURSES: ITCourse[] = [
  {
    id: 1,
    slug: "graphic-design",
    category: 1,
    category_name: "Design",
    category_slug: "design",
    title: "Graphic Design",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Typography, grid systems, visual identity, and print-to-digital communication.",
    short_description:
      "Editable curriculum track covering visual composition, Swiss grid hierarchy, color discipline, brand identity systems, and industry layout tools.",
    introduction:
      "Graphic Design in our IT Training division approaches visual communication as structured problem solving rather than superficial decoration. Learners explore how typography, proportion, contrast, and grid systems communicate clarity across editorial and commercial mediums.",
    overview:
      "Note: This syllabus represents a planned IT Training curriculum track and is fully configurable by the institution. Register interest to be notified when cohort schedules are officially confirmed.",
    skills_covered: [
      "Typographic hierarchy & pairing",
      "Grid systems & editorial layout",
      "Vector mark construction",
      "Print & digital asset preparation",
    ],
    learning_outcomes: [
      "Compose balanced multi-column layouts grounded in typographic discipline",
      "Develop coherent visual identity systems across light and dark surfaces",
      "Prepare clean, production-ready design deliverables with structured rationale",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: designInstructor.name,
    instructor: designInstructor,
    modules: [
      { id: 1, module_number: "01", title: "Foundations of Form & Typography", summary: "Visual perception, contrast, scale, and typographic anatomy.", topics: ["Letterform proportions", "Hierarchy & rhythm", "Achromatic contrast studies"], order: 1 },
      { id: 2, module_number: "02", title: "Grid Architecture & Layout", summary: "Constructing modular grids for posters, publications, and digital screens.", topics: ["Columnar & modular grids", "Whitespace as structure", "Editorial pacing"], order: 2 },
      { id: 3, module_number: "03", title: "Identity & Applied Studio", summary: "Synthesizing brand systems and presenting cohesive visual work.", topics: ["Logo proportion rules", "Brand guideline sheets", "Critique & portfolio assembly"], order: 3 },
    ],
    image_url: "/images/course-graphic-design.jpg",
    is_featured: true,
    seo_title: "Graphic Design Track — IT Training | Cerebral Heights Dhaka",
    order: 1,
  },
  {
    id: 2,
    slug: "ui-ux-design",
    category: 1,
    category_name: "Design",
    category_slug: "design",
    title: "UI/UX Design",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Information architecture, interaction flows, component systems, and interface craft.",
    short_description:
      "Editable curriculum track introducing user research fundamentals, wireframing, design tokens, accessible UI systems, and interactive prototyping.",
    introduction:
      "UI/UX Design bridges analytical structure and visual clarity—teaching learners how digital products are organized, navigated, and experienced across desktop and mobile viewports.",
    overview:
      "Note: Proposed IT Training track awaiting institutional cohort confirmation. Curriculum modules, duration, and prerequisites remain customizable in Django Admin.",
    skills_covered: [
      "Information architecture & user flows",
      "Component libraries & design tokens",
      "Responsive layout constraints",
      "Interactive prototyping & usability critique",
    ],
    learning_outcomes: [
      "Translate complex functional requirements into intuitive navigation and screen flows",
      "Build reusable interface component systems respecting accessibility contrast standards",
      "Evaluate digital interfaces critically for clarity, responsiveness, and cognitive load",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: designInstructor.name,
    instructor: designInstructor,
    modules: [
      { id: 4, module_number: "01", title: "Research & Information Architecture", summary: "Understanding user goals, content hierarchy, and navigation structures.", topics: ["Problem framing", "Sitemaps & task flows", "Low-fidelity wireframes"], order: 1 },
      { id: 5, module_number: "02", title: "Design Systems & Visual Interface", summary: "Typography scales, spacing tokens, and component states.", topics: ["Token architecture", "WCAG contrast & legibility", "Responsive breakpoints"], order: 2 },
      { id: 6, module_number: "03", title: "Prototyping & Evaluation", summary: "Interactive transitions and structured usability walkthroughs.", topics: ["Interactive flows", "Edge-case states", "Case-study documentation"], order: 3 },
    ],
    image_url: "/images/course-uiux.jpg",
    is_featured: true,
    seo_title: "UI/UX Design Track — IT Training | Cerebral Heights Dhaka",
    order: 2,
  },
  {
    id: 3,
    slug: "web-development",
    category: 2,
    category_name: "Development",
    category_slug: "development",
    title: "Web Development",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Semantic HTML, modern CSS architecture, TypeScript interactivity, and REST integration.",
    short_description:
      "Editable curriculum track focused on building fast, accessible, standards-compliant websites and modern web applications.",
    introduction:
      "Web Development introduces learners to the engineering craft behind modern websites—starting with semantic document structure and responsive CSS before advancing to component-driven applications.",
    overview:
      "Note: Proposed IT Training track awaiting cohort schedule confirmation. Visitors may submit an enquiry to register early interest.",
    skills_covered: [
      "Semantic HTML5 & modern CSS Grid/Flexbox",
      "JavaScript & TypeScript fundamentals",
      "Component architecture with React",
      "Consuming REST APIs & version control with Git",
    ],
    learning_outcomes: [
      "Author clean, responsive web layouts without fragile template hacks",
      "Structure maintainable frontend components connected to real backend endpoints",
      "Debug browser network, layout, and state behavior methodically",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: devInstructor.name,
    instructor: devInstructor,
    modules: [
      { id: 7, module_number: "01", title: "Document Semantics & Responsive CSS", summary: "Core web standards, accessibility semantics, and fluid layouts.", topics: ["HTML5 document outline", "CSS Grid & Flexbox", "Responsive typography"], order: 1 },
      { id: 8, module_number: "02", title: "Interactive Programming for the Web", summary: "DOM architecture, asynchronous requests, and TypeScript basics.", topics: ["State & events", "Fetch / REST workflows", "Type safety fundamentals"], order: 2 },
      { id: 9, module_number: "03", title: "Modern Application Architecture", summary: "Component composition, routing, and deployment readiness.", topics: ["Reusable UI primitives", "Form validation", "Performance & SEO basics"], order: 3 },
    ],
    image_url: "/images/course-webdev.jpg",
    is_featured: true,
    seo_title: "Web Development Track — IT Training | Cerebral Heights Dhaka",
    order: 3,
  },
  {
    id: 4,
    slug: "programming",
    category: 3,
    category_name: "Programming",
    category_slug: "programming",
    title: "Programming",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Algorithmic thinking, structured problem decomposition, and Python software fundamentals.",
    short_description:
      "Editable curriculum track building strong computational logic, data structures, and clean coding discipline from first principles.",
    introduction:
      "Designed to complement analytical mathematics, the Programming track emphasizes how to think computationally—breaking problems into clear, testable steps.",
    overview:
      "Note: Proposed IT Training track; exact batch availability and schedules are published only once confirmed by Cerebral Heights.",
    skills_covered: [
      "Variables, control flow, and functional decomposition",
      "Core data structures & algorithmic efficiency",
      "File handling, debugging, and automated testing",
      "Structured Python project organization",
    ],
    learning_outcomes: [
      "Translate logical and mathematical problems into clean, readable code",
      "Trace, debug, and verify program behavior systematically",
      "Establish a durable foundation for advanced computer science or software tracks",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: devInstructor.name,
    instructor: devInstructor,
    modules: [
      { id: 10, module_number: "01", title: "Computational Logic & Syntax", summary: "Expressions, branching, iteration, and tracing execution.", topics: ["Data types & expressions", "Control structures", "Systematic debugging"], order: 1 },
      { id: 11, module_number: "02", title: "Functions & Data Structures", summary: "Modularity, lists, dictionaries, sets, and algorithmic patterns.", topics: ["Abstraction & scope", "Searching & sorting intuition", "Complexity awareness"], order: 2 },
      { id: 12, module_number: "03", title: "Applied Problem Solving", summary: "Building structured command-line and data-processing utilities.", topics: ["File & JSON I/O", "Error handling", "Capstone logic challenge"], order: 3 },
    ],
    image_url: "/images/course-programming.jpg",
    is_featured: true,
    seo_title: "Programming Track — IT Training | Cerebral Heights Dhaka",
    order: 4,
  },
  {
    id: 5,
    slug: "digital-marketing",
    category: 4,
    category_name: "Digital Media",
    category_slug: "digital-media",
    title: "Digital Marketing",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Audience research, editorial content strategy, search visibility, and ethical analytics.",
    short_description:
      "Editable curriculum track covering search engine fundamentals, content positioning, campaign architecture, and performance measurement.",
    introduction:
      "Digital Marketing focuses on clear communication, audience understanding, and measurable strategy rather than short-lived platform gimmicks.",
    overview:
      "Note: Proposed IT Training track editable via Django Admin. Register interest for upcoming cohort announcements.",
    skills_covered: [
      "Search engine optimization (SEO) fundamentals",
      "Editorial copywriting & brand positioning",
      "Social & search campaign structure",
      "Web analytics interpretation",
    ],
    learning_outcomes: [
      "Plan coherent digital communication grounded in audience intent",
      "Structure web content for organic discoverability and clarity",
      "Read campaign metrics critically to refine messaging",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: "",
    instructor: null,
    modules: [
      { id: 13, module_number: "01", title: "Positioning & Content Architecture", summary: "Understanding audiences, value propositions, and editorial voice.", topics: ["Audience mapping", "Copy clarity", "Channel roles"], order: 1 },
      { id: 14, module_number: "02", title: "Search & Organic Discovery", summary: "On-page SEO, technical structure, and local search principles.", topics: ["Search intent", "Semantic structure", "Local visibility"], order: 2 },
      { id: 15, module_number: "03", title: "Campaigns & Measurement", summary: "Planning structured campaigns and interpreting analytics.", topics: ["Funnel diagnostics", "Ethical tracking", "Reporting insights"], order: 3 },
    ],
    image_url: "/images/course-marketing.jpg",
    is_featured: true,
    seo_title: "Digital Marketing Track — IT Training | Cerebral Heights Dhaka",
    order: 5,
  },
  {
    id: 6,
    slug: "video-editing-motion-graphics",
    category: 4,
    category_name: "Digital Media",
    category_slug: "digital-media",
    title: "Video Editing and Motion Graphics",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Visual pacing, non-linear editing, kinetic typography, and audio-visual storytelling.",
    short_description:
      "Editable curriculum track exploring narrative editing structure, sound alignment, and clean typographic motion design.",
    introduction:
      "From educational explainers to brand films, effective moving imagery relies on rhythm, restraint, and purposeful motion hierarchy.",
    overview:
      "Note: Proposed IT Training track; cohort confirmation and studio schedule pending official announcement.",
    skills_covered: [
      "Non-linear timeline organization & pacing",
      "Audio cleanup & rhythmic synchronization",
      "Keyframe animation & kinetic typography",
      "Color consistency & delivery codecs",
    ],
    learning_outcomes: [
      "Assemble cohesive visual narratives with intentional pacing and clean audio",
      "Animate typographic and graphic elements with smooth spatial timing",
      "Export optimized media deliverables across web and broadcast formats",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: "",
    instructor: null,
    modules: [
      { id: 16, module_number: "01", title: "Editorial Grammar & Timeline Craft", summary: "Story structure, shot selection, and clean timeline discipline.", topics: ["Cut types & continuity", "Audio foundations", "Media management"], order: 1 },
      { id: 17, module_number: "02", title: "Motion Principles & Kinetic Type", summary: "Timing, easing curves, and typographic motion systems.", topics: ["Spatial & temporal interpolation", "Title architecture", "Shape compositions"], order: 2 },
      { id: 18, module_number: "03", title: "Finishing & Delivery", summary: "Color balancing, sound mix polish, and format mastering.", topics: ["Contrast & tonal consistency", "Export specifications", "Showreel curation"], order: 3 },
    ],
    image_url: "/images/course-motion.jpg",
    is_featured: true,
    seo_title: "Video Editing and Motion Graphics Track — IT Training | Cerebral Heights Dhaka",
    order: 6,
  },
  {
    id: 7,
    slug: "artificial-intelligence",
    category: 5,
    category_name: "AI and Emerging Technologies",
    category_slug: "ai-emerging-tech",
    title: "Artificial Intelligence",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Foundational AI concepts, structured model workflows, evaluation rigor, and responsible use.",
    short_description:
      "Editable curriculum track introducing how modern AI systems operate, practical workflow integration, verification discipline, and foundational machine-learning intuition.",
    introduction:
      "Artificial Intelligence literacy requires more than casual prompting—it demands understanding where models excel, where they hallucinate or fail, and how to integrate AI responsibly into research and code.",
    overview:
      "Note: Proposed IT Training track editable in Django Admin. Register interest to receive updates when this track opens.",
    skills_covered: [
      "Foundational machine-learning & LLM concepts",
      "Structured prompt & context engineering",
      "Output verification & hallucination auditing",
      "API-assisted automation & ethical boundaries",
    ],
    learning_outcomes: [
      "Explain core capabilities and limitations of contemporary generative and predictive models",
      "Design repeatable, verifiable AI-assisted workflows for study, design, or development",
      "Apply strict intellectual honesty, privacy, and verification standards",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: devInstructor.name,
    instructor: devInstructor,
    modules: [
      { id: 19, module_number: "01", title: "Conceptual Foundations of Modern AI", summary: "How statistical learning and language models represent information.", topics: ["Data, patterns & inference", "Capabilities vs limitations", "Academic & professional ethics"], order: 1 },
      { id: 20, module_number: "02", title: "Structured Workflows & Evaluation", summary: "Designing reliable prompts, schemas, and verification rubrics.", topics: ["Context framing", "Fact-checking outputs", "Iterative refinement"], order: 2 },
      { id: 21, module_number: "03", title: "Applied Integration", summary: "Connecting AI tools thoughtfully into coding, research, and creative tasks.", topics: ["API concepts", "Workflow design", "Practical case project"], order: 3 },
    ],
    image_url: "/images/course-ai.jpg",
    is_featured: false,
    seo_title: "Artificial Intelligence Track — IT Training | Cerebral Heights Dhaka",
    order: 7,
  },
  {
    id: 8,
    slug: "professional-it-skills",
    category: 5,
    category_name: "AI and Emerging Technologies",
    category_slug: "ai-emerging-tech",
    title: "Professional IT Skills",
    availability_status: "enquiring",
    availability_display: "Proposed Track — Register Interest",
    tagline:
      "Essential digital fluency, structured documentation, spreadsheets, and collaborative tooling.",
    short_description:
      "Editable foundational track covering operating-system fluency, structured spreadsheets, technical documentation, presentation clarity, and digital security hygiene.",
    introduction:
      "Every academic scholar and modern professional benefits from disciplined command over everyday computing environments, quantitative spreadsheets, and clear digital documentation.",
    overview:
      "Note: Proposed IT Training foundational track; schedules and prerequisites remain fully configurable through the institutional CMS.",
    skills_covered: [
      "File architecture & operating-system fluency",
      "Quantitative spreadsheets & structured data tables",
      "Clear technical & academic document formatting",
      "Account security, backups & digital hygiene",
    ],
    learning_outcomes: [
      "Organize digital research, data spreadsheets, and formal documents cleanly",
      "Present quantitative and written findings with professional visual restraint",
      "Maintain strong personal cybersecurity and cloud collaboration habits",
    ],
    duration: "To be announced upon cohort confirmation",
    prerequisites:
      "Foundational computer literacy; cohort prerequisites confirmed prior to enrollment",
    eligibility:
      "Open to students, graduates, and motivated learners upon track confirmation",
    instructor_name: "",
    instructor: null,
    modules: [
      { id: 22, module_number: "01", title: "Computing Environment & Digital Hygiene", summary: "System organization, cloud workflows, and security fundamentals.", topics: ["File taxonomy", "Password & 2FA hygiene", "Backup discipline"], order: 1 },
      { id: 23, module_number: "02", title: "Quantitative Spreadsheets", summary: "Formulas, clean table design, and accurate data summarization.", topics: ["Structured tables", "Core analytical functions", "Honest data charts"], order: 2 },
      { id: 24, module_number: "03", title: "Professional Documentation & Presentations", summary: "Typographic document structure and clear slide architecture.", topics: ["Styles & hierarchy", "Visual restraint", "Collaborative review"], order: 3 },
    ],
    image_url: "/images/course-prof-it.jpg",
    is_featured: false,
    seo_title: "Professional IT Skills Track — IT Training | Cerebral Heights Dhaka",
    order: 8,
  },
];

export const MOCK_IT_CATEGORIES: ITCategory[] = [
  {
    id: 1,
    slug: "design",
    name: "Design",
    code: "DES-01",
    tagline:
      "Visual communication, typographic hierarchy, brand systems, and digital product interfaces.",
    description:
      "Structured studio tracks exploring foundational graphic design, Swiss grid composition, and human-centered UI/UX product design.",
    image_url: "/images/cit-design.jpg",
    course_count: 2,
    courses: MOCK_IT_COURSES.filter((c) => c.category_slug === "design"),
    order: 1,
  },
  {
    id: 2,
    slug: "development",
    name: "Development",
    code: "DEV-02",
    tagline:
      "Modern web engineering from semantic frontend interfaces to full-stack application architecture.",
    description:
      "Practical software construction focusing on clean HTML/CSS/TypeScript foundations, responsive systems, and backend integration.",
    image_url: "/images/cit-development.jpg",
    course_count: 1,
    courses: MOCK_IT_COURSES.filter((c) => c.category_slug === "development"),
    order: 2,
  },
  {
    id: 3,
    slug: "programming",
    name: "Programming",
    code: "PRG-03",
    tagline:
      "Computational thinking, data structures, algorithmic reasoning, and clean code craft.",
    description:
      "Language-agnostic logic paired with hands-on Python and modern programming workflows for students and aspiring developers.",
    image_url: "/images/cit-programming.jpg",
    course_count: 1,
    courses: MOCK_IT_COURSES.filter((c) => c.category_slug === "programming"),
    order: 3,
  },
  {
    id: 4,
    slug: "digital-media",
    name: "Digital Media",
    code: "MED-04",
    tagline:
      "Editorial video storytelling, motion graphics systems, and strategic digital communication.",
    description:
      "Practical creative production combining visual pacing, motion design principles, and measurable digital marketing literacy.",
    image_url: "/images/cit-media.jpg",
    course_count: 2,
    courses: MOCK_IT_COURSES.filter((c) => c.category_slug === "digital-media"),
    order: 4,
  },
  {
    id: 5,
    slug: "ai-emerging-tech",
    name: "AI and Emerging Technologies",
    code: "AIE-05",
    tagline:
      "Applied artificial intelligence literacy, prompt engineering rigor, and modern digital productivity.",
    description:
      "Demystifying contemporary AI systems and professional digital workflows with an emphasis on critical verification and practical utility.",
    image_url: "/images/cit-ai.jpg",
    course_count: 2,
    courses: MOCK_IT_COURSES.filter((c) => c.category_slug === "ai-emerging-tech"),
    order: 5,
  },
];

export const MOCK_STUDENT_PROJECTS: StudentProjectShowcase[] = [
  {
    id: 1,
    slug: "swiss-editorial-identity-study",
    course: 1,
    course_title: "Graphic Design",
    course_slug: "graphic-design",
    title: "Editorial Identity & Grid Monograph",
    discipline_label: "Visual Communication Capstone Brief",
    attribution_label: "Curriculum Capstone Brief (Awaiting Student Submissions)",
    summary:
      "Curriculum studio framework demonstrating multi-surface brand architecture, typographic rules, and print/digital grid consistency.",
    image_url: "/images/project-identity.jpg",
    external_url: "",
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    slug: "accessible-learning-portal-ui",
    course: 2,
    course_title: "UI/UX Design",
    course_slug: "ui-ux-design",
    title: "Academic Archive Interface Architecture",
    discipline_label: "UI/UX Product Design Brief",
    attribution_label: "Curriculum Capstone Brief (Awaiting Student Submissions)",
    summary:
      "Curriculum prototype framework exploring WCAG AAA contrast systems, responsive timetable legibility, and component token documentation.",
    image_url: "/images/project-uiux.jpg",
    external_url: "",
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    slug: "full-stack-curriculum-api",
    course: 3,
    course_title: "Web Development",
    course_slug: "web-development",
    title: "REST-Connected Web Application Study",
    discipline_label: "Web Engineering Capstone Brief",
    attribution_label: "Curriculum Capstone Brief (Awaiting Student Submissions)",
    summary:
      "Curriculum engineering brief illustrating semantic TypeScript components integrated with structured backend APIs.",
    image_url: "/images/project-webdev.jpg",
    external_url: "",
    is_placeholder: true,
    order: 3,
  },
];

export const MOCK_IT_TRAINING_OVERVIEW: CreativeITOverview = {
  division: "IT Training",
  headline: "Create. Innovate. Build Your Future.",
  catalog_notice:
    "Course categories and syllabus frameworks below represent Cerebral Heights' editable IT Training curriculum architecture. Individual cohorts open upon official institutional confirmation.",
  categories: MOCK_IT_CATEGORIES,
  courses: MOCK_IT_COURSES,
  projects: MOCK_STUDENT_PROJECTS,
};

export const MOCK_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Focused Academic Study Environment",
    caption: "Structured desk layout prepared for small-group analytical instruction.",
    category: "classrooms",
    category_display: "Classrooms",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "wide",
    image_url: "/images/gallery-classroom.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    title: "Mathematical & Scientific Derivation",
    caption: "First-principles problem walkthroughs across core STEM syllabi.",
    category: "teaching",
    category_display: "Teaching Activities",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "portrait",
    image_url: "/images/gallery-teaching.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    title: "IT Training Digital Workstation",
    caption: "Minimalist workstation environment for design, code, and digital craft.",
    category: "it_training",
    category_display: "IT Training Sessions",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "square",
    image_url: "/images/gallery-it-lab.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 3,
  },
  {
    id: 4,
    title: "Design Grid & Layout Review",
    caption: "Collaborative studio critique focusing on typography and structural clarity.",
    category: "student_projects",
    category_display: "Student Projects",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "portrait",
    image_url: "/images/gallery-projects.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 4,
  },
  {
    id: 5,
    title: "Academic & Creative Seminar Session",
    caption: "Cross-disciplinary discussion connecting analytical study and modern tools.",
    category: "workshops",
    category_display: "Workshops",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "wide",
    image_url: "/images/gallery-workshop.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 5,
  },
  {
    id: 6,
    title: "Rasulpur R/A Learning Space",
    caption: "Quiet architectural study atmosphere in Dhonia, Dhaka.",
    category: "campus",
    category_display: "Campus Environment",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "square",
    image_url: "/images/gallery-campus.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 6,
  },
  {
    id: 7,
    title: "Academic Consultation & Orientation",
    caption: "Welcoming families and learners for structured academic placement dialogues.",
    category: "events",
    category_display: "Events",
    media_type: "image",
    media_type_display: "Photography",
    aspect_ratio: "wide",
    image_url: "/images/gallery-event.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 7,
  },
  {
    id: 8,
    title: "Inside Cerebral Heights — Visual Overview",
    caption: "Institutional video showcase slot replaceable via Django Admin with official campus footage.",
    category: "campus",
    category_display: "Campus Environment",
    media_type: "video",
    media_type_display: "Video Feature",
    aspect_ratio: "wide",
    image_url: "/images/hero-architecture.jpg",
    video_url: "",
    recorded_label: "Rasulpur R/A, Dhonia, Dhaka (Editorial Reference — Replaceable in CMS)",
    is_placeholder: true,
    order: 8,
  },
];

export const MOCK_EVENTS: CampusEvent[] = [
  {
    id: 1,
    slug: "academic-diagnostic-orientation",
    title: "Academic Syllabus & Placement Consultation",
    event_type: "seminar",
    event_type_display: "Academic Seminar",
    division: "academic",
    division_display: "Academic Education",
    date_label: "By Appointment — Saturday to Thursday",
    venue: "Cerebral Heights, Rasulpur R/A, Dhonia, Dhaka",
    summary:
      "One-on-one academic syllabus review for Class 4–10, IGCSE, O Level, and A Level families at our Dhonia campus.",
    description:
      "One-on-one academic syllabus review for Class 4–10, IGCSE, O Level, and A Level families at our Dhonia campus.",
    image_url: "/images/gallery-event.jpg",
    is_upcoming: true,
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    slug: "it-training-open-curriculum-briefing",
    title: "IT Training Curriculum & Skills Orientation",
    event_type: "workshop",
    event_type_display: "Skill Workshop",
    division: "creative_it",
    division_display: "IT Training",
    date_label: "Upcoming Session — Date Announced Upon Confirmation",
    venue: "Cerebral Heights, Rasulpur R/A, Dhonia, Dhaka",
    summary:
      "Introductory briefing exploring design, web development, programming, and responsible AI learning pathways.",
    description:
      "Introductory briefing exploring design, web development, programming, and responsible AI learning pathways.",
    image_url: "/images/gallery-workshop.jpg",
    is_upcoming: true,
    is_placeholder: true,
    order: 2,
  },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    slug: "board-and-international-examination-archive",
    title: "Board & International Examination Archive",
    category: "exam_result",
    category_display: "Examination Milestone",
    division: "academic",
    division_display: "Academic Education",
    year_label: "Archive Framework",
    recipient_label: "Academic Candidates (IGCSE, O Levels, A Levels & SSC)",
    summary:
      "Dedicated registry for verified examination distinctions. Cerebral Heights publishes individual candidate results only after official board verification and family consent.",
    details:
      "Dedicated registry for verified examination distinctions. Cerebral Heights publishes individual candidate results only after official board verification and family consent.",
    image_url: "/images/program-alevels.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    slug: "student-academic-progression-records",
    title: "Longitudinal Academic Progression Stories",
    category: "success_story",
    category_display: "Student Progression",
    division: "academic",
    division_display: "Academic Education",
    year_label: "~7 Years Practice",
    recipient_label: "Primary through Pre-University Learners",
    summary:
      "Documenting verified student journeys across foundational mathematics, sciences, and languages—curated without exaggerated claims.",
    details:
      "Documenting verified student journeys across foundational mathematics, sciences, and languages—curated without exaggerated claims.",
    image_url: "/images/academic-study.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    slug: "it-training-capstone-archive",
    title: "IT Training Capstone & Portfolio Registry",
    category: "it_project",
    category_display: "IT Training Project",
    division: "creative_it",
    division_display: "IT Training",
    year_label: "Upcoming Cohort Archive",
    recipient_label: "IT Training Participants",
    summary:
      "Repository reserved for verified design systems, software builds, and digital media capstones produced in confirmed IT Training cohorts.",
    details:
      "Repository reserved for verified design systems, software builds, and digital media capstones produced in confirmed IT Training cohorts.",
    image_url: "/images/creative-studio.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 3,
  },
  {
    id: 4,
    slug: "competency-and-certification-milestones",
    title: "Verified Certifications & Academic Recognition",
    category: "certification",
    category_display: "Certification & Competency",
    division: "institution",
    division_display: "Institutional",
    year_label: "Institutional Registry",
    recipient_label: "Verified Scholars & Alumni",
    summary:
      "Structured archive for externally verified academic awards, olympiad participations, and technical certifications.",
    details:
      "Structured archive for externally verified academic awards, olympiad participations, and technical certifications.",
    image_url: "/images/campus-library.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 4,
  },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author_name: "Parent Reflection Slot (Awaiting Verified Consent)",
    role_category: "parent",
    role_category_display: "Parent / Guardian",
    role_detail: "Parent / Guardian — Academic Division, Dhonia, Dhaka",
    quote:
      "Reserved for a verified parent reflection on academic progress, conceptual teaching, and communication at Cerebral Heights. Managed directly in Django Admin once written permission is recorded.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    author_name: "Academic Learner Reflection Slot (Awaiting Verified Consent)",
    role_category: "academic_student",
    role_category_display: "Academic Student",
    role_detail: "Secondary / International Curriculum Learner",
    quote:
      "Reserved for an authentic student perspective on Mathematics, Science, and language preparation across school, IGCSE, O Level, or A Level study.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    author_name: "IT Training Learner Reflection Slot (Awaiting Verified Consent)",
    role_category: "creative_it_student",
    role_category_display: "IT Training Learner",
    role_detail: "IT Training Participant",
    quote:
      "Reserved for verified participant feedback once upcoming IT Training cohorts conclude and publication consent is granted.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 3,
  },
  {
    id: 4,
    author_name: "Alumni Perspective Slot (Awaiting Verified Consent)",
    role_category: "alumni",
    role_category_display: "Alumni",
    role_detail: "Cerebral Heights Alumnus / Alumna",
    quote:
      "Reserved for verified alumni reflections connecting foundational academic discipline at Cerebral Heights with university and career growth.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 4,
  },
];
