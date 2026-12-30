import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type {
  AcademicProgram,
  FacultyMember,
  Subject,
} from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { Button } from "../components/ui/Button";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const AcademicsPage: React.FC = () => {
  const [programs, setPrograms] = useState<AcademicProgram[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [overview, facData] = await Promise.all([
        chApi.getAcademicsOverview(),
        chApi.getFaculty({ division: "academic" }),
      ]);
      setPrograms(overview.programs);
      setSubjects(overview.subjects);
      setFaculty(facData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <EditorialLoadingState label="Loading Academic Education curriculum..." />;
  if (error) return <EditorialErrorState message={error} onRetry={load} />;

  const schoolPrograms = programs.filter((p) => p.tier !== "international");
  const internationalPrograms = programs.filter((p) => p.tier === "international");

  return (
    <>
      <SEOHead
        title="Academic Education — Class 4–10, IGCSE, O Levels & A Levels"
        description="Structured Academic Education at Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka covering Class 4–5, Class 6–8, Class 9–10, IGCSE, O Levels, and A Levels across Mathematics, Sciences, English, and Bangla."
        keywords="Cerebral Heights Dhaka, Coaching Centre in Dhonia, O Level Coaching in Dhaka, A Level Coaching in Dhaka, IGCSE Coaching in Dhaka"
      />

      {/* Masthead */}
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Division 01 / Academic Education
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest leading-[1.02]">
                Rigorous Foundations From Primary Years to A Levels.
              </h1>
              <p className="text-base sm:text-lg text-ink-600 max-w-2xl leading-relaxed">
                Academic instruction at Cerebral Heights prioritizes conceptual comprehension, mathematical and scientific clarity, and articulate expression in English and Bangla.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button to="#academic-enquiry" variant="mint" arrow="right">
                Enquire for Academic Placement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* School Programs (Class 4–5, 6–8, 9–10) */}
      <section className="py-20 lg:py-28 bg-white border-b border-ink-150">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-4">
              <p className="ch-index-label mb-2">01 / School Programs</p>
              <h2 className="font-display text-3xl font-semibold tracking-editorial">
                Primary, Junior & Secondary
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm sm:text-base text-ink-600 max-w-2xl leading-relaxed">
                Progressive academic guidance from Class 4 through Class 10, structured so learners build durable comprehension rather than relying on last-minute memorization.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-black">
            {schoolPrograms.map((prog, idx) => (
              <Link
                key={prog.id}
                to={`/academics/${prog.slug}`}
                className="group bg-white border-r border-b border-black flex flex-col justify-between hover:bg-ink-50 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-black">
                    <img
                      src={prog.image_url}
                      alt={prog.title}
                      loading="lazy"
                      className="h-full w-full object-cover ch-editorial-image group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="uppercase tracking-index text-ink-500">
                        0{idx + 1} · {prog.tier_display}
                      </span>
                      <span className="px-2 py-0.5 border border-black text-black">
                        {prog.grade_label}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-editorial">
                      {prog.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {prog.short_summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 py-4 border-t border-ink-150 flex items-center justify-between font-mono text-xs uppercase tracking-wider">
                  <span>Program Syllabus</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* International Curriculum (IGCSE, O Levels, A Levels) */}
      <section className="py-20 lg:py-28 bg-black text-white border-b border-ink-800">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5">
              <span className="ch-index-label-dark text-mint block mb-2">
                02 / International Qualifications
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial text-white">
                IGCSE, O Levels & A Levels
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-sm sm:text-base text-ink-300 max-w-2xl leading-relaxed">
                Specification-aligned conceptual teaching, quantitative problem workshops, and structured past-paper analysis for Cambridge International and Pearson Edexcel candidates in Dhaka.
              </p>
            </div>
          </div>

          <div className="divide-y divide-ink-800 border-y border-ink-800">
            {internationalPrograms.map((prog) => (
              <Link
                key={prog.id}
                to={`/academics/${prog.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 px-4 sm:px-6 hover:bg-ink-950 transition-colors items-center"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-xs text-mint uppercase tracking-index block">
                    International Tier
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-white mt-1">
                    {prog.grade_label}
                  </h3>
                </div>
                <div className="lg:col-span-6 space-y-2">
                  <p className="font-display text-lg font-medium text-ink-100">
                    {prog.title} · <span className="text-ink-400 text-sm">{prog.curriculum_framework}</span>
                  </p>
                  <p className="text-sm text-ink-300 leading-relaxed">
                    {prog.short_summary}
                  </p>
                </div>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 border border-ink-700 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white group-hover:border-mint group-hover:text-mint transition-colors">
                    <span>Explore {prog.grade_label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Subjects Specification Matrix */}
      <section className="py-20 lg:py-28 bg-white border-b border-ink-150">
        <div className="ch-container">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="ch-index-label">03 / Subject Disciplines</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
              Core Academic Subjects
            </h2>
            <p className="text-sm sm:text-base text-ink-600">
              Six core disciplines taught with emphasis on theoretical clarity, analytical reasoning, and articulate written presentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink-200">
            {subjects.map((subj) => (
              <div
                key={subj.id}
                className="border-r border-b border-ink-200 p-8 space-y-4 bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs px-2 py-0.5 bg-ink-50 border border-ink-200 text-black">
                    {subj.code || subj.slug.toUpperCase()}
                  </span>
                  <span className="h-1.5 w-1.5 bg-mint" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{subj.name}</h3>
                <p className="text-sm text-black font-medium leading-relaxed">
                  {subj.short_description}
                </p>
                {subj.overview && (
                  <p className="text-xs text-ink-500 leading-relaxed border-t border-ink-100 pt-3">
                    {subj.overview}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach & Academic Faculty Preview */}
      <section className="py-20 bg-ink-50 border-b border-black">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="ch-index-label">04 / Pedagogy & Faculty</p>
            <h2 className="font-display text-3xl font-semibold tracking-editorial">
              Concept First. Practice Second. Exam Precision Third.
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              Every syllabus unit begins by building intuition from first principles, moves into guided analytical problem sets, and culminates in mark-scheme-aligned assessment feedback.
            </p>
            <Button to="/faculty?division=academic" variant="outline" size="sm" arrow="right">
              Academic Faculty Seats
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {faculty.slice(0, 3).map((f) => (
              <div key={f.id} className="border border-black bg-white p-5 space-y-3">
                <img
                  src={f.photo_url}
                  alt={f.name}
                  loading="lazy"
                  className="w-full aspect-[4/4.2] object-cover border border-ink-150 ch-editorial-image"
                />
                <p className="font-mono text-[10px] uppercase tracking-index text-ink-500">
                  {f.subject_or_specialization}
                </p>
                <h3 className="font-display text-base font-semibold leading-snug">
                  {f.name}
                </h3>
                <p className="text-xs text-ink-500">{f.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Academic Enquiry Form */}
      <section id="academic-enquiry" className="py-20 lg:py-28 bg-white">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="ch-index-label">05 / Academic Admissions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
              Request an Academic Consultation
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Submit your child's or your current class level and subject requirements. Our academic desk at Rasulpur R/A, Dhonia will follow up directly.
            </p>
          </div>
          <div className="lg:col-span-8 border border-black p-6 sm:p-10">
            <DivisionEnquiryForm
              initialDivision="academic"
              sourcePage="/academics"
            />
          </div>
        </div>
      </section>
    </>
  );
};
