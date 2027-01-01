import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type {
  AcademicProgram,
  FacultyMember,
  Subject,
} from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";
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
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[440px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            Division 01 · Academic Education
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest leading-[1.05]">
                <span className="text-forest">Strong Foundations</span>{" "}
                <span className="text-ink-900">From Primary to A Levels.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-600 max-w-2xl leading-relaxed">
                We focus on clear understanding in Mathematics and Science, and confident reading and writing in English and Bangla.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button to="#academic-enquiry" variant="forest" size="lg" arrow="right">
                Enquire for Academic Placement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* School Programs (Class 4–5, 6–8, 9–10) */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
            <div className="lg:col-span-5 space-y-3">
              <span className="ch-pill-soft">School Programs</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
                <span className="text-forest">Primary, Junior</span>{" "}
                <span className="text-ink-900">& Secondary</span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base text-ink-600 max-w-2xl leading-relaxed">
                Step-by-step classes from Class 4 to Class 10, helping students understand topics clearly instead of cramming.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {schoolPrograms.map((prog) => (
              <Link
                key={prog.id}
                to={`/academics/${prog.slug}`}
                className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 pb-0">
                    <div className="aspect-[16/10] overflow-hidden rounded-xl">
                      <img
                        src={prog.image_url}
                        alt={prog.title}
                        loading="lazy"
                        className="h-full w-full object-cover ch-brand-image"
                      />
                    </div>
                  </div>
                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-teal">
                        {prog.tier_display}
                      </span>
                      <span className="rounded-full bg-aqua-pill px-3 py-0.5 font-display text-xs font-bold text-forest-950">
                        {prog.grade_label}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-editorial text-ink-900 group-hover:text-forest transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {prog.short_summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-aqua-border/70 bg-aqua-mist/50 flex items-center justify-between font-display text-xs font-bold uppercase tracking-wider text-forest">
                  <span>View Program Syllabus</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* International Curriculum (IGCSE, O Levels, A Levels) */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-forest-gradient text-white">
        <CHWatermark
          variant="dark"
          className="absolute -right-12 top-10 w-96 opacity-40"
        />
        <div className="ch-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
            <div className="lg:col-span-6 space-y-3">
              <span className="ch-pill">International Qualifications</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial text-white">
                IGCSE, O Levels & <span className="text-aqua-pill">A Levels</span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                Clear syllabus lessons, problem-solving practice, and past-paper review for Cambridge and Pearson Edexcel students in Dhaka.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {internationalPrograms.map((prog) => (
              <Link
                key={prog.id}
                to={`/academics/${prog.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8 hover:border-aqua-pill hover:bg-white/10 transition-all items-center"
              >
                <div className="lg:col-span-3 space-y-1">
                  <span className="font-display text-xs text-aqua-pill font-bold uppercase tracking-wider block">
                    International Tier
                  </span>
                  <h3 className="font-display text-3xl font-extrabold text-white">
                    {prog.grade_label}
                  </h3>
                </div>
                <div className="lg:col-span-6 space-y-2">
                  <p className="font-display text-lg font-semibold text-white">
                    {prog.title}{" "}
                    <span className="text-aqua-pill/80 text-sm font-medium">
                      · {prog.curriculum_framework}
                    </span>
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {prog.short_summary}
                  </p>
                </div>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full bg-aqua-pill px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-forest-950 group-hover:bg-white transition-colors">
                    <span>Explore {prog.grade_label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Subjects Specification Matrix (Inspired by Brand Subject Poster) */}
      <section className="py-20 lg:py-28 bg-brand-wash border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="ch-pill-soft">Subjects To Choose From</span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
              <span className="text-forest">Core Academic</span>{" "}
              <span className="text-ink-900">Subjects</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-600">
              Taught step-by-step for deep conceptual clarity, strong analytical writing, and confident exam performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subj) => (
              <div
                key={subj.id}
                className="ch-card ch-card-hover p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-aqua-soft border border-aqua-border px-3 py-1 font-display text-xs font-bold text-forest">
                    <span className="h-2 w-2 rounded-full bg-teal" />
                    {subj.code || subj.slug.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-ink-900">
                  {subj.name}
                </h3>
                <p className="text-sm text-forest-900 font-medium leading-relaxed">
                  {subj.short_description}
                </p>
                {subj.overview && (
                  <p className="text-xs text-ink-500 leading-relaxed border-t border-aqua-border/70 pt-3">
                    {subj.overview}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach & Academic Faculty Preview */}
      <section className="py-20 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="ch-pill-soft">Teaching Methodology</span>
            <h2 className="font-display text-3xl font-extrabold tracking-editorial">
              <span className="text-forest">Understand First.</span>{" "}
              <span className="text-ink-900">Practice Second. Exam Prep Third.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              Every chapter starts with clear basics, moves into guided practice problems, and finishes with exam-style feedback.
            </p>
            <ul className="space-y-2.5 text-sm text-ink-700">
              {[
                "Concept-first explanations before formulas",
                "Structured worksheets & past-paper drills",
                "Regular diagnostic progress checks",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-forest shrink-0 stroke-[2.75]" />
                  <span className="font-medium">{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button to="/faculty?division=academic" variant="outline" size="sm" arrow="right">
                Meet Academic Faculty
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {faculty.slice(0, 3).map((f) => (
              <div key={f.id} className="group ch-card ch-card-hover p-4 space-y-3">
                <div className="overflow-hidden rounded-xl bg-aqua-mist">
                  <img
                    src={f.photo_url}
                    alt={f.name}
                    loading="lazy"
                    className="w-full aspect-[4/4.5] object-cover object-top ch-brand-image"
                  />
                </div>
                <p className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
                  {f.subject_or_specialization}
                </p>
                <h3 className="font-display text-base font-bold leading-snug text-ink-900">
                  {f.name}
                </h3>
                <p className="text-xs text-ink-500">{f.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Academic Enquiry Form */}
      <section id="academic-enquiry" className="py-20 lg:py-28 bg-aqua-mist/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="ch-pill">Academic Admissions</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
              <span className="text-forest">Request an Academic</span>{" "}
              <span className="text-ink-900">Consultation</span>
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Submit your child's or your current class level and subject requirements. Our academic desk at Rasulpur R/A, Dhonia will follow up directly.
            </p>
          </div>
          <div className="lg:col-span-8 rounded-3xl border border-aqua-border bg-white p-6 sm:p-10 shadow-brand-lg">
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
