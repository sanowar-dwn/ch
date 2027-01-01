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
    "Cerebral Heights is an educational center in Rasulpur R/A, Dhonia, Dhaka offering academic classes (Class 4–10, IGCSE, O Levels & A Levels) and practical IT training.",
  experience_statement:
    "Around seven years of teaching in Dhaka, Bangladesh.",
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
      "Admissions and enquiries are open at our Rasulpur R/A, Dhonia campus for Class 4–10, IGCSE, O & A Levels, and upcoming IT training courses.",
    link_label: "Enquire Now",
    link_url: "/admissions",
    order: 1,
  },
];

export const MOCK_APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 1,
    index_label: "01",
    title: "Learning by Understanding",
    division_focus: "Academic & IT Training",
    description:
      "We start by making sure students understand why something works before moving on to exam questions or hands-on practice.",
    order: 1,
  },
  {
    id: 2,
    index_label: "02",
    title: "Hands-On Skills",
    division_focus: "IT Training",
    description:
      "Digital skills are built through steady, real project work in design, coding, and media.",
    order: 2,
  },
  {
    id: 3,
    index_label: "03",
    title: "Personal Growth",
    division_focus: "Core Value",
    description:
      "Every student has different strengths and gaps. We adjust our teaching to help each learner build real confidence.",
    order: 3,
  },
  {
    id: 4,
    index_label: "04",
    title: "Creative Thinking",
    division_focus: "Both Divisions",
    description:
      "Clear logic and creative ideas work together—whether writing an essay, solving a physics problem, or designing a website.",
    order: 4,
  },
  {
    id: 5,
    index_label: "05",
    title: "Strong Study Habits",
    division_focus: "Academic Education",
    description:
      "Regular practice, clear lesson plans, and honest feedback prepare students well for school and board exams.",
    order: 5,
  },
  {
    id: 6,
    index_label: "06",
    title: "Modern Tools & Opportunities",
    division_focus: "Future Skills",
    description:
      "Teaching computing and digital skills alongside school subjects helps students get ready for modern jobs and higher study.",
    order: 6,
  },
];

export const MOCK_HOMEPAGE_CONTENT: HomepageContent = {
  hero_eyebrow: "RASULPUR R/A, DHONIA, DHAKA · ACADEMICS & IT TRAINING",
  hero_headline: "Where Knowledge Meets Creativity.",
  hero_supporting_copy:
    "Strong school foundations and practical skills for the future.",
  hero_academic_summary:
    "From school classes to international exams.",
  hero_academic_cta: "Explore Academics",
  hero_creative_it_summary:
    "Practical digital and tech skills for real work.",
  hero_creative_it_cta: "Explore IT Training",
  hero_image_url: "/images/hero-architecture.jpg",
  hero_image_caption:
    "CEREBRAL HEIGHTS — LEARNING SPACE, DHAKA",
  intro_headline: "Education Beyond Boundaries.",
  intro_lead:
    "For around seven years in Dhaka, Cerebral Heights has brought strong school teaching and practical IT training together under one roof.",
  intro_body:
    "Core school subjects build clear thinking and steady study habits. Practical IT training turns that thinking into useful design, coding, and digital skills. Instead of keeping them separate, we bring both together in one learning space.",
  intro_primary_image_url: "/images/academic-study.jpg",
  intro_secondary_image_url: "/images/creative-studio.jpg",
  divisions_headline: "Two Programs. One Clear Standard.",
  creative_it_headline: "Create. Innovate. Build Your Future.",
  creative_it_subcopy:
    "Our IT Training program covers design, web development, programming, digital media, and AI. Courses are updated here as batches open.",
  approach_headline: "Clear Teaching Over Memorizing.",
  approach_intro:
    "Whether preparing for board exams or learning a digital skill, we focus on clear understanding, regular practice, and steady progress.",
  approach_pillars: MOCK_APPROACH_PILLARS,
  admission_cta_headline: "Your Next Chapter Starts Here.",
  admission_cta_subcopy:
    "Get in touch with our team in Rasulpur R/A, Dhonia, Dhaka to ask about academic classes or upcoming IT training courses.",
  updated_at: NOW_ISO,
};

