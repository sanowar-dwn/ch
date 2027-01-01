import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { chApi, extractApiError } from "../../services/api";
import type {
  AcademicProgram,
  AdmissionEnquiryResponse,
  ITCourse,
} from "../../types/api";
import { Button } from "../ui/Button";

interface DivisionEnquiryFormProps {
  initialDivision?: "academic" | "creative_it";
  preselectedProgramSlug?: string;
  preselectedCourseSlug?: string;
  sourcePage?: string;
  darkSurface?: boolean;
  compact?: boolean;
}

export const DivisionEnquiryForm: React.FC<DivisionEnquiryFormProps> = ({
  initialDivision = "academic",
  preselectedProgramSlug,
  preselectedCourseSlug,
  sourcePage = "/admissions",
  darkSurface = false,
  compact = false,
}) => {
  const [division, setDivision] = useState<"academic" | "creative_it">(initialDivision);
  const [programs, setPrograms] = useState<AcademicProgram[]>([]);
  const [courses, setCourses] = useState<ITCourse[]>([]);

  const [studentName, setStudentName] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [currentBackground, setCurrentBackground] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState<string>("");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [subjectOrCourse, setSubjectOrCourse] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState<AdmissionEnquiryResponse | null>(null);

  useEffect(() => {
    setDivision(initialDivision);
  }, [initialDivision]);

  useEffect(() => {
    let active = true;
    Promise.allSettled([chApi.getAcademicPrograms(), chApi.getITCourses()]).then(
      ([progRes, courseRes]) => {
        if (!active) return;
        if (progRes.status === "fulfilled") {
          setPrograms(progRes.value);
          if (preselectedProgramSlug) {
            const match = progRes.value.find((p) => p.slug === preselectedProgramSlug);
            if (match) setSelectedProgramId(String(match.id));
          } else if (progRes.value.length > 0) {
            setSelectedProgramId(String(progRes.value[0].id));
          }
        }
        if (courseRes.status === "fulfilled") {
          setCourses(courseRes.value);
          if (preselectedCourseSlug) {
            const match = courseRes.value.find((c) => c.slug === preselectedCourseSlug);
            if (match) setSelectedCourseId(String(match.id));
          } else if (courseRes.value.length > 0) {
            setSelectedCourseId(String(courseRes.value[0].id));
          }
        }
      }
    );
    return () => {
      active = false;
    };
  }, [preselectedProgramSlug, preselectedCourseSlug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (studentName.trim().length < 2) {
      setErrorMsg("Please enter the student or learner's full name.");
      return;
    }
    if (!/^[0-9+\-\s()]{7,24}$/.test(phone.trim())) {
      setErrorMsg("Please provide a valid contact phone number.");
      return;
    }
    if (currentBackground.trim().length < 2) {
      setErrorMsg("Please indicate current class, school, or educational background.");
      return;
    }

    let desiredProgramLabel = "";
    let academicProgramPk: number | null = null;
    let itCoursePk: number | null = null;

    if (division === "academic") {
      const found = programs.find((p) => String(p.id) === selectedProgramId);
      desiredProgramLabel = found
        ? `${found.tier_display}: ${found.grade_label}`
        : "Academic Education Placement";
      academicProgramPk = found ? found.id : null;
    } else {
      const found = courses.find((c) => String(c.id) === selectedCourseId);
      desiredProgramLabel = found
        ? `IT Training — ${found.title}`
        : "IT Training General Interest";
      itCoursePk = found ? found.id : null;
    }

    setSubmitting(true);
    try {
      const res = await chApi.submitAdmissionEnquiry({
        division,
        student_name: studentName.trim(),
        guardian_name: guardianName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        current_background: currentBackground.trim(),
        academic_program: academicProgramPk,
        it_course: itCoursePk,
        desired_program: desiredProgramLabel,
        subject_or_course: subjectOrCourse.trim(),
        message: message.trim(),
        source_page: sourcePage,
        website_url: websiteUrl,
      });
      setReceipt(res);
    } catch (err) {
      setErrorMsg(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = darkSurface
    ? "w-full rounded-xl border border-white/15 bg-forest-950/90 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-aqua-pill focus:ring-2 focus:ring-aqua-pill/25 focus:outline-none transition-all"
    : "w-full rounded-xl border border-ink-200 bg-aqua-mist/40 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:bg-white focus:border-teal focus:ring-2 focus:ring-aqua-pill/50 focus:outline-none transition-all";

  const labelClass = darkSurface
    ? "block font-display text-xs font-semibold text-aqua-pill mb-2"
    : "block font-display text-xs font-semibold text-forest mb-2";

  if (receipt) {
    return (
      <div
        className={`rounded-2xl border p-8 sm:p-10 space-y-6 ${
          darkSurface
            ? "border-aqua-pill/40 bg-forest-950/90 text-white"
            : "border-aqua-border bg-aqua-mist text-ink-900"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <CheckCircle2 className={`h-6 w-6 shrink-0 ${darkSurface ? "text-aqua-pill" : "text-teal"}`} />
          <span className="ch-pill">
            Enquiry Logged · Ref {receipt.reference_code}
          </span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold">
          Thank you. We have received your enquiry.
        </h3>
        <p className={darkSurface ? "text-sm text-white/80" : "text-sm text-ink-600"}>
          {receipt.message}
        </p>
        <div
          className={`rounded-xl border p-4 text-xs space-y-1.5 ${
            darkSurface
              ? "border-white/15 bg-forest-900/70 text-white/85"
              : "border-aqua-border bg-white text-ink-700"
          }`}
        >
          <p><strong className="font-semibold">Reference Code:</strong> {receipt.reference_code}</p>
          <p><strong className="font-semibold">Selected Pathway:</strong> {receipt.desired_program}</p>
          <p><strong className="font-semibold">Campus Desk:</strong> Rasulpur R/A, Dhonia, Dhaka</p>
        </div>
        <Button
          onClick={() => {
            setReceipt(null);
            setMessage("");
          }}
          variant={darkSurface ? "outline-dark" : "outline"}
          size="sm"
        >
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Division Switcher */}
      <div>
        <span className={labelClass}>Select Educational Division *</span>
        <div
          className={`grid grid-cols-2 gap-2 rounded-2xl p-1.5 border ${
            darkSurface
              ? "border-white/15 bg-forest-950/80"
              : "border-aqua-border bg-aqua-mist"
          }`}
        >
          <button
            type="button"
            onClick={() => setDivision("academic")}
            className={`rounded-xl py-3 px-4 text-left font-display text-sm font-semibold transition-all ${
              division === "academic"
                ? darkSurface
                  ? "bg-aqua-pill text-forest-950 shadow-sm"
                  : "bg-forest text-white shadow-sm"
                : darkSurface
                ? "text-white/70 hover:text-white hover:bg-white/5"
                : "text-ink-600 hover:text-forest hover:bg-white/70"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wider opacity-75">
              Class 4–10 · IGCSE · O/A Levels
            </span>
            Academic Education
          </button>
          <button
            type="button"
            onClick={() => setDivision("creative_it")}
            className={`rounded-xl py-3 px-4 text-left font-display text-sm font-semibold transition-all ${
              division === "creative_it"
                ? darkSurface
                  ? "bg-aqua-pill text-forest-950 shadow-sm"
                  : "bg-forest text-white shadow-sm"
                : darkSurface
                ? "text-white/70 hover:text-white hover:bg-white/5"
                : "text-ink-600 hover:text-forest hover:bg-white/70"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wider opacity-75">
              Design · Web · Coding · AI
            </span>
            IT Training
          </button>
        </div>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ch-website-url">Website</label>
        <input
          id="ch-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-student-name" className={labelClass}>
            {division === "academic" ? "Student Full Name *" : "Applicant Full Name *"}
          </label>
          <input
            id="enq-student-name"
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-guardian-name" className={labelClass}>
            {division === "academic"
              ? "Parent / Guardian Name"
              : "Parent / Guardian (If Applicable)"}
          </label>
          <input
            id="enq-guardian-name"
            type="text"
            value={guardianName}
            onChange={(e) => setGuardianName(e.target.value)}
            placeholder="Parent or guardian name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className={labelClass}>
            Phone / WhatsApp Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="enq-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-background" className={labelClass}>
            {division === "academic"
              ? "Current Class & School *"
              : "Current Academic / Work Background *"}
          </label>
          <input
            id="enq-background"
            type="text"
            required
            value={currentBackground}
            onChange={(e) => setCurrentBackground(e.target.value)}
            placeholder={
              division === "academic"
                ? "e.g. Class 8 / O Level Candidate"
                : "e.g. A Level Student / University Undergraduate"
            }
            className={inputClass}
          />
        </div>

        <div>
          {division === "academic" ? (
            <>
              <label htmlFor="enq-program" className={labelClass}>
                Desired Academic Program *
              </label>
              <select
                id="enq-program"
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
                className={inputClass}
              >
                {programs.map((prog) => (
                  <option key={prog.id} value={prog.id}>
                    {prog.tier_display}: {prog.grade_label} — {prog.title}
                  </option>
                ))}
                {programs.length === 0 && (
                  <option value="">Academic Placement Consultation</option>
                )}
              </select>
            </>
          ) : (
            <>
              <label htmlFor="enq-course" className={labelClass}>
                IT Training Track of Interest *
              </label>
              <select
                id="enq-course"
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className={inputClass}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.category_name})
                  </option>
                ))}
                {courses.length === 0 && (
                  <option value="">General IT Training Interest</option>
                )}
              </select>
            </>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enq-subjects" className={labelClass}>
          {division === "academic"
            ? "Subjects Required (Mathematics, Physics, Chemistry, Biology, English, Bangla)"
            : "Specific Skills or Learning Goals"}
        </label>
        <input
          id="enq-subjects"
          type="text"
          value={subjectOrCourse}
          onChange={(e) => setSubjectOrCourse(e.target.value)}
          placeholder={
            division === "academic"
              ? "e.g. Mathematics, Physics, Chemistry"
              : "e.g. Portfolio design foundations, Frontend TypeScript"
          }
          className={inputClass}
        />
      </div>

      {!compact && (
        <div>
          <label htmlFor="enq-message" className={labelClass}>
            Additional Notes or Questions
          </label>
          <textarea
            id="enq-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share any syllabus questions, preferred consultation times, or learning goals..."
            className={inputClass}
          />
        </div>
      )}

      {errorMsg && (
        <div
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
            darkSurface
              ? "border-aqua-pill/50 bg-aqua-pill/10 text-white"
              : "border-forest/30 bg-aqua-soft text-forest-900"
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-teal" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className={`text-xs leading-relaxed ${darkSurface ? "text-white/70" : "text-ink-500"}`}>
          {division === "creative_it"
            ? "IT Training enquiries register early interest; cohorts open upon official institutional confirmation."
            : "Our admissions desk at Rasulpur R/A, Dhonia responds to schedule an academic consultation."}
        </p>
        <Button
          type="submit"
          variant={darkSurface ? "aqua" : "forest"}
          size="lg"
          arrow="up-right"
          disabled={submitting}
          className="shrink-0"
        >
          {submitting
            ? "Submitting..."
            : division === "academic"
            ? "Submit Academic Enquiry"
            : "Register IT Training Interest"}
        </Button>
      </div>
    </form>
  );
};
