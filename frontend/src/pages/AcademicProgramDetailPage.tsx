import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { AcademicProgram } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { CHWatermark } from "../components/ui/CHWatermark";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const AcademicProgramDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [program, setProgram] = useState<AcademicProgram | null>(null);
  const [allPrograms, setAllPrograms] = useState<AcademicProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError("");
    Promise.all([
      chApi.getAcademicProgramBySlug(slug),
      chApi.getAcademicPrograms(),
    ])
      .then(([detail, list]) => {
        setProgram(detail);
        setAllPrograms(list);
      })
      .catch((err) => setError(extractApiError(err)))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <EditorialLoadingState label="Loading academic program specification..." />;
  if (error || !program) return <EditorialErrorState message={error || "Program not found"} />;

  return (
    <>
      <SEOHead
        title={program.seo_title || `${program.grade_label} — ${program.title}`}
        description={program.seo_description || program.short_summary}
      />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-14 lg:py-20">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-10 w-80 sm:w-96"
        />
        <div className="ch-container relative z-10 space-y-8">
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-aqua-border px-4 py-1.5 font-display text-xs font-semibold text-forest hover:bg-aqua-soft transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Academic Education</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="ch-pill">
                  {program.tier_display}
                </span>
                <span className="ch-pill-soft">
                  {program.curriculum_framework}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest leading-[1.06]">
                <span className="text-forest">{program.grade_label}:</span>{" "}
                <span className="text-ink-900">{program.title}</span>
              </h1>
              <p className="text-lg text-ink-600 max-w-2xl leading-relaxed">
                {program.tagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="group rounded-3xl border border-aqua-border overflow-hidden bg-white p-2.5 shadow-brand-lg">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={program.image_url}
                    alt={program.title}
                    className="w-full aspect-[16/10] object-cover ch-brand-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview & Learning Focus */}
      <section className="py-16 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="ch-pill-soft">Program Overview</span>
              <p className="text-base sm:text-lg text-ink-800 leading-relaxed">
                {program.overview || program.short_summary}
              </p>
            </div>

            {program.teaching_methodology && (
              <div className="rounded-2xl border border-aqua-border/80 bg-aqua-mist/50 p-6 space-y-2.5">
                <p className="ch-index-label">Teaching Methodology</p>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {program.teaching_methodology}
                </p>
              </div>
            )}

            {program.assessment_approach && (
              <div className="rounded-2xl border border-aqua-border/80 bg-aqua-mist/50 p-6 space-y-2.5">
                <p className="ch-index-label">Diagnostic & Assessment Approach</p>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {program.assessment_approach}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {program.learning_focus?.length > 0 && (
              <div className="rounded-3xl border border-aqua-border bg-brand-wash p-7 shadow-brand space-y-4">
                <span className="ch-pill">Core Academic Priorities</span>
                <ul className="space-y-3 text-sm text-ink-800 pt-1">
                  {program.learning_focus.map((focus, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua-soft text-forest">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                      </span>
                      <span className="font-medium">{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {program.highlights && program.highlights.length > 0 && (
              <div className="ch-card p-7 space-y-4">
                <span className="ch-pill-soft">Program Pillars</span>
                <div className="divide-y divide-aqua-border/70">
                  {program.highlights.map((h) => (
                    <div key={h.id} className="py-3.5 first:pt-1 last:pb-0">
                      <h3 className="font-display text-base font-bold text-ink-900">
                        {h.title}
                      </h3>
                      <p className="text-xs text-ink-600 mt-1 leading-relaxed">
                        {h.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subjects Covered */}
      <section className="py-16 lg:py-20 bg-aqua-mist border-b border-aqua-border/70">
        <div className="ch-container space-y-8">
          <div className="space-y-2">
            <span className="ch-pill-soft">Available Subjects</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-900">
              Subjects Offered in <span className="text-forest">{program.grade_label}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {program.subjects.map((s) => (
              <div key={s.id} className="ch-card p-6 space-y-2.5">
                <span className="inline-flex items-center gap-2 font-display text-xs font-bold text-teal">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                  {s.code}
                </span>
                <h3 className="font-display text-xl font-bold text-ink-900">{s.name}</h3>
                <p className="text-xs text-ink-600 leading-relaxed">{s.short_description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Program Enquiry */}
      <section className="py-20 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="ch-pill">Enquire for {program.grade_label}</span>
            <h2 className="font-display text-3xl font-extrabold tracking-editorial">
              <span className="text-forest">Admission</span>{" "}
              <span className="text-ink-900">Enquiry</span>
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Pre-selected for {program.grade_label}. Share subject preferences and current school level to arrange an academic consultation.
            </p>
          </div>
          <div className="lg:col-span-8 rounded-3xl border border-aqua-border bg-white p-6 sm:p-10 shadow-brand-lg">
            <DivisionEnquiryForm
              initialDivision="academic"
              preselectedProgramSlug={program.slug}
              sourcePage={`/academics/${program.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Sibling Programs Bar */}
      <section className="py-12 bg-brand-wash">
        <div className="ch-container flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-xs font-bold uppercase tracking-wider text-forest">
            Other Academic Programs:
          </span>
          <div className="flex flex-wrap gap-2">
            {allPrograms
              .filter((p) => p.slug !== program.slug)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/academics/${p.slug}`}
                  className="rounded-full px-4 py-2 border border-aqua-border bg-white text-xs font-display font-semibold text-ink-800 hover:border-forest hover:bg-forest hover:text-white transition-all"
                >
                  {p.grade_label}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
};
