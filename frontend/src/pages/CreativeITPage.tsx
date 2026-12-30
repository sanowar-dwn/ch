import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Info } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type {
  CreativeITOverview,
  FacultyMember,
  Testimonial,
} from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { Button } from "../components/ui/Button";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const CreativeITPage: React.FC = () => {
  const [overview, setOverview] = useState<CreativeITOverview | null>(null);
  const [instructors, setInstructors] = useState<FacultyMember[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [citData, facData, testData] = await Promise.all([
        chApi.getCreativeITOverview(),
        chApi.getFaculty({ division: "creative_it" }),
        chApi.getTestimonials({ role_category: "creative_it_student" }),
      ]);
      setOverview(citData);
      setInstructors(facData);
      setTestimonials(testData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <EditorialLoadingState label="Initializing IT Training curriculum catalogue..." />;
  if (error || !overview) return <EditorialErrorState message={error} onRetry={load} />;

  const filteredCourses =
    activeCategorySlug === "all"
      ? overview.courses
      : overview.courses.filter((c) => c.category_slug === activeCategorySlug);

  return (
    <>
      <SEOHead
        title="IT Training — Practical Digital & Technology Skills"
        description="IT Training at Cerebral Heights in Dhaka is a modern digital skills development initiative spanning Design, Web Development, Programming, Digital Media, and AI."
        keywords="IT Training in Dhaka, Digital Skills Training, Cerebral Heights Dhaka"
      />

      {/* Contemporary Studio Dark Masthead */}
      <section className="bg-black text-white border-b border-ink-800 py-16 lg:py-28">
        <div className="ch-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-800 pb-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 bg-mint" />
              <span className="ch-index-label-dark text-mint">
                Division 02 / IT Training · Skills Development Initiative
              </span>
            </div>
            <span className="font-mono text-[11px] text-ink-400">
              RASULPUR R/A, DHONIA, DHAKA
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-semibold tracking-tightest leading-[0.98]">
                {overview.headline}
              </h1>
              <p className="text-base sm:text-xl text-ink-300 max-w-2xl leading-relaxed">
                Practical technology, visual design, programming logic, and digital creation—structured with the same first-principles rigor that defines Cerebral Heights.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button to="#it-training-enquiry" variant="mint" size="lg" arrow="right">
                Register Track Interest
              </Button>
            </div>
          </div>

          {/* Transparent Institutional Catalogue Notice */}
          <div className="border border-ink-800 bg-ink-950 p-5 sm:p-6 flex items-start gap-3.5">
            <Info className="h-5 w-5 text-mint shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-ink-300 leading-relaxed">
              {overview.catalog_notice}
            </p>
          </div>
        </div>
      </section>

      {/* Training Categories Architecture */}
      <section className="py-16 lg:py-24 bg-ink-950 text-white border-b border-ink-800">
        <div className="ch-container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="ch-index-label-dark text-mint block mb-2">
                01 / Discipline Matrix
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold">
                Training Categories
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-400">
              Fully Editable via Django Admin
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-ink-800">
            {overview.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setActiveCategorySlug((prev) =>
                    prev === cat.slug ? "all" : cat.slug
                  )
                }
                className={`text-left border-r border-b border-ink-800 p-6 flex flex-col justify-between gap-6 transition-colors ${
                  activeCategorySlug === cat.slug
                    ? "bg-ink-900 border-b-mint"
                    : "bg-black hover:bg-ink-900/60"
                }`}
              >
                <div className="space-y-3">
                  <span className="font-mono text-[11px] text-mint">{cat.code}</span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-ink-400 leading-relaxed">
                    {cat.tagline}
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-300">
                  {cat.course_count} {cat.course_count === 1 ? "Track" : "Tracks"} →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Editable Course Catalogue */}
      <section className="py-20 lg:py-28 bg-white text-black border-b border-black">
        <div className="ch-container space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="ch-index-label">02 / Editable Curriculum Tracks</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial">
                Course Catalogue
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategorySlug("all")}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                  activeCategorySlug === "all"
                    ? "border-black bg-black text-white"
                    : "border-ink-200 bg-white text-ink-600 hover:border-black"
                }`}
              >
                All Tracks ({overview.courses.length})
              </button>
              {overview.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategorySlug(cat.slug)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                    activeCategorySlug === cat.slug
                      ? "border-black bg-black text-white"
                      : "border-ink-200 bg-white text-ink-600 hover:border-black"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="border border-black bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-black">
                    <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden border-b sm:border-b-0 sm:border-r border-black bg-ink-100">
                      <img
                        src={course.image_url}
                        alt={course.title}
                        loading="lazy"
                        className="h-full w-full object-cover ch-editorial-image"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
                          {course.category_name}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                            course.availability_status === "confirmed"
                              ? "border-black bg-mint text-black"
                              : "border-ink-300 bg-ink-50 text-ink-700"
                          }`}
                        >
                          {course.availability_display}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-editorial">
                        {course.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                        {course.short_description}
                      </p>
                    </div>
                  </div>

                  {/* Learning Objectives & Editable Duration / Prerequisites */}
                  <div className="p-6 space-y-5">
                    {course.learning_outcomes?.length > 0 && (
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-index text-ink-400 mb-2">
                          Learning Objectives
                        </p>
                        <ul className="space-y-1.5 text-xs text-ink-700">
                          {course.learning_outcomes.slice(0, 2).map((obj, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-mint" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-ink-150 pt-4 text-xs">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-index text-ink-400 block">
                          Duration (Editable)
                        </span>
                        <span className="text-ink-800">{course.duration}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-index text-ink-400 block">
                          Prerequisites (Editable)
                        </span>
                        <span className="text-ink-800">{course.prerequisites}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-ink-50 border-t border-black flex items-center justify-between">
                  <Link
                    to={`/it-training/${course.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-black hover:underline"
                  >
                    <span>Full Syllabus & Modules</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/admissions?division=creative_it&course=${course.slug}`}
                    className="font-mono text-[11px] uppercase tracking-wider text-ink-600 hover:text-black"
                  >
                    Register Interest →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Instructors & Capstone Project Frameworks */}
      <section className="py-20 bg-ink-50 border-b border-black">
        <div className="ch-container space-y-16">
          {/* Student Project Showcase */}
          {overview.projects.length > 0 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="ch-index-label mb-2">03 / Studio Output</p>
                  <h2 className="font-display text-3xl font-semibold tracking-editorial">
                    Capstone Project Frameworks
                  </h2>
                </div>
                <p className="text-xs text-ink-500 max-w-md">
                  Representative curriculum project briefs. Replaced with verified student portfolio builds as confirmed cohorts graduate.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {overview.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="border border-black bg-white flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden border-b border-black">
                        <img
                          src={proj.image_url}
                          alt={proj.title}
                          loading="lazy"
                          className="h-full w-full object-cover ch-editorial-image"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
                          {proj.discipline_label}
                        </span>
                        <h3 className="font-display text-xl font-semibold">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-ink-600 leading-relaxed">
                          {proj.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 py-3 border-t border-ink-150 bg-ink-50 font-mono text-[10.5px] text-ink-500">
                      {proj.attribution_label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructors & Testimonials Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-ink-200">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="ch-index-label mb-2">04 / Studio Instruction</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  IT Trainers & Studio Leads
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {instructors.map((inst) => (
                  <div key={inst.id} className="border border-black bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-index text-ink-500">
                      <span>{inst.profile_type_display}</span>
                      {inst.is_placeholder && <span>CMS Seat</span>}
                    </div>
                    <h3 className="font-display text-lg font-semibold">{inst.name}</h3>
                    <p className="text-xs text-ink-600">{inst.subject_or_specialization}</p>
                    <p className="text-xs text-ink-500 leading-relaxed">{inst.biography}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="ch-index-label mb-2">05 / Participant Reflections</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Learner Perspectives
                </h2>
              </div>
              {testimonials[0] && (
                <div className="border border-black bg-white p-7 space-y-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-ink-200 bg-ink-50 text-ink-600">
                    {testimonials[0].is_placeholder
                      ? "CMS Verification Slot"
                      : "Verified Reflection"}
                  </span>
                  <p className="font-display text-lg leading-relaxed">
                    “{testimonials[0].quote}”
                  </p>
                  <p className="text-xs text-ink-500 border-t border-ink-150 pt-3">
                    {testimonials[0].author_name} · {testimonials[0].role_detail}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Studio Course Enquiry Section */}
      <section id="it-training-enquiry" className="py-20 lg:py-28 bg-black text-white">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="ch-index-label-dark text-mint">06 / Course Enquiry</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Register Interest in IT Training
            </h2>
            <p className="text-sm text-ink-300 leading-relaxed">
              Select a proposed track to receive direct notification from our Dhaka campus when cohort dates, schedules, and prerequisites are officially confirmed.
            </p>
          </div>
          <div className="lg:col-span-8 border border-ink-800 bg-ink-950 p-6 sm:p-10">
            <DivisionEnquiryForm
              initialDivision="creative_it"
              darkSurface
              sourcePage="/it-training"
            />
          </div>
        </div>
      </section>
    </>
  );
};
