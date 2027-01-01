import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Info, Check } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { ITCourse } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { CHWatermark } from "../components/ui/CHWatermark";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const CreativeITCourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [course, setCourse] = useState<ITCourse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError("");
    chApi
      .getITCourseBySlug(slug)
      .then((data) => setCourse(data))
      .catch((err) => setError(extractApiError(err)))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <EditorialLoadingState label="Loading IT Training track specification..." />;
  if (error || !course) return <EditorialErrorState message={error || "Track not found"} />;

  const seoKeywords =
    course.availability_status === "confirmed"
      ? `${course.title} Training Dhaka, Cerebral Heights IT Training, IT Training in Dhaka`
      : "IT Training in Dhaka, Digital Skills Initiative Dhaka, Cerebral Heights";

  return (
    <>
      <SEOHead
        title={course.seo_title || `${course.title} — IT Training`}
        description={course.seo_description || course.short_description}
        keywords={seoKeywords}
      />

      {/* Deep Forest Studio Header */}
      <section className="relative overflow-hidden bg-forest-gradient text-white py-14 lg:py-20">
        <CHWatermark
          variant="dark"
          className="absolute right-8 top-8 w-80 sm:w-96 opacity-45"
        />
        <div className="ch-container relative z-10 space-y-8">
          <Link
            to="/it-training"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-display text-xs font-semibold text-aqua-pill hover:bg-white/15 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to IT Training Catalogue</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="ch-pill">
                  {course.category_name}
                </span>
                <span className="ch-pill-dark">
                  {course.availability_display}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest text-white">
                {course.title}
              </h1>
              <p className="text-lg text-white/80 max-w-2xl leading-relaxed">
                {course.tagline || course.short_description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="group rounded-3xl border border-white/15 overflow-hidden bg-white/10 p-2.5 shadow-brand-lg">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={course.image_url}
                    alt={course.title}
                    className="w-full aspect-[16/10] object-cover ch-brand-image"
                  />
                </div>
              </div>
            </div>
          </div>

          {course.availability_status !== "confirmed" && (
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-white/85">
              <Info className="h-4 w-4 text-aqua-pill shrink-0 mt-0.5" />
              <span>
                This course is planned and not open yet. Register your interest below and we will notify you when dates are confirmed.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Editable Metadata Strip (Duration, Prerequisites, Eligibility) */}
      <section className="border-b border-aqua-border bg-brand-wash">
        <div className="ch-container grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-aqua-border">
          <div className="py-6 md:pr-6 space-y-1">
            <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
              Duration (Editable)
            </span>
            <p className="font-display text-sm font-semibold text-ink-900">{course.duration}</p>
          </div>
          <div className="py-6 md:px-6 space-y-1">
            <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
              Eligibility
            </span>
            <p className="font-display text-sm font-semibold text-ink-900">{course.eligibility}</p>
          </div>
          <div className="py-6 md:pl-6 space-y-1">
            <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
              Prerequisites
            </span>
            <p className="font-display text-sm font-semibold text-ink-900">{course.prerequisites}</p>
          </div>
        </div>
      </section>

      {/* Introduction, Overview, Skills & Learning Outcomes */}
      <section className="py-16 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="ch-pill-soft">Track Introduction</span>
              <p className="text-base sm:text-lg text-ink-900 leading-relaxed">
                {course.introduction || course.short_description}
              </p>
            </div>
            {course.overview && (
              <div className="space-y-3 border-t border-aqua-border/70 pt-6">
                <span className="ch-pill-soft">Curriculum Overview</span>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {course.overview}
                </p>
              </div>
            )}

            {/* Modules */}
            {course.modules && course.modules.length > 0 && (
              <div className="space-y-5 border-t border-aqua-border pt-8">
                <span className="ch-pill">Curriculum Modules</span>
                <div className="space-y-4">
                  {course.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-2xl border border-aqua-border bg-aqua-mist/40 p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-forest px-3 py-1 font-display text-xs font-bold text-aqua-pill">
                          Module {mod.module_number}
                        </span>
                        <h3 className="font-display text-xl font-bold text-ink-900">
                          {mod.title}
                        </h3>
                      </div>
                      {mod.summary && (
                        <p className="text-sm text-ink-600 leading-relaxed">{mod.summary}</p>
                      )}
                      {mod.topics?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {mod.topics.map((topic, idx) => (
                            <span
                              key={idx}
                              className="rounded-full px-3 py-1 border border-aqua-border bg-white font-display text-xs font-medium text-forest"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {course.skills_covered?.length > 0 && (
              <div className="rounded-3xl bg-forest-gradient text-white p-7 shadow-brand-lg space-y-4">
                <span className="ch-pill">Skills & Capabilities Covered</span>
                <ul className="space-y-3 text-sm text-white/90 pt-1">
                  {course.skills_covered.map((skill, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-aqua-pill mt-0.5 stroke-[2.75]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.learning_outcomes?.length > 0 && (
              <div className="rounded-3xl border border-aqua-border bg-brand-wash p-7 shadow-brand space-y-4">
                <span className="ch-pill-soft">Learning Outcomes</span>
                <ul className="space-y-3 text-sm text-ink-700">
                  {course.learning_outcomes.map((out, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua-pill font-display text-[11px] font-bold text-forest-950">
                        0{idx + 1}
                      </span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.instructor && (
              <div className="ch-card p-6 space-y-4">
                <span className="ch-pill-soft">Course Instructor</span>
                <div className="flex items-center gap-4">
                  <img
                    src={course.instructor.photo_url}
                    alt={course.instructor.name}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover object-top border border-aqua-border bg-aqua-mist"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-900">
                      {course.instructor.name}
                    </h3>
                    <p className="text-xs font-semibold text-forest">
                      {course.instructor.designation}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-ink-600 leading-relaxed">
                  {course.instructor.biography}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Enquiry Form */}
      <section className="py-20 bg-aqua-mist/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="ch-pill">Track Enquiry</span>
            <h2 className="font-display text-3xl font-extrabold tracking-editorial">
              <span className="text-forest">Enquire About</span>{" "}
              <span className="text-ink-900">{course.title}</span>
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Pre-selected for {course.title}. Register interest so our IT training desk can notify you upon cohort confirmation.
            </p>
          </div>
          <div className="lg:col-span-8 rounded-3xl border border-aqua-border bg-white p-6 sm:p-10 shadow-brand-lg">
            <DivisionEnquiryForm
              initialDivision="creative_it"
              preselectedCourseSlug={course.slug}
              sourcePage={`/it-training/${course.slug}`}
            />
          </div>
        </div>
      </section>
    </>
  );
};
