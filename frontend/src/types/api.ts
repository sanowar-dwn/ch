export interface SiteConfiguration {
  institution_name: string;
  tagline: string;
  institutional_intro: string;
  experience_statement: string;
  logo_on_light_url: string;
  logo_on_dark_url: string;
  address: string;
  city: string;
  country: string;
  phone_primary: string;
  phone_secondary: string;
  whatsapp_number: string;
  email_primary: string;
  email_admissions: string;
  opening_hours: string;
  google_maps_embed_url: string;
  google_maps_link: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
  youtube_url: string;
  default_seo_title: string;
  default_seo_description: string;
  og_image_url: string;
  ga4_measurement_id: string;
  meta_pixel_id: string;
  google_site_verification: string;
  updated_at: string;
}

export interface ApproachPillar {
  id: number;
  index_label: string;
  title: string;
  description: string;
  division_focus: string;
  order: number;
}

export interface HomepageContent {
  hero_eyebrow: string;
  hero_headline: string;
  hero_supporting_copy: string;
  hero_academic_summary: string;
  hero_academic_cta: string;
  hero_creative_it_summary: string;
  hero_creative_it_cta: string;
  hero_image_url: string;
  hero_image_caption: string;
  intro_headline: string;
  intro_lead: string;
  intro_body: string;
  intro_primary_image_url: string;
  intro_secondary_image_url: string;
  divisions_headline: string;
  creative_it_headline: string;
  creative_it_subcopy: string;
  approach_headline: string;
  approach_intro: string;
  approach_pillars: ApproachPillar[];
  admission_cta_headline: string;
  admission_cta_subcopy: string;
  updated_at: string;
}

export interface AboutPageContent {
  headline: string;
  subheadline: string;
  our_story: string;
  mission: string;
  vision: string;
  educational_philosophy: string;
  our_approach: string;
  institutional_history: string;
  campus_introduction: string;
  image_url: string;
  approach_pillars: ApproachPillar[];
  updated_at: string;
}

export interface Announcement {
  id: number;
  title: string;
  message: string;
  link_label: string;
  link_url: string;
  order: number;
}

export interface Subject {
  id: number;
  name: string;
  slug: string;
  code: string;
  short_description: string;
  overview: string;
  order: number;
}

export interface ProgramHighlight {
  id: number;
  title: string;
  description: string;
  order: number;
}

export interface AcademicProgram {
  id: number;
  title: string;
  slug: string;
  tier: "primary" | "junior" | "secondary" | "international";
  tier_display: string;
  grade_label: string;
  curriculum_framework: string;
  tagline: string;
  short_summary: string;
  overview?: string;
  teaching_methodology?: string;
  assessment_approach?: string;
  learning_focus: string[];
  subjects: Subject[];
  highlights?: ProgramHighlight[];
  image_url: string;
  seo_title?: string;
  seo_description?: string;
  order: number;
}

export interface AcademicsOverview {
  division: string;
  headline: string;
  programs: AcademicProgram[];
  subjects: Subject[];
}

export interface Specialization {
  id: number;
  name: string;
  slug: string;
  division: "academic" | "creative_it" | "both";
  order: number;
}

export interface FacultyMember {
  id: number;
  name: string;
  slug: string;
  profile_type: "academic" | "international" | "creative_it" | "trainer";
  profile_type_display: string;
  division: "academic" | "creative_it" | "both";
  division_display: string;
  designation: string;
  subject_or_specialization: string;
  specializations: Specialization[];
  qualification: string;
  biography: string;
  photo_url: string;
  is_placeholder: boolean;
  is_featured: boolean;
  order: number;
}

export interface CourseModule {
  id: number;
  module_number: string;
  title: string;
  summary: string;
  topics: string[];
  order: number;
}

export interface ITCourse {
  id: number;
  title: string;
  slug: string;
  category: number;
  category_name: string;
  category_slug: string;
  availability_status: "enquiring" | "upcoming" | "confirmed";
  availability_display: string;
  tagline: string;
  short_description: string;
  introduction?: string;
  overview?: string;
  skills_covered: string[];
  learning_outcomes: string[];
  duration: string;
  prerequisites: string;
  eligibility: string;
  instructor_name: string;
  instructor?: FacultyMember | null;
  modules?: CourseModule[];
  image_url: string;
  is_featured: boolean;
  seo_title?: string;
  seo_description?: string;
  order: number;
}

export interface ITCategory {
  id: number;
  name: string;
  slug: string;
  code: string;
  tagline: string;
  description: string;
  image_url: string;
  course_count: number;
  courses: ITCourse[];
  order: number;
}

export interface StudentProjectShowcase {
  id: number;
  title: string;
  slug: string;
  course: number | null;
  course_title: string;
  course_slug: string;
  discipline_label: string;
  attribution_label: string;
  summary: string;
  image_url: string;
  external_url: string;
  is_placeholder: boolean;
  order: number;
}

export interface CreativeITOverview {
  division: string;
  headline: string;
  catalog_notice: string;
  categories: ITCategory[];
  courses: ITCourse[];
  projects: StudentProjectShowcase[];
}

export interface Achievement {
  id: number;
  title: string;
  slug: string;
  category: "exam_result" | "success_story" | "it_project" | "certification" | "recognition";
  category_display: string;
  division: "academic" | "creative_it" | "institution";
  division_display: string;
  year_label: string;
  recipient_label: string;
  summary: string;
  details: string;
  image_url: string;
  is_verified: boolean;
  is_placeholder: boolean;
  order: number;
}

export interface Testimonial {
  id: number;
  author_name: string;
  role_category: "parent" | "academic_student" | "creative_it_student" | "alumni";
  role_category_display: string;
  role_detail: string;
  quote: string;
  photo_url: string;
  is_verified: boolean;
  is_placeholder: boolean;
  order: number;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption: string;
  category:
    | "classrooms"
    | "teaching"
    | "it_training"
    | "student_projects"
    | "events"
    | "workshops"
    | "campus";
  category_display: string;
  media_type: "image" | "video";
  media_type_display: string;
  aspect_ratio: "wide" | "portrait" | "square";
  image_url: string;
  video_url: string;
  recorded_label: string;
  is_placeholder: boolean;
  order: number;
}

export interface CampusEvent {
  id: number;
  title: string;
  slug: string;
  event_type: "event" | "workshop" | "seminar" | "showcase";
  event_type_display: string;
  division: "academic" | "creative_it" | "both";
  division_display: string;
  date_label: string;
  venue: string;
  summary: string;
  description: string;
  image_url: string;
  is_upcoming: boolean;
  is_placeholder: boolean;
  order: number;
}

export interface AdmissionEnquiryPayload {
  division: "academic" | "creative_it";
  student_name: string;
  guardian_name?: string;
  phone: string;
  email?: string;
  current_background: string;
  academic_program?: number | null;
  it_course?: number | null;
  desired_program: string;
  subject_or_course?: string;
  message?: string;
  source_page?: string;
  website_url?: string;
}

export interface AdmissionEnquiryResponse {
  status: string;
  reference_code: string;
  division: string;
  desired_program: string;
  message: string;
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  department: "general" | "academic" | "creative_it" | "campus";
  subject: string;
  message: string;
  website_url?: string;
}
