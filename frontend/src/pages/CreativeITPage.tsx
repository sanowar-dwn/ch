import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Info, Check } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type {
  CreativeITOverview,
  FacultyMember,
  Testimonial,
} from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";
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

  const words = overview.headline.trim().split(/\s+/);
  const mid = Math.ceil(words.length / 2);
  const head1 = words.slice(0, mid).join(" ");
  const head2 = words.slice(mid).join(" ");

  return (
    <>
      <SEOHead
        title="IT Training — Practical Digital & Technology Skills"
        description="IT Training at Cerebral Heights in Dhaka is a modern digital skills development initiative spanning Design, Web Development, Programming, Digital Media, and AI."
        keywords="IT Training in Dhaka, Digital Skills Training, Cerebral Heights Dhaka"
      />

      {/* Deep Forest Teal Brand Studio Masthead */}
      <section className="relative overflow-hidden bg-forest-gradient text-white py-16 lg:py-24">
        <CHWatermark
          variant="dark"
          className="absolute right-8 top-10 w-80 sm:w-[440px] opacity-50"
        />
        <div className="ch-container relative z-10 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="ch-pill">
              Division 02 · IT Training & Digital Skills
            </span>
            <span className="ch-pill-dark">
              Rasulpur R/A, Dhonia, Dhaka
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold tracking-tightest leading-[1.04]">
                <span className="text-white">{head1}</span>{" "}
                {head2 && <span className="text-aqua-pill">{head2}</span>}
              </h1>
              <p className="text-base sm:text-xl text-white/80 max-w-2xl leading-relaxed">
                Practical skills in design, coding, web development, digital media, and AI—taught clearly from the ground up.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button to="#it-training-enquiry" variant="aqua" size="lg" arrow="right">
                Register Track Interest
              </Button>
            </div>
          </div>

          {/* Transparent Institutional Catalogue Notice */}
          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-5 sm:p-6 flex items-start gap-3.5">
            <Info className="h-5 w-5 text-aqua-pill shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {overview.catalog_notice}
            </p>
          </div>
        </div>
      </section>

      {/* Training Categories */}
      <section className="py-16 lg:py-20 bg-brand-wash border-b border-aqua-border/70">
        <div className="ch-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="ch-pill-soft">Course Areas</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                <span className="text-forest">Training</span>{" "}
                <span className="text-ink-900">Categories</span>
              </h2>
            </div>
            <span className="font-display text-xs font-semibold text-ink-500">
              Click a category to filter tracks · Updated as batches open
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {overview.categories.map((cat) => {
              const isSelected = activeCategorySlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setActiveCategorySlug((prev) =>
                      prev === cat.slug ? "all" : cat.slug
                    )
                  }
                  className={`text-left rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-all ${
                    isSelected
                      ? "bg-forest text-white border-forest shadow-brand-lg"
                      : "bg-white text-ink-900 border-aqua-border hover:border-teal hover:shadow-brand"
                  }`}
                >
                  <div className="space-y-2.5">
                    <span
                      className={`font-display text-xs font-bold uppercase tracking-wider ${
                        isSelected ? "text-aqua-pill" : "text-teal"
                      }`}
                    >
                      {cat.code}
                    </span>
                    <h3 className="font-display text-xl font-bold">
                      {cat.name}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? "text-white/80" : "text-ink-500"
                      }`}
                    >
                      {cat.tagline}
                    </p>
                  </div>
                  <span
                    className={`font-display text-xs font-bold uppercase tracking-wider ${
                      isSelected ? "text-aqua-pill" : "text-forest"
                    }`}
                  >
                    {cat.course_count} {cat.course_count === 1 ? "Track" : "Tracks"} →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Editable Course Catalogue */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="ch-pill">Planned Courses</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
                <span className="text-ink-900">Course</span>{" "}
                <span className="text-forest">Catalogue</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategorySlug("all")}
                className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                  activeCategorySlug === "all"
                    ? "bg-forest text-white shadow-sm"
                    : "border border-aqua-border bg-aqua-mist text-ink-700 hover:border-forest hover:text-forest"
                }`}
              >
                All Tracks ({overview.courses.length})
              </button>
              {overview.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategorySlug(cat.slug)}
                  className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                    activeCategorySlug === cat.slug
                      ? "bg-forest text-white shadow-sm"
                      : "border border-aqua-border bg-aqua-mist text-ink-700 hover:border-forest hover:text-forest"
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
                className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-aqua-border/70">
                    <div className="sm:col-span-5 p-3 pb-0 sm:pb-3 sm:pr-0">
                      <div className="h-full aspect-[16/10] sm:aspect-auto overflow-hidden rounded-xl bg-aqua-mist">
                        <img
                          src={course.image_url}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover ch-brand-image"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-7 p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
                          {course.category_name}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 font-display text-[10.5px] font-bold ${
                            course.availability_status === "confirmed"
                              ? "bg-aqua-pill text-forest-950"
                              : "bg-aqua-mist border border-aqua-border text-forest"
                          }`}
                        >
                          {course.availability_display}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-editorial text-ink-900 group-hover:text-forest transition-colors">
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
                        <p className="font-display text-xs font-bold uppercase tracking-wider text-forest mb-2.5">
                          Learning Objectives
                        </p>
                        <ul className="space-y-2 text-xs text-ink-700">
                          {course.learning_outcomes.slice(0, 2).map((obj, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <Check className="h-4 w-4 shrink-0 text-forest stroke-[2.5]" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-aqua-border/70 pt-4 text-xs">
                      <div>
                        <span className="font-display text-[10.5px] font-bold uppercase tracking-wider text-ink-400 block">
                          Duration (Editable)
                        </span>
                        <span className="font-medium text-ink-800">{course.duration}</span>
                      </div>
                      <div>
                        <span className="font-display text-[10.5px] font-bold uppercase tracking-wider text-ink-400 block">
                          Prerequisites (Editable)
                        </span>
                        <span className="font-medium text-ink-800">{course.prerequisites}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-aqua-mist/70 border-t border-aqua-border/70 flex items-center justify-between">
                  <Link
                    to={`/it-training/${course.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-forest hover:underline"
                  >
                    <span>Full Syllabus & Modules</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/admissions?division=creative_it&course=${course.slug}`}
                    className="font-display text-xs font-semibold text-teal hover:text-forest transition-colors"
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
      <section className="py-20 bg-aqua-mist/70 border-b border-aqua-border/70">
        <div className="ch-container space-y-16">
          {/* Student Project Showcase */}
          {overview.projects.length > 0 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="ch-pill-soft">Student Work</span>
                  <h2 className="font-display text-3xl font-extrabold tracking-editorial">
                    <span className="text-forest">Sample Project</span>{" "}
                    <span className="text-ink-900">Briefs</span>
                  </h2>
                </div>
                <p className="text-xs text-ink-500 max-w-md">
                  Example project ideas. Real student work will be added here as batches finish.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {overview.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="group ch-card overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-2.5 pb-0">
                        <div className="aspect-[16/10] overflow-hidden rounded-xl">
                          <img
                            src={proj.image_url}
                            alt={proj.title}
                            loading="lazy"
                            className="h-full w-full object-cover ch-brand-image"
                          />
                        </div>
                      </div>
                      <div className="p-6 space-y-2.5">
                        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
                          {proj.discipline_label}
                        </span>
                        <h3 className="font-display text-xl font-bold text-ink-900">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-ink-600 leading-relaxed">
                          {proj.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 py-3 border-t border-aqua-border/70 bg-aqua-mist/60 font-display text-xs font-medium text-ink-500">
                      {proj.attribution_label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructors & Testimonials Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-aqua-border">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="ch-pill-soft">Meet Our Trainers</span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                  <span className="text-ink-900">IT Trainers &</span>{" "}
                  <span className="text-forest">Studio Leads</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {instructors.map((inst) => (
                  <article
                    key={inst.id}
                    className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-2.5 pb-0">
                        <div className="aspect-[4/4.2] overflow-hidden rounded-xl bg-aqua-mist relative">
                          <img
                            src={inst.photo_url}
                            alt={inst.name}
                            loading="lazy"
                            className="h-full w-full object-cover object-top ch-brand-image"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-forest/90 backdrop-blur-sm text-white px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider">
                            {inst.profile_type_display}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 space-y-2">
                        <p className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
                          {inst.subject_or_specialization}
                        </p>
                        <h3 className="font-display text-lg font-bold text-ink-900">
                          {inst.name}
                        </h3>
                        <p className="text-xs font-semibold text-forest">
                          {inst.designation}
                        </p>
                        <p className="text-xs text-ink-500 leading-relaxed pt-1">
                          {inst.biography}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="ch-pill-soft">Participant Reflections</span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                  <span className="text-forest">Learner</span>{" "}
                  <span className="text-ink-900">Perspectives</span>
                </h2>
              </div>
              {testimonials[0] && (
                <div className="ch-card p-7 space-y-4">
                  <span className="rounded-full bg-aqua-soft border border-aqua-border px-3 py-1 font-display text-[10.5px] font-semibold text-forest inline-block">
                    {testimonials[0].is_placeholder
                      ? "CMS Verification Slot"
                      : "Verified Reflection"}
                  </span>
                  <p className="font-display text-lg font-semibold leading-relaxed text-ink-900">
                    “{testimonials[0].quote}”
                  </p>
                  <p className="text-xs text-ink-500 border-t border-aqua-border/70 pt-3">
                    <strong className="text-forest">{testimonials[0].author_name}</strong> ·{" "}
                    {testimonials[0].role_detail}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Teal Course Enquiry Section */}
      <section id="it-training-enquiry" className="relative overflow-hidden py-20 lg:py-28 bg-forest-gradient text-white">
        <CHWatermark
          variant="dark"
          className="absolute -left-12 bottom-0 w-80 opacity-40"
        />
        <div className="ch-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="ch-pill">Course Enquiry</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Register Interest in <span className="text-aqua-pill">IT Training</span>
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Pick a course you are interested in and we will let you know when batch dates and schedules are ready.
            </p>
          </div>
          <div className="lg:col-span-8 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-10 shadow-brand-lg">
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
