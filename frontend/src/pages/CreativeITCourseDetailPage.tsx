import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { ITCourse } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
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

  // Target individual course SEO keywords ONLY when the course is officially confirmed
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

      {/* Dark Studio Header */}
      <section className="bg-black text-white border-b border-ink-800 py-14 lg:py-20">
        <div className="ch-container space-y-8">
          <Link
            to="/it-training"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-index text-ink-400 hover:text-mint"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to IT Training Catalogue</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-index text-mint">
                  {course.category_name}
                </span>
                <span className="px-2.5 py-1 border border-ink-700 bg-ink-900 font-mono text-[11px] text-ink-200">
                  {course.availability_display}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                {course.title}
              </h1>
              <p className="text-lg text-ink-300 max-w-2xl leading-relaxed">
                {course.tagline || course.short_description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-ink-800 overflow-hidden bg-ink-950">
                <img
                  src={course.image_url}
                  alt={course.title}
                  className="w-full aspect-[16/10] object-cover ch-editorial-image"
                />
              </div>
            </div>
          </div>

          {course.availability_status !== "confirmed" && (
            <div className="border border-ink-800 bg-ink-950 p-4 flex items-start gap-3 text-xs text-ink-300">
              <Info className="h-4 w-4 text-mint shrink-0 mt-0.5" />
              <span>
                This syllabus is structured as an editable IT Training curriculum track and is not advertised as currently running until officially confirmed by Cerebral Heights. Register interest below for upcoming cohort notifications.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Editable Metadata Strip (Duration, Prerequisites, Eligibility) */}
      <section className="border-b border-black bg-ink-50">
        <div className="ch-container grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink-200">
          <div className="py-6 md:pr-6 space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
              Duration (Editable)
            </span>
            <p className="font-display text-sm font-medium text-black">{course.duration}</p>
          </div>
          <div className="py-6 md:px-6 space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
              Eligibility
            </span>
            <p className="font-display text-sm font-medium text-black">{course.eligibility}</p>
          </div>
          <div className="py-6 md:pl-6 space-y-1">
            <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
              Prerequisites
            </span>
            <p className="font-display text-sm font-medium text-black">{course.prerequisites}</p>
          </div>
        </div>
      </section>

      {/* Introduction, Overview, Skills & Learning Outcomes */}
      <section className="py-16 lg:py-24 bg-white border-b border-ink-150">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="ch-index-label">01 / Track Introduction</p>
              <p className="text-base sm:text-lg text-black leading-relaxed">
                {course.introduction || course.short_description}
              </p>
            </div>
            {course.overview && (
              <div className="space-y-3 border-t border-ink-150 pt-6">
                <p className="ch-index-label">02 / Curriculum Overview</p>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {course.overview}
                </p>
              </div>
            )}

            {/* Modules */}
            {course.modules && course.modules.length > 0 && (
              <div className="space-y-5 border-t border-black pt-8">
                <p className="ch-index-label">03 / Curriculum Modules</p>
                <div className="divide-y divide-ink-200 border-y border-black">
                  {course.modules.map((mod) => (
                    <div key={mod.id} className="py-6 space-y-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs px-2 py-0.5 bg-black text-mint">
                          Module {mod.module_number}
                        </span>
                        <h3 className="font-display text-xl font-semibold">
                          {mod.title}
                        </h3>
                      </div>
                      {mod.summary && (
                        <p className="text-sm text-ink-600">{mod.summary}</p>
                      )}
                      {mod.topics?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {mod.topics.map((topic, idx) => (
                            <span
                              key={idx}
                              className="font-mono text-[11px] px-2.5 py-1 border border-ink-200 bg-ink-50 text-ink-700"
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
              <div className="border border-black bg-black text-white p-7 space-y-4">
                <span className="font-mono text-xs uppercase tracking-index text-mint">
                  Skills & Capabilities Covered
                </span>
                <ul className="space-y-2.5 text-sm text-ink-200">
                  {course.skills_covered.map((skill, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-mint" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.learning_outcomes?.length > 0 && (
              <div className="border border-black bg-ink-50 p-7 space-y-4">
                <span className="font-mono text-xs uppercase tracking-index text-black">
                  Learning Outcomes
                </span>
                <ul className="space-y-3 text-sm text-ink-700">
                  {course.learning_outcomes.map((out, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-black">0{idx + 1}</span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.instructor && (
              <div className="border border-ink-200 bg-white p-7 space-y-3">
                <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-400">
                  Assigned Studio Seat
                </span>
                <h3 className="font-display text-lg font-semibold">
                  {course.instructor.name}
                </h3>
                <p className="text-xs text-ink-500">{course.instructor.designation}</p>
                <p className="text-xs text-ink-600 leading-relaxed">
                  {course.instructor.biography}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Enquiry Form */}
      <section className="py-20 bg-ink-50">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="ch-index-label">04 / Track Enquiry</p>
            <h2 className="font-display text-3xl font-semibold tracking-editorial">
              Enquire About {course.title}
            </h2>
            <p className="text-sm text-ink-600 leading-relaxed">
              Pre-selected for {course.title}. Register interest so our IT training desk can notify you upon cohort confirmation.
            </p>
          </div>
          <div className="lg:col-span-8 border border-black bg-white p-6 sm:p-10">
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
