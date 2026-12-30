import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { AcademicProgram } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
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
      <section className="border-b border-black bg-white py-14 lg:py-20">
        <div className="ch-container space-y-8">
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-index text-ink-500 hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Academic Education</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 bg-mint text-black font-mono text-xs uppercase tracking-index font-medium">
                  {program.tier_display}
                </span>
                <span className="font-mono text-xs text-ink-500">
                  {program.curriculum_framework}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                {program.grade_label}: {program.title}
              </h1>
              <p className="text-lg text-ink-600 max-w-2xl leading-relaxed">
                {program.tagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-black overflow-hidden bg-ink-50">
                <img
                  src={program.image_url}
                  alt={program.title}
                  className="w-full aspect-[16/10] object-cover ch-editorial-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview & Learning Focus */}
      <section className="py-16 lg:py-24 bg-white border-b border-ink-150">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="ch-index-label">01 / Program Overview</p>
              <p className="text-base sm:text-lg text-ink-800 leading-relaxed">
                {program.overview || program.short_summary}
              </p>
            </div>

            {program.teaching_methodology && (
              <div className="border-t border-ink-200 pt-6 space-y-3">
                <p className="ch-index-label">02 / Teaching Methodology</p>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {program.teaching_methodology}
                </p>
              </div>
            )}

            {program.assessment_approach && (
              <div className="border-t border-ink-200 pt-6 space-y-3">
                <p className="ch-index-label">03 / Diagnostic & Assessment Approach</p>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {program.assessment_approach}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {program.learning_focus?.length > 0 && (
              <div className="border border-black bg-ink-50 p-7 space-y-4">
                <span className="font-mono text-xs uppercase tracking-index text-black">
                  Core Academic Priorities
                </span>
                <ul className="space-y-3 text-sm text-ink-700">
                  {program.learning_focus.map((focus, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-mint" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {program.highlights && program.highlights.length > 0 && (
              <div className="border border-ink-200 p-7 space-y-4">
                <span className="font-mono text-xs uppercase tracking-index text-ink-500">
                  Program Pillars
                </span>
                <div className="divide-y divide-ink-150">
                  {program.highlights.map((h) => (
                    <div key={h.id} className="py-3 first:pt-0 last:pb-0">
                      <h3 className="font-display text-base font-semibold">{h.title}</h3>
                      <p className="text-xs text-ink-600 mt-1">{h.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subjects Covered */}
      <section className="py-16 lg:py-20 bg-ink-50 border-b border-black">
        <div className="ch-container space-y-8">
          <div>
            <p className="ch-index-label mb-2">04 / Available Subjects</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              Subjects Offered in {program.grade_label}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {program.subjects.map((s) => (
              <div key={s.id} className="border border-black bg-white p-6 space-y-2">
                <span className="font-mono text-[11px] text-ink-400">{s.code}</span>
                <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                <p className="text-xs text-ink-600 leading-relaxed">{s.short_description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Program Enquiry */}
      <section className="py-20 bg-white border-b border-ink-150">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="ch-index-label">05 / Enquire for {program.grade_label}</p>
            <h2 className="font-display text-3xl font-semibold tracking-editorial">
              Admission Enquiry
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Pre-selected for {program.grade_label}. Share subject preferences and current school level to arrange an academic consultation.
            </p>
          </div>
          <div className="lg:col-span-8 border border-black p-6 sm:p-10">
            <DivisionEnquiryForm
              initialDivision="academic"
              preselectedProgramSlug={program.slug}
              sourcePage={`/academics/${program.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Sibling Programs Bar */}
      <section className="py-12 bg-ink-50">
        <div className="ch-container flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-index text-ink-500">
            Other Academic Programs:
          </span>
          <div className="flex flex-wrap gap-2">
            {allPrograms
              .filter((p) => p.slug !== program.slug)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/academics/${p.slug}`}
                  className="px-3.5 py-2 border border-ink-300 bg-white text-xs font-display font-medium hover:border-black transition-colors"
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