export const MOCK_ABOUT_CONTENT: AboutPageContent = {
  headline: "Built for Clear Thinking and Practical Skills.",
  subheadline:
    "Based in Rasulpur R/A, Dhonia, Dhaka, Cerebral Heights combines around seven years of teaching experience with practical IT and digital skills training.",
  our_story:
    "Cerebral Heights started in Dhaka with a simple goal: teach core subjects clearly so students truly understand Mathematics, Science, English, and Bangla instead of just memorizing them.\n\nOver around seven years of teaching school and international-curriculum students, we saw another need: good grades alone are only half the picture. Our IT Training program extends what we do into practical design, coding, and digital skills.",
  mission:
    "To help students think clearly through strong academic teaching from primary school to international exams, while teaching practical tech and creative skills.",
  vision:
    "To be a trusted place in Dhaka where strong school learning and modern IT skills support each other.",
  educational_philosophy:
    "Real skill starts with the basics. In school subjects, that means understanding why a formula or rule works before practicing exam papers. In IT Training, that means learning design and logic—not just memorizing buttons in a program.",
  our_approach:
    "Our teaching combines clear lesson plans, fixing basic gaps early, open discussion, and hands-on practice for IT courses.",
  institutional_history:
    "With around seven years of teaching families in Dhonia and nearby areas of Dhaka, Cerebral Heights continues to grow—adding practical IT training alongside our core school and international classes.",
  campus_introduction:
    "Located at Rasulpur R/A, Dhonia, Dhaka, Bangladesh, our campus is set up for quiet study, small-group teaching, and hands-on IT classes.",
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
      "Numbers, algebra, geometry, calculus, and problem solving.",
    overview:
      "Step-by-step progress from basic math in primary school to pure math, mechanics, and statistics for IGCSE, O Levels, and A Levels.",
    order: 1,
  },
  {
    id: 2,
    name: "Physics",
    slug: "physics",
    code: "PHYS",
    short_description:
      "Motion, waves, electricity, forces, and how the physical world works.",
    overview:
      "Focuses on understanding laws, drawing clear diagrams, and solving problems step by step for school and international exams.",
    order: 2,
  },
  {
    id: 3,
    name: "Chemistry",
    slug: "chemistry",
    code: "CHEM",
    short_description:
      "Atoms, bonding, reactions, energy changes, and organic chemistry.",
    overview:
      "Helps students understand why reactions happen instead of memorizing equations one by one.",
    order: 3,
  },
  {
    id: 4,
    name: "Biology",
    slug: "biology",
    code: "BIOL",
    short_description:
      "Cells, body systems, genetics, ecology, and reading scientific data.",
    overview:
      "Connects how living things work with the exact terms needed for national and international exams.",
    order: 4,
  },
  {
    id: 5,
    name: "English",
    slug: "english",
    code: "ENGL",
    short_description:
      "Reading, grammar, clear writing, and confident communication.",
    overview:
      "Builds stronger comprehension, vocabulary, and essay writing for school and international exams.",
    order: 5,
  },
  {
    id: 6,
    name: "Bangla",
    slug: "bangla",
    code: "BNGL",
    short_description:
      "Reading, grammar, essays, and strong everyday language skills.",
    overview:
      "Strengthens comprehension, grammar, formal writing, and exam preparation for school classes.",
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
      "Building strong reading, math, and study habits early.",
    short_summary:
      "Core classes for Class 4 and Class 5 focused on math basics, English and Bangla reading and writing, and everyday science.",
    overview:
      "Our Primary program builds the study habits students need for later classes. Instead of rushing through worksheets, lessons make sure young learners clearly understand Math, English, Bangla, and basic science.",
    teaching_methodology:
      "Clear explanations, step-by-step examples, reading practice, and patient help with core math and grammar.",
    assessment_approach:
      "Short, low-stress checks and chapter reviews to spot confusion early.",
    learning_focus: [
      "Number basics, fractions, simple geometry, and word problems",
      "Reading, clear sentences, and neat writing in English & Bangla",
      "Basic science words and organized notes",
    ],
    subjects: subjectByName(["Mathematics", "English", "Bangla"]),
    highlights: [
      { id: 1, title: "Clear Math Basics", description: "Understanding numbers well before memorizing formulas.", order: 1 },
      { id: 2, title: "English & Bangla", description: "Balanced reading and writing practice in both languages.", order: 2 },
      { id: 3, title: "Study Habits", description: "Helping young students keep neat notes and revise regularly.", order: 3 },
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
      "Moving smoothly from basics to algebra, science, and structured writing.",
    short_summary:
      "Guided classes for Class 6, 7, and 8 covering Mathematics, Science, English, and Bangla.",
    overview:
      "Junior classes are where students shift from simple arithmetic to algebra, science, and longer essays. We guide them step by step so no hidden gaps follow them into senior classes.",
    teaching_methodology:
      "Clear explanations followed by worked examples, open questions, and steady practice sets.",
    assessment_approach:
      "Chapter-end reviews with clear written feedback on method and accuracy.",
    learning_focus: [
      "Algebra, ratios, and core geometry",
      "Basics of Physics, Chemistry, and Biology",
      "Clear paragraphs, grammar, and reading comprehension",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 4, title: "Algebra Basics", description: "Smooth shift from everyday arithmetic to algebra.", order: 1 },
      { id: 5, title: "Core Sciences", description: "Early clarity in Physics, Chemistry, and Biology.", order: 2 },
      { id: 6, title: "Clear Writing", description: "Guided essay and comprehension practice in English and Bangla.", order: 3 },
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
      "Solid understanding and steady exam prep for Class 9 and 10.",
    short_summary:
      "Complete subject support for Class 9 and 10 in Math, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "Class 9 and 10 bring heavier syllabi and tougher exams. We balance full syllabus coverage with clear explanations so students can handle new and tricky exam questions calmly.",
    teaching_methodology:
      "Planned chapter coverage, clear science derivations, step-by-step math practice, and structured answer writing.",
    assessment_approach:
      "Timed chapter tests, full reviews, and clear feedback on written answers.",
    learning_focus: [
      "Complete coverage of secondary Math, trigonometry, and geometry",
      "Clear problem solving in Physics, Chemistry, and Biology",
      "Exam-ready writing in English and Bangla",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 7, title: "Clear Science Basics", description: "Understanding the rules behind every formula.", order: 1 },
      { id: 8, title: "Exam Practice", description: "Clean diagrams, clear steps, and good time management.", order: 2 },
      { id: 9, title: "Regular Revision", description: "Steady review cycles to avoid last-minute cramming.", order: 3 },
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
      "Focused prep for Cambridge and Edexcel IGCSE exams.",
    short_summary:
      "IGCSE classes in Mathematics, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "IGCSE exams test how well students apply what they know, not just what they memorize. Our lessons follow current syllabus goals, question words, and past-paper patterns closely.",
    teaching_methodology:
      "Syllabus-focused lessons, breaking down exam questions, past-paper practice, and clear scientific writing.",
    assessment_approach:
      "Mark-scheme-based topic tests and timed mock papers with clear feedback.",
    learning_focus: [
      "Applying math and science ideas to new exam problems",
      "Understanding exam question words and data questions",
      "Clear, concise answers that match grading standards",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 10, title: "Syllabus Focus", description: "Every lesson matches official exam topics.", order: 1 },
      { id: 11, title: "Problem Solving", description: "Practice working through multi-step questions calmly.", order: 2 },
      { id: 12, title: "Mark-Scheme Clarity", description: "Learning exact terms and clear working steps.", order: 3 },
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
      "Clear teaching and steady exam practice for O Level students.",
    short_summary:
      "Dedicated O Level classes in Mathematics, Physics, Chemistry, Biology, English, and Bangla.",
    overview:
      "O Level students need solid theory and calm practice under exam timing. We cover every topic thoroughly before guiding students through past papers and common mistakes.",
    teaching_methodology:
      "Clear topic explanations, topical past papers, mistake tracking, and extra help on harder chapters.",
    assessment_approach:
      "Topic tests leading up to full timed papers under exam conditions.",
    learning_focus: [
      "Strong command of O Level Math and Sciences",
      "Clear reading, comprehension, and writing in English & Bangla",
      "Spotting repeat mistakes and managing exam time",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla"]),
    highlights: [
      { id: 13, title: "Full Topic Coverage", description: "Understand each topic well before drilling past papers.", order: 1 },
      { id: 14, title: "Fixing Mistakes", description: "Finding repeat errors and correcting them early.", order: 2 },
      { id: 15, title: "All Core Subjects", description: "Steady support across both science and language subjects.", order: 3 },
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
      "University-ready teaching in Math, Sciences, and English.",
    short_summary:
      "AS and A2 classes helping students master advanced Mathematics, Physics, Chemistry, Biology, and English.",
    overview:
      "Moving from O Levels or IGCSE to AS and A2 Levels takes stronger problem-solving skills and independent study. We guide A Level students through clear derivations, mixed-topic questions, and steady exam preparation.",
    teaching_methodology:
      "In-depth lessons, mixed-topic problem sets, clear proofs, and focused paper strategy for AS and A2.",
    assessment_approach:
      "Timed unit tests, review papers, and detailed feedback on accuracy and clarity.",
    learning_focus: [
      "Calculus, mechanics, statistics, and clear math proofs",
      "Strong command of AS/A2 Physics, Chemistry, and Biology",
      "Clear critical reading and academic writing",
    ],
    subjects: subjectByName(["Mathematics", "Physics", "Chemistry", "Biology", "English"]),
    highlights: [
      { id: 16, title: "AS to A2 Path", description: "Smooth step from AS basics to full A2 exams.", order: 1 },
      { id: 17, title: "University Readiness", description: "Building independent study habits needed after school.", order: 2 },
      { id: 18, title: "Strong Math & Science", description: "Clear problem solving across math and science papers.", order: 3 },
    ],
    image_url: "/images/program-alevels.jpg",
    seo_title: "A Levels — GCE Advanced Level (AS & A2) | Cerebral Heights Dhaka",
    order: 6,
  },
];

export const MOCK_ACADEMICS_OVERVIEW: AcademicsOverview = {
  division: "Academic Education",
  headline: "Strong Foundations From Primary Classes to International Exams.",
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
    slug: "tanvir-ahmed-mathematics-physics",
    name: "Tanvir Ahmed",
    profile_type: "academic",
    profile_type_display: "Academic Faculty",
    division: "academic",
    division_display: "Academic Education",
    designation: "Senior Faculty — Mathematics & Physics",
    subject_or_specialization: "Mathematics & Physics",
    specializations: specByNames(["Mathematics", "Physics"]),
    qualification: "M.Sc. in Applied Physics & Mathematics",
    biography:
      "Teaches secondary, IGCSE, and O/A Level Mathematics and Physics with a focus on step-by-step problem solving and clear conceptual foundations.",
    photo_url: "/images/faculty-academic-stem.jpg",
    is_placeholder: false,
    is_featured: true,
    order: 1,
  },
  {
    id: 2,
    slug: "nusrat-jahan-international-sciences",
    name: "Nusrat Jahan",
    profile_type: "international",
    profile_type_display: "International Faculty",
    division: "academic",
    division_display: "Academic Education",
    designation: "Lead Faculty — IGCSE, O & A Level Sciences",
    subject_or_specialization: "Chemistry & Biology (IGCSE / O / A Levels)",
    specializations: specByNames(["Chemistry", "Biology", "IGCSE, O & A Levels"]),
    qualification: "M.Sc. in Biochemistry · Cambridge & Edexcel Specialist",
    biography:
      "Guides Cambridge and Pearson Edexcel students across Chemistry and Biology through visual explanations, structured lab concepts, and past-paper mastery.",
    photo_url: "/images/faculty-international.jpg",
    is_placeholder: false,
    is_featured: true,
    order: 2,
  },
  {
    id: 3,
    slug: "farhana-rahman-languages",
    name: "Farhana Rahman",
    profile_type: "academic",
    profile_type_display: "Academic Faculty",
    division: "academic",
    division_display: "Academic Education",
    designation: "Faculty — English & Bangla Languages",
    subject_or_specialization: "English Language & Bangla",
    specializations: specByNames(["English & Bangla"]),
    qualification: "M.A. in English Literature & Language Studies",
    biography:
      "Focuses on reading comprehension, grammatical precision, and confident analytical writing across Class 4–10 and international language syllabi.",
    photo_url: "/images/faculty-languages.jpg",
    is_placeholder: false,
    is_featured: true,
    order: 3,
  },
  {
    id: 4,
    slug: "rafiqul-islam-design-uiux",
    name: "Rafiqul Islam",
    profile_type: "creative_it",
    profile_type_display: "IT Instructor",
    division: "creative_it",
    division_display: "IT Training",
    designation: "Lead Instructor — Graphic & UI/UX Design",
    subject_or_specialization: "Graphic Design, Brand Systems & UI/UX",
    specializations: specByNames(["Visual & UI/UX Design"]),
    qualification: "Senior Product & Brand Designer",
    biography:
      "Leads hands-on studio sessions in visual communication, typography, brand identity systems, and modern user interface design.",
    photo_url: "/images/faculty-design.jpg",
    is_placeholder: false,
    is_featured: true,
    order: 4,
  },
  {
    id: 5,
    slug: "mahmudul-hasan-web-programming",
    name: "Mahmudul Hasan",
    profile_type: "trainer",
    profile_type_display: "IT Trainer",
    division: "creative_it",
    division_display: "IT Training",
    designation: "Lead Trainer — Web Development, Programming & AI",
    subject_or_specialization: "Web Development, Programming & Applied AI",
    specializations: specByNames(["Web & Software Engineering", "Digital Media & AI Workflows"]),
    qualification: "Full-Stack Software Engineer & Technical Educator",
    biography:
      "Mentors learners in modern full-stack web development, core programming logic, and practical AI workflows through real project builds.",
    photo_url: "/images/faculty-engineering.jpg",
    is_placeholder: false,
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Typography, layouts, brand design, and graphics for print and digital.",
    short_description:
      "Planned course covering layout, color, typography, brand design, and everyday design tools.",
    introduction:
      "Graphic Design teaches how to communicate clearly through visuals—using type, spacing, balance, and contrast for both print and screen.",
    overview:
      "Note: This course is planned and not open yet. You can register interest to hear when a batch starts.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Planning, wireframing, and designing clean websites and apps.",
    short_description:
      "Planned course covering user research basics, wireframes, layout systems, and prototypes.",
    introduction:
      "UI/UX Design teaches how digital products are organized and designed so they are easy to use on both phones and computers.",
    overview:
      "Note: This course is planned and can be updated anytime. Register interest to hear when a batch is confirmed.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "HTML, CSS, JavaScript, TypeScript, and building modern websites.",
    short_description:
      "Planned course focused on building fast, responsive websites and web apps.",
    introduction:
      "Web Development covers the core skills behind modern websites—from clean HTML and CSS layouts to interactive web apps.",
    overview:
      "Note: This course is planned and waiting for batch dates. You can register early interest below.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Logic, problem solving, and coding basics with Python.",
    short_description:
      "Planned course building strong coding logic, core data structures, and clean habits.",
    introduction:
      "The Programming course teaches how to break problems into clear steps and solve them with code.",
    overview:
      "Note: This course is planned; dates and schedules will be shared once confirmed.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Audience research, content, SEO, and reading campaign results.",
    short_description:
      "Planned course covering search basics, clear content, online ads, and tracking results.",
    introduction:
      "Digital Marketing focuses on clear messaging, knowing your audience, and measuring what works.",
    overview:
      "Note: This course is planned and updated as batches open. Register interest for future updates.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Editing videos, clean audio, text animation, and visual pacing.",
    short_description:
      "Planned course covering video editing, sound sync, and simple motion graphics.",
    introduction:
      "Good video comes from clear pacing, clean sound, and simple visual movement.",
    overview:
      "Note: This course is planned; batch dates will be announced when confirmed.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "AI basics, practical workflows, fact-checking, and safe use.",
    short_description:
      "Planned course showing how AI tools work, how to use them well, and how to check their output.",
    introduction:
      "Using AI well means knowing what it gets right, where it makes mistakes, and how to double-check results for study or work.",
    overview:
      "Note: This course is planned. Register interest to hear when it opens.",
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
    availability_display: "Planned Course — Register Interest",
    tagline:
      "Everyday computer skills, documents, spreadsheets, and online safety.",
    short_description:
      "Planned course covering file organization, spreadsheets, clean documents, slides, and basic security.",
    introduction:
      "Every student and worker benefits from knowing how to manage files, build clear spreadsheets, and write clean documents.",
    overview:
      "Note: This course is planned; schedules will be shared when batches open.",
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
    "These course categories and outlines show our planned IT Training program. Batches open only after they are officially confirmed.",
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
    title: "Exam Results Archive",
    category: "exam_result",
    category_display: "Exam Results",
    division: "academic",
    division_display: "Academic Education",
    year_label: "Coming Soon",
    recipient_label: "IGCSE, O Levels, A Levels & SSC Students",
    summary:
      "A space for verified exam results. We only publish student results after official confirmation and family permission.",
    details:
      "A space for verified exam results. We only publish student results after official confirmation and family permission.",
    image_url: "/images/program-alevels.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    slug: "student-academic-progression-records",
    title: "Student Progress Stories",
    category: "success_story",
    category_display: "Student Progress",
    division: "academic",
    division_display: "Academic Education",
    year_label: "~7 Years Teaching",
    recipient_label: "Primary to A Level Students",
    summary:
      "Real student progress across math, science, and languages—shared honestly without exaggerated claims.",
    details:
      "Real student progress across math, science, and languages—shared honestly without exaggerated claims.",
    image_url: "/images/academic-study.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    slug: "it-training-capstone-archive",
    title: "IT Training Student Projects",
    category: "it_project",
    category_display: "IT Projects",
    division: "creative_it",
    division_display: "IT Training",
    year_label: "Upcoming Batches",
    recipient_label: "IT Training Students",
    summary:
      "Reserved for real design, web, and media projects built by students in confirmed IT Training batches.",
    details:
      "Reserved for real design, web, and media projects built by students in confirmed IT Training batches.",
    image_url: "/images/creative-studio.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 3,
  },
  {
    id: 4,
    slug: "competency-and-certification-milestones",
    title: "Certificates & Awards",
    category: "certification",
    category_display: "Certificates",
    division: "institution",
    division_display: "General",
    year_label: "Archive",
    recipient_label: "Students & Alumni",
    summary:
      "A place for verified awards, competitions, and tech certificates.",
    details:
      "A place for verified awards, competitions, and tech certificates.",
    image_url: "/images/campus-library.jpg",
    is_verified: false,
    is_placeholder: true,
    order: 4,
  },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author_name: "Parent Feedback (Coming Soon)",
    role_category: "parent",
    role_category_display: "Parent / Guardian",
    role_detail: "Parent — Dhonia, Dhaka",
    quote:
      "Reserved for a real parent review once written permission is given.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 1,
  },
  {
    id: 2,
    author_name: "Student Feedback (Coming Soon)",
    role_category: "academic_student",
    role_category_display: "Academic Student",
    role_detail: "School / O & A Level Student",
    quote:
      "Reserved for a real student review on Math, Science, and language classes at Cerebral Heights.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 2,
  },
  {
    id: 3,
    author_name: "IT Learner Feedback (Coming Soon)",
    role_category: "creative_it_student",
    role_category_display: "IT Training Learner",
    role_detail: "IT Training Student",
    quote:
      "Reserved for real feedback once our upcoming IT Training batches finish.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 3,
  },
  {
    id: 4,
    author_name: "Alumni Feedback (Coming Soon)",
    role_category: "alumni",
    role_category_display: "Alumni",
    role_detail: "Former Student",
    quote:
      "Reserved for a real story from a former student about how Cerebral Heights helped their studies and career.",
    photo_url: "",
    is_verified: false,
    is_placeholder: true,
    order: 4,
  },
];
