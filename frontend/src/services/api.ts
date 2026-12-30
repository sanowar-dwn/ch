import axios, { AxiosError } from "axios";
import type {
  AboutPageContent,
  AcademicProgram,
  AcademicsOverview,
  Achievement,
  AdmissionEnquiryPayload,
  AdmissionEnquiryResponse,
  Announcement,
  CampusEvent,
  ContactEnquiryPayload,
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
import {
  MOCK_ABOUT_CONTENT,
  MOCK_ACADEMIC_PROGRAMS,
  MOCK_ACADEMICS_OVERVIEW,
  MOCK_ACHIEVEMENTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_EVENTS,
  MOCK_FACULTY,
  MOCK_GALLERY,
  MOCK_HOMEPAGE_CONTENT,
  MOCK_IT_CATEGORIES,
  MOCK_IT_COURSES,
  MOCK_IT_TRAINING_OVERVIEW,
  MOCK_SITE_CONFIG,
  MOCK_SPECIALIZATIONS,
  MOCK_STUDENT_PROJECTS,
  MOCK_SUBJECTS,
  MOCK_TESTIMONIALS,
} from "./mockData";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Every API endpoint returns a JSON object or array. On static hosting with an SPA
// catch-all, a missing API route instead answers 200 with index.html, which axios
// hands back as a string. Reject it so it is handled as "server unavailable".
apiClient.interceptors.response.use((response) => {
  if (typeof response.data !== "object" || response.data === null) {
    throw new AxiosError(
      "The API returned an unexpected non-JSON response.",
      AxiosError.ERR_BAD_RESPONSE,
      response.config,
      response.request
    );
  }
  return response;
});

function isServerUnavailableError(error: unknown): boolean {
  if (!axios.isAxiosError(error)) return true;
  // No response = network failure, connection refused, CORS block, or timeout
  if (!error.response) return true;
  const status = error.response.status;
  // Treat proxy/upstream/gateway errors or missing API routes on static hosting as server unavailable
  return status === 404 || status === 500 || status === 502 || status === 503 || status === 504;
}

async function withMockFallback<T>(
  requestFn: () => Promise<T>,
  fallbackFn: () => T
): Promise<T> {
  try {
    return await requestFn();
  } catch (err) {
    if (isServerUnavailableError(err)) {
      return fallbackFn();
    }
    throw err;
  }
}

export function extractApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (typeof data === "string" && data.length < 240) {
      return data;
    }
    if (data && typeof data === "object") {
      if ("detail" in data && typeof data.detail === "string") {
        return data.detail;
      }
      const firstEntry = Object.entries(data)[0];
      if (firstEntry) {
        const [field, msgs] = firstEntry;
        const msg = Array.isArray(msgs) ? msgs[0] : String(msgs);
        return field === "non_field_errors" ? msg : `${field.replace(/_/g, " ")}: ${msg}`;
      }
    }
    if (error.message) {
      return error.message;
    }
  }
  return "Unable to complete request right now. Please check your connection and try again.";
}

export const chApi = {
  getSiteConfig: async (): Promise<SiteConfiguration> =>
    withMockFallback(
      async () => (await apiClient.get<SiteConfiguration>("/core/config/")).data,
      () => MOCK_SITE_CONFIG
    ),

  getAnnouncements: async (): Promise<Announcement[]> =>
    withMockFallback(
      async () => (await apiClient.get<Announcement[]>("/content/announcements/")).data,
      () => MOCK_ANNOUNCEMENTS
    ),

  getHomepageContent: async (): Promise<HomepageContent> =>
    withMockFallback(
      async () => (await apiClient.get<HomepageContent>("/content/home/")).data,
      () => MOCK_HOMEPAGE_CONTENT
    ),

  getAboutContent: async (): Promise<AboutPageContent> =>
    withMockFallback(
      async () => (await apiClient.get<AboutPageContent>("/content/about/")).data,
      () => MOCK_ABOUT_CONTENT
    ),

  getAcademicsOverview: async (): Promise<AcademicsOverview> =>
    withMockFallback(
      async () => (await apiClient.get<AcademicsOverview>("/academics/")).data,
      () => MOCK_ACADEMICS_OVERVIEW
    ),

  getAcademicPrograms: async (params?: { tier?: string }): Promise<AcademicProgram[]> =>
    withMockFallback(
      async () =>
        (await apiClient.get<AcademicProgram[]>("/academics/programs/", { params })).data,
      () =>
        params?.tier
          ? MOCK_ACADEMIC_PROGRAMS.filter((p) => p.tier === params.tier)
          : MOCK_ACADEMIC_PROGRAMS
    ),

  getAcademicProgramBySlug: async (slug: string): Promise<AcademicProgram> =>
    withMockFallback(
      async () => (await apiClient.get<AcademicProgram>(`/academics/programs/${slug}/`)).data,
      () => {
        const found = MOCK_ACADEMIC_PROGRAMS.find((p) => p.slug === slug);
        if (!found) throw new Error("Academic program not found.");
        return found;
      }
    ),

  getSubjects: async (): Promise<Subject[]> =>
    withMockFallback(
      async () => (await apiClient.get<Subject[]>("/academics/subjects/")).data,
      () => MOCK_SUBJECTS
    ),

  getCreativeITOverview: async (): Promise<CreativeITOverview> =>
    withMockFallback(
      async () => (await apiClient.get<CreativeITOverview>("/it-training/")).data,
      () => MOCK_IT_TRAINING_OVERVIEW
    ),

  getITCategories: async (): Promise<ITCategory[]> =>
    withMockFallback(
      async () => (await apiClient.get<ITCategory[]>("/it-training/categories/")).data,
      () => MOCK_IT_CATEGORIES
    ),

  getITCourses: async (params?: { "category__slug"?: string }): Promise<ITCourse[]> =>
    withMockFallback(
      async () =>
        (await apiClient.get<ITCourse[]>("/it-training/courses/", { params })).data,
      () =>
        params?.["category__slug"]
          ? MOCK_IT_COURSES.filter((c) => c.category_slug === params["category__slug"])
          : MOCK_IT_COURSES
    ),

  getITCourseBySlug: async (slug: string): Promise<ITCourse> =>
    withMockFallback(
      async () => (await apiClient.get<ITCourse>(`/it-training/courses/${slug}/`)).data,
      () => {
        const found = MOCK_IT_COURSES.find((c) => c.slug === slug);
        if (!found) throw new Error("IT Training track not found.");
        return found;
      }
    ),

  getStudentProjects: async (): Promise<StudentProjectShowcase[]> =>
    withMockFallback(
      async () => (await apiClient.get<StudentProjectShowcase[]>("/it-training/projects/")).data,
      () => MOCK_STUDENT_PROJECTS
    ),

  getFaculty: async (params?: {
    division?: string;
    profile_type?: string;
    "specializations__slug"?: string;
    search?: string;
  }): Promise<FacultyMember[]> =>
    withMockFallback(
      async () => (await apiClient.get<FacultyMember[]>("/faculty/", { params })).data,
      () =>
        MOCK_FACULTY.filter((member) => {
          if (
            params?.division &&
            member.division !== params.division &&
            member.division !== "both"
          ) {
            return false;
          }
          if (params?.profile_type && member.profile_type !== params.profile_type) {
            return false;
          }
          if (
            params?.["specializations__slug"] &&
            !member.specializations.some((s) => s.slug === params["specializations__slug"])
          ) {
            return false;
          }
          if (params?.search) {
            const q = params.search.toLowerCase();
            const text =
              `${member.name} ${member.designation} ${member.subject_or_specialization} ${member.biography}`.toLowerCase();
            if (!text.includes(q)) return false;
          }
          return true;
        })
    ),

  getSpecializations: async (): Promise<Specialization[]> =>
    withMockFallback(
      async () => (await apiClient.get<Specialization[]>("/faculty/specializations/")).data,
      () => MOCK_SPECIALIZATIONS
    ),

  getAchievements: async (params?: {
    category?: string;
    division?: string;
  }): Promise<Achievement[]> =>
    withMockFallback(
      async () =>
        (await apiClient.get<Achievement[]>("/content/achievements/", { params })).data,
      () =>
        MOCK_ACHIEVEMENTS.filter((a) => {
          if (params?.category && a.category !== params.category) return false;
          if (params?.division && a.division !== params.division) return false;
          return true;
        })
    ),

  getTestimonials: async (params?: { role_category?: string }): Promise<Testimonial[]> =>
    withMockFallback(
      async () =>
        (await apiClient.get<Testimonial[]>("/content/testimonials/", { params })).data,
      () =>
        params?.role_category
          ? MOCK_TESTIMONIALS.filter((t) => t.role_category === params.role_category)
          : MOCK_TESTIMONIALS
    ),

  getGallery: async (params?: {
    category?: string;
    media_type?: string;
  }): Promise<GalleryItem[]> =>
    withMockFallback(
      async () => (await apiClient.get<GalleryItem[]>("/content/gallery/", { params })).data,
      () =>
        MOCK_GALLERY.filter((g) => {
          if (params?.category && g.category !== params.category) return false;
          if (params?.media_type && g.media_type !== params.media_type) return false;
          return true;
        })
    ),

  getEvents: async (): Promise<CampusEvent[]> =>
    withMockFallback(
      async () => (await apiClient.get<CampusEvent[]>("/content/events/")).data,
      () => MOCK_EVENTS
    ),

  submitAdmissionEnquiry: async (
    payload: AdmissionEnquiryPayload
  ): Promise<AdmissionEnquiryResponse> =>
    withMockFallback(
      async () =>
        (
          await apiClient.post<AdmissionEnquiryResponse>(
            "/admissions/enquiries/",
            payload
          )
        ).data,
      () => {
        const year = new Date().getFullYear();
        const code = Math.random().toString(16).slice(2, 6).toUpperCase();
        return {
          status: "received_demo",
          reference_code: `CH-${year}-${code}`,
          division: payload.division,
          desired_program: payload.desired_program,
          message:
            "Preview mode: no backend server was detected, so this enquiry was recorded locally as a demo receipt. Connect the Django server to save enquiries to PostgreSQL.",
        };
      }
    ),

  submitContactEnquiry: async (
    payload: ContactEnquiryPayload
  ): Promise<{ status: string; message: string }> =>
    withMockFallback(
      async () =>
        (
          await apiClient.post<{ status: string; message: string }>(
            "/contact/",
            payload
          )
        ).data,
      () => ({
        status: "received_demo",
        message:
          "Preview mode: no backend server was detected, so this message was acknowledged locally as a demo confirmation. Connect the Django server to persist messages.",
      })
    ),
};
