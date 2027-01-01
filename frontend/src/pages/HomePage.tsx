import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Play, Check, Sparkles, BookOpen, Code2 } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type {
  AcademicProgram,
  Achievement,
  FacultyMember,
  GalleryItem,
  HomepageContent,
  ITCategory,
  Testimonial,
} from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { LightboxModal } from "../components/common/LightboxModal";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";
import { Reveal } from "../components/ui/Reveal";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

/**
 * Splits a display headline into Cerebral Heights' signature dual-tone
 * color pairing (Deep Forest Teal + Crisp Charcoal Ink, or White + Aqua on dark surfaces).
 */
function splitHeadline(text: string): [string, string] {
  const clean = text.trim();
  const sentenceBreak = clean.indexOf(". ");
  if (sentenceBreak !== -1 && sentenceBreak < clean.length - 3) {
    return [clean.slice(0, sentenceBreak + 1), clean.slice(sentenceBreak + 2)];
  }
  const words = clean.split(/\s+/);
  if (words.length <= 2) return [words[0] || clean, words.slice(1).join(" ")];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export const HomePage: React.FC = () => {
  const [home, setHome] = useState<HomepageContent | null>(null);
  const [programs, setPrograms] = useState<AcademicProgram[]>([]);
  const [categories, setCategories] = useState<ITCategory[]>([]);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const [activeProgramIdx, setActiveProgramIdx] = useState(0);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAll = async () => {
    setLoading(true);
    setError("");
    try {
      const [
        homeData,
        progData,
        catData,
        facData,
        galData,
        achData,
        testData,
      ] = await Promise.all([
        chApi.getHomepageContent(),
        chApi.getAcademicPrograms(),
        chApi.getITCategories(),
        chApi.getFaculty(),
        chApi.getGallery(),
        chApi.getAchievements(),
        chApi.getTestimonials(),
      ]);
      setHome(homeData);
      setPrograms(progData);
      setCategories(catData);
      setFaculty(facData);
      setGallery(galData);
      setAchievements(achData);
      setTestimonials(testData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  if (loading) {
    return <EditorialLoadingState label="Loading Cerebral Heights..." />;
  }

  if (error || !home) {
    return <EditorialErrorState message={error || "Content unavailable"} onRetry={loadAll} />;
  }

  const previewProgram = programs[activeProgramIdx] || programs[0];
  const activeCategory = categories[activeCategoryIdx] || categories[0];
  const activeTestimonial = testimonials[activeTestimonialIdx] || testimonials[0];

  const [heroPart1, heroPart2] = splitHeadline(home.hero_headline);
  const [introPart1, introPart2] = splitHeadline(home.intro_headline);
  const [divPart1, divPart2] = splitHeadline(home.divisions_headline);
  const [itPart1, itPart2] = splitHeadline(home.creative_it_headline);
  const [appPart1, appPart2] = splitHeadline(home.approach_headline);
  const [ctaPart1, ctaPart2] = splitHeadline(home.admission_cta_headline);

  return (
    <>
      <SEOHead
        description="Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development."
      />

      {/* =====================================================================
          SECTION 01 — HERO (Brand Dual-Tone Display, Aqua Pill, CH Watermark)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-brand-wash">
        {/* Signature soft aqua radial highlight & giant isometric CH watermark */}
        <div className="pointer-events-none absolute inset-0 bg-brand-hero" aria-hidden="true" />
        <CHWatermark
          variant="light"
          className="absolute right-4 top-16 w-[340px] sm:w-[460px] lg:right-16 lg:top-10 lg:w-[540px]"
        />

        <div className="ch-container relative z-10 pt-10 pb-14 lg:pt-16 lg:pb-20">
          {/* Top Brand Pill Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 lg:mb-12">
            <span className="ch-pill shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-forest" />
              <span>{home.hero_eyebrow}</span>
            </span>
            <span className="ch-pill-soft">
              Est. ~7 Years · Dhaka, Bangladesh
            </span>
          </div>

          {/* Hero Split: Bold Dual-Tone Headline + Rounded Full-Color Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <h1 className="font-display text-[2.55rem] sm:text-6xl xl:text-[4.35rem] font-extrabold leading-[1.05] tracking-tightest">
                  <span className="text-forest">{heroPart1}</span>{" "}
                  {heroPart2 && <span className="text-ink-900">{heroPart2}</span>}
                </h1>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="max-w-xl text-base sm:text-xl leading-relaxed text-ink-600 font-normal">
                  {home.hero_supporting_copy}
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Button to="/admissions" variant="forest" size="lg" arrow="up-right">
                    Book a Trial / Enquire
                  </Button>
                  <Button to="/academics" variant="outline" size="lg" arrow="right">
                    Browse Programs
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.14}>
                <figure className="group rounded-3xl border border-aqua-border bg-white p-2.5 shadow-brand-lg overflow-hidden">
                  <div className="aspect-[16/11] overflow-hidden rounded-2xl">
                    <img
                      src={home.hero_image_url}
                      alt={home.hero_image_caption}
                      className="h-full w-full object-cover ch-brand-image"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-3 pt-3 pb-1 text-xs font-display font-semibold text-forest">
                    <span className="truncate">{home.hero_image_caption}</span>
                    <span className="rounded-full bg-aqua-pill px-2.5 py-0.5 text-[10px] font-bold text-forest-950 shrink-0 ml-3">
                      CH Campus
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* Dual-Division Gateway Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 lg:mt-16">
            {/* Division 01: Academic Education */}
            <div className="rounded-3xl border border-aqua-border bg-white p-7 sm:p-9 shadow-brand hover:shadow-brand-lg transition-all flex flex-col justify-between gap-7">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ch-pill-soft">
                    <BookOpen className="h-3.5 w-3.5 text-teal" />
                    Academic Education
                  </span>
                  <span className="rounded-full bg-aqua-pill/70 px-3 py-1 font-display text-xs font-bold text-forest-950">
                    Class 4 — A Levels
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-ink-900">
                  School & International Curriculum
                </h2>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {home.hero_academic_summary}
                </p>
              </div>
              <div>
                <Button to="/academics" variant="forest" arrow="right">
                  {home.hero_academic_cta}
                </Button>
              </div>
            </div>

            {/* Division 02: IT Training (Signature Deep Forest Teal Card + Aqua CTA) */}
            <div className="relative overflow-hidden rounded-3xl bg-forest-gradient text-white p-7 sm:p-9 shadow-brand-lg flex flex-col justify-between gap-7">
              <CHWatermark
                variant="dark"
                className="absolute -right-8 -bottom-8 w-52 opacity-50"
              />
              <div className="relative z-10 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ch-pill-dark">
                    <Code2 className="h-3.5 w-3.5 text-aqua-pill" />
                    IT Training Division
                  </span>
                  <span className="text-xs font-display font-semibold text-aqua-pill">
                    Digital & Technical Skills
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-white">
                  Practical Tech & Creative Skills
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {home.hero_creative_it_summary}
                </p>
              </div>
              <div className="relative z-10">
                <Button to="/it-training" variant="aqua" arrow="right">
                  {home.hero_creative_it_cta}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Cerebral Heights Solid Deep Forest Bottom Anchor Bar */}
        <div className="bg-forest text-white py-4">
          <div className="ch-container flex flex-wrap items-center justify-center sm:justify-between gap-3 text-center sm:text-left">
            <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Build a Strong Foundation for School, IGCSE, O/A Levels & Future Tech Skills
            </p>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full bg-aqua-pill px-4 py-1 font-display text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-white transition-colors"
            >
              <span>Admissions Open</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — WHY CHOOSE CEREBRAL HEIGHTS (Checkmark Highlights + Study Photos)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/60">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Content & Brand Checkmarks */}
            <div className="lg:col-span-7 space-y-6">
              <span className="ch-pill">Why Choose Cerebral Heights?</span>
              <Reveal>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial leading-[1.08]">
                  <span className="text-ink-900">{introPart1}</span>{" "}
                  {introPart2 && <span className="text-forest">{introPart2}</span>}
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="text-base sm:text-lg leading-relaxed text-forest-900 font-medium rounded-2xl bg-aqua-mist border border-aqua-border p-5">
                  {home.intro_lead}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-ink-600">
                  {home.intro_body}
                </p>
              </Reveal>

              {/* Signature Deep Forest Teal Checkmark List (matching brand poster style) */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  ["Strong Academic Foundations", "Class 4–10, IGCSE, O & A Levels"],
                  ["Regular Progress Monitoring", "Diagnostic reviews & steady feedback"],
                  ["Interactive Learning", "Small-group clarity over rote cramming"],
                  ["Practical IT & Digital Skills", "Hands-on design, web, coding & AI"],
                ].map(([boldTitle, sub], idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-aqua-border/80 bg-white p-3.5 shadow-sm"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua-soft text-forest">
                      <Check className="h-4 w-4 stroke-[2.75]" />
                    </span>
                    <div className="text-sm">
                      <p className="font-display font-bold text-ink-900">{boldTitle}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Button to="/about" variant="outline" size="md" arrow="up-right">
                  Read Our Story
                </Button>
              </div>
            </div>

            {/* Right Rounded Full-Color Photographic Composition */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal delay={0.12}>
                <div className="group rounded-3xl border border-aqua-border overflow-hidden bg-aqua-mist p-2 shadow-brand">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={home.intro_primary_image_url}
                      alt="Academic study texts and notes at Cerebral Heights"
                      loading="lazy"
                      className="w-full aspect-[16/11] object-cover ch-brand-image"
                    />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="group ml-auto w-11/12 rounded-3xl bg-forest text-white p-3 shadow-brand-lg">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={home.intro_secondary_image_url}
                      alt="Modern IT Training digital workstation"
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover ch-brand-image"
                    />
                  </div>
                  <p className="px-2 pt-3 pb-1 font-display text-xs font-semibold tracking-wide text-aqua-pill flex items-center justify-between">
                    <span>Academic Depth × Practical Technology</span>
                    <span className="text-white/75">Rasulpur R/A, Dhonia</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — TWO CORE DIVISIONS (Brand Light & Deep Forest Cards)
      ===================================================================== */}
      <section className="border-b border-aqua-border/70 bg-brand-wash">
        <div className="ch-container py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="space-y-3">
              <span className="ch-pill-soft">Our Two Core Divisions</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial max-w-2xl">
                <span className="text-forest">{divPart1}</span>{" "}
                {divPart2 && <span className="text-ink-900">{divPart2}</span>}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ink-600 max-w-sm">
              Two clear educational pathways focused on deep conceptual understanding and practical real-world skills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Academic Division Card */}
            <div className="lg:col-span-6 rounded-3xl border border-aqua-border bg-white p-8 sm:p-11 shadow-brand flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-aqua-border/70 pb-4">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-forest">
                    Division 01 · Academic Education
                  </span>
                  <span className="rounded-full bg-aqua-soft border border-aqua-border px-3 py-1 font-display text-xs font-semibold text-forest">
                    School & International
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-ink-900">
                  Strong Understanding & Exam Prep
                </h3>
                <p className="text-ink-600 text-sm sm:text-base leading-relaxed">
                  Focused on clear concepts, planned lessons, and steady practice for school and international exams.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="rounded-2xl bg-aqua-mist/80 p-4 border border-aqua-border/60">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-forest mb-3">
                      Academic Levels
                    </p>
                    <ul className="space-y-2 text-sm font-medium text-ink-800">
                      {[
                        "School Programs (Class 4–10)",
                        "Cambridge / Edexcel IGCSE",
                        "GCE O Levels",
                        "GCE AS & A Levels",
                      ].map((lvl) => (
                        <li key={lvl} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-forest shrink-0 stroke-[2.5]" />
                          <span>{lvl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-aqua-mist/80 p-4 border border-aqua-border/60">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-forest mb-3">
                      Core Subjects
                    </p>
                    <ul className="space-y-2 text-sm font-medium text-ink-800">
                      {[
                        "Mathematics",
                        "Physics & Chemistry",
                        "Biology",
                        "English & Bangla",
                      ].map((subj) => (
                        <li key={subj} className="flex items-center gap-2.5">
                          <span className="h-2 w-2 rounded-full bg-teal shrink-0" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-aqua-border/70 flex flex-wrap items-center justify-between gap-4">
                <Button to="/academics" variant="forest" arrow="right">
                  Academic Curriculum
                </Button>
                <Link
                  to="/admissions?division=academic"
                  className="font-display text-xs font-bold uppercase tracking-wider text-forest hover:text-teal transition-colors"
                >
                  Academic Enquiry →
                </Link>
              </div>
            </div>

            {/* IT Training Division Card */}
            <div className="lg:col-span-6 rounded-3xl bg-forest-gradient text-white p-8 sm:p-11 shadow-brand-lg flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill">
                    Division 02 · IT Training
                  </span>
                  <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 font-display text-xs font-semibold text-white">
                    Skills Initiative
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-white">
                  Practical Digital & Tech Skills
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  Hands-on training in graphic design, web development, coding, digital media, and AI tools.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill mb-3">
                      Course Areas
                    </p>
                    <ul className="space-y-2 text-sm font-medium text-white">
                      {[
                        "Graphic & UI/UX Design",
                        "Web Development",
                        "Programming",
                        "Motion, Media & AI",
                      ].map((area) => (
                        <li key={area} className="flex items-center gap-2.5">
                          <span className="h-2 w-2 rounded-full bg-aqua-pill shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill mb-3">
                      How You Learn
                    </p>
                    <ul className="space-y-2 text-sm text-white/85">
                      {[
                        "Real project practice",
                        "Step-by-step tools",
                        "Guided studio sessions",
                        "Updated batch schedules",
                      ].map((how) => (
                        <li key={how} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-aqua-pill shrink-0 stroke-[2.5]" />
                          <span>{how}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <Button to="/it-training" variant="aqua" arrow="right">
                  IT Training Catalogue
                </Button>
                <Link
                  to="/admissions?division=creative_it"
                  className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill hover:underline"
                >
                  Register Track Interest →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — ACADEMIC PROGRAMS (Interactive Rounded Curriculum Matrix)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="ch-pill">Academic Education</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
                <span className="text-forest">Academic</span>{" "}
                <span className="text-ink-900">Programs</span>
              </h2>
            </div>
            <Button to="/academics" variant="outline" size="sm" arrow="up-right">
              View Complete Academic Directory
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns: Interactive Rounded Program Cards */}
            <div className="lg:col-span-8 space-y-4">
              {programs.map((program, idx) => {
                const isActive = idx === activeProgramIdx;
                return (
                  <Link
                    key={program.id}
                    to={`/academics/${program.slug}`}
                    onMouseEnter={() => setActiveProgramIdx(idx)}
                    onFocus={() => setActiveProgramIdx(idx)}
                    className={`group block rounded-2xl border p-5 sm:p-6 transition-all ${
                      isActive
                        ? "border-teal bg-aqua-mist shadow-brand"
                        : "border-aqua-border/80 bg-white hover:border-teal/50 hover:bg-aqua-mist/40"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full bg-aqua-pill px-3 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-forest-950">
                            {program.tier_display}
                          </span>
                          <span className="text-xs font-medium text-ink-500">
                            {program.curriculum_framework}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-editorial text-ink-900 flex flex-wrap items-baseline gap-2">
                          <span className="text-forest">{program.grade_label}</span>
                          <span className="text-ink-300 font-normal">·</span>
                          <span>{program.title}</span>
                        </h3>
                        <p className="text-sm text-ink-600 max-w-2xl leading-relaxed">
                          {program.short_summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
                        <span className="font-display text-xs font-semibold text-forest group-hover:underline">
                          Syllabus
                        </span>
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                            isActive
                              ? "bg-forest text-white"
                              : "bg-aqua-soft text-forest group-hover:bg-forest group-hover:text-white"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {program.subjects.length > 0 && (
                      <div className="mt-4 pt-3.5 border-t border-aqua-border/60 flex flex-wrap gap-x-4 gap-y-1.5">
                        {program.subjects.map((subj) => (
                          <span
                            key={subj.id}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700"
                          >
                            <span className="h-2 w-2 rounded-full bg-teal" />
                            {subj.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right 4 Columns: Sticky Rounded Preview Card */}
            {previewProgram && (
              <div className="lg:col-span-4 lg:sticky lg:top-28 rounded-3xl border border-aqua-border bg-brand-wash p-4 shadow-brand-lg">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={previewProgram.image_url}
                    alt={previewProgram.title}
                    className="h-full w-full object-cover ch-brand-image"
                  />
                </div>
                <div className="p-4 pt-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="ch-pill-soft">Program Focus</span>
                  </div>
                  <h4 className="font-display text-xl font-bold text-ink-900">
                    {previewProgram.tier_display}:{" "}
                    <span className="text-forest">{previewProgram.grade_label}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                    {previewProgram.tagline}
                  </p>
                  {previewProgram.learning_focus?.length > 0 && (
                    <ul className="space-y-2.5 border-t border-aqua-border pt-4 text-xs text-ink-700">
                      {previewProgram.learning_focus.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-forest shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="pt-2">
                    <Button
                      to={`/academics/${previewProgram.slug}`}
                      variant="forest"
                      size="sm"
                      arrow="right"
                      className="w-full"
                    >
                      Open {previewProgram.grade_label} Syllabus
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — IT TRAINING SHOWCASE (Deep Forest Teal Studio Showcase)
      ===================================================================== */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-forest-gradient text-white">
        <CHWatermark
          variant="dark"
          className="absolute -left-16 top-12 w-96 opacity-40"
        />

        <div className="ch-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-7 space-y-4">
              <span className="ch-pill">IT Training Division</span>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-white">{itPart1}</span>{" "}
                {itPart2 && <span className="text-aqua-pill">{itPart2}</span>}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end space-y-5">
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {home.creative_it_subcopy}
              </p>
              <div>
                <Button to="/it-training" variant="aqua" arrow="up-right">
                  Explore IT Training Programs
                </Button>
              </div>
            </div>
          </div>

          {/* Studio Discipline Selector + Interactive Rounded Split Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
            {/* Discipline Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {categories.map((cat, idx) => {
                const selected = idx === activeCategoryIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`w-full text-left rounded-2xl p-5 sm:p-6 border transition-all flex items-start justify-between gap-4 ${
                      selected
                        ? "bg-white text-ink-900 border-aqua-pill shadow-brand-lg"
                        : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="space-y-1">
                      <span
                        className={`font-display text-[11px] font-bold uppercase tracking-wider block ${
                          selected ? "text-teal" : "text-aqua-pill"
                        }`}
                      >
                        {cat.code || `Track 0${idx + 1}`}
                      </span>
                      <span
                        className={`font-display text-xl sm:text-2xl font-bold block ${
                          selected ? "text-forest" : "text-white"
                        }`}
                      >
                        {cat.name}
                      </span>
                      <span
                        className={`text-xs block max-w-sm ${
                          selected ? "text-ink-600" : "text-white/70"
                        }`}
                      >
                        {cat.tagline}
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 h-3 w-3 rounded-full shrink-0 ${
                        selected ? "bg-teal" : "border border-white/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Category Detail & Editable Tracks */}
            {activeCategory && (
              <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-forest-950/65 backdrop-blur-sm p-6 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-7 space-y-3">
                      <span className="ch-pill-dark">Course Category</span>
                      <h3 className="font-display text-3xl font-bold text-white">
                        {activeCategory.name}
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {activeCategory.description}
                      </p>
                    </div>
                    <div className="sm:col-span-5 rounded-2xl border border-white/15 overflow-hidden">
                      <img
                        src={activeCategory.image_url}
                        alt={activeCategory.name}
                        loading="lazy"
                        className="w-full aspect-[16/11] object-cover ch-brand-image"
                      />
                    </div>
                  </div>

                  {/* Tracks within selected category */}
                  <div className="space-y-3 pt-5 border-t border-white/15">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill">
                        Courses in {activeCategory.name}
                      </span>
                      <span className="text-xs text-white/65">
                        Dates announced before batches open
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {activeCategory.courses.map((course) => (
                        <Link
                          key={course.id}
                          to={`/it-training/${course.slug}`}
                          className="group rounded-2xl border border-white/15 bg-white/5 p-5 hover:border-aqua-pill hover:bg-white/10 transition-all flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2">
                            <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-aqua-pill">
                              {course.availability_display}
                            </span>
                            <h4 className="font-display text-lg font-bold text-white group-hover:text-aqua-pill transition-colors">
                              {course.title}
                            </h4>
                            <p className="text-xs text-white/70 line-clamp-2">
                              {course.short_description}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-aqua-pill">
                            <span>View Track Outline</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/15 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-white/70">
                  <span>
                    Courses open for admission only once batch dates are confirmed.
                  </span>
                  <Link
                    to="/it-training"
                    className="text-aqua-pill hover:underline font-display font-semibold shrink-0"
                  >
                    All {categories.reduce((acc, c) => acc + c.course_count, 0)} Courses →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — OUR APPROACH (Clean Rounded Pillar Grid)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-5">
                <span className="ch-pill-soft">Our Teaching Approach</span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial leading-tight">
                  <span className="text-forest">{appPart1}</span>{" "}
                  {appPart2 && <span className="text-ink-900">{appPart2}</span>}
                </h2>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {home.approach_intro}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {home.approach_pillars.map((pillar) => (
                <Reveal key={pillar.id}>
                  <div className="h-full rounded-2xl border border-aqua-border bg-aqua-mist/50 p-6 space-y-3 hover:bg-white hover:shadow-brand transition-all">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-aqua-pill font-display text-xs font-bold text-forest-950">
                        {pillar.index_label}
                      </span>
                      <span className="rounded-full bg-white border border-aqua-border px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-forest">
                        {pillar.division_focus}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink-900">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — FACULTY AND TRAINERS (Warm Rounded Profile Cards)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-brand-wash border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="ch-pill">Meet Our Educators</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
                <span className="text-ink-900">Faculty &</span>{" "}
                <span className="text-forest">Trainers</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-600 max-w-2xl">
                Experienced academic teachers for school classes, IGCSE, and O/A Levels alongside industry practitioners leading our IT Training studios.
              </p>
            </div>
            <Button to="/faculty" variant="forest" size="sm" arrow="right">
              Full Faculty Directory
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {faculty.slice(0, 5).map((member) => (
              <article
                key={member.id}
                className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="p-2 pb-0">
                    <div className="aspect-[4/4.5] overflow-hidden rounded-xl bg-aqua-mist relative">
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top ch-brand-image"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-forest/90 backdrop-blur-sm text-white px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider">
                        {member.profile_type_display}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="font-display text-[11px] font-bold uppercase tracking-wider text-teal">
                      {member.subject_or_specialization}
                    </p>
                    <h3 className="font-display text-lg font-bold leading-snug text-ink-900">
                      {member.name}
                    </h3>
                    <p className="text-xs text-ink-600">{member.designation}</p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-aqua-border/70 bg-aqua-mist/60 flex items-center justify-between text-[11px] font-display font-semibold text-forest">
                  <span>{member.division_display}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — CAMPUS LIFE (Rounded Full-Color Photo Mosaic + Lightbox)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="ch-pill-soft">Photos & Spaces</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
                <span className="text-forest">Campus</span>{" "}
                <span className="text-ink-900">Life</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-600 max-w-xl">
                Classrooms, study sessions, computer desks, and workshops in Rasulpur R/A, Dhonia, Dhaka. Click any photo to view it larger.
              </p>
            </div>
            <Button to="/campus-life" variant="outline" size="sm" arrow="up-right">
              Explore Gallery & Events
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {gallery.slice(0, 5).map((item, idx) => {
              const colSpan =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5"
                  : "md:col-span-4";
              const aspectClass =
                idx === 0 || idx === 1 ? "aspect-[16/10]" : "aspect-[4/3]";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group text-left ch-card ch-card-hover overflow-hidden focus:outline-none focus:ring-2 focus:ring-teal ${colSpan}`}
                >
                  <div className={`${aspectClass} overflow-hidden relative`}>
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover ch-brand-image"
                    />
                    {item.media_type === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center bg-forest-950/35">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-aqua-pill text-forest-950 shadow-brand">
                          <Play className="h-5 w-5 fill-current" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 sm:p-5 bg-white flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-display text-[11px] font-bold uppercase tracking-wider text-teal block">
                        {item.category_display}
                      </span>
                      <span className="font-display text-base font-bold text-ink-900">
                        {item.title}
                      </span>
                    </div>
                    <span className="rounded-full bg-aqua-soft px-3 py-1 font-display text-[11px] font-semibold text-forest group-hover:bg-forest group-hover:text-white transition-colors shrink-0">
                      View +
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — ACHIEVEMENTS (Verified Milestones)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-aqua-mist border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <span className="ch-pill">Verified Records</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
                <span className="text-ink-900">Achievements &</span>{" "}
                <span className="text-forest">Milestones</span>
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                We only share real, verified exam results, student projects, and awards—never made-up numbers.
              </p>
              <Button to="/achievements" variant="outline" size="sm" arrow="right">
                View Achievements
              </Button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.slice(0, 4).map((ach) => (
                <article
                  key={ach.id}
                  className="ch-card p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-display">
                      <span className="font-bold uppercase tracking-wider text-teal">
                        {ach.category_display}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                          ach.is_verified
                            ? "bg-aqua-pill text-forest-950"
                            : "bg-aqua-mist border border-aqua-border text-ink-600"
                        }`}
                      >
                        {ach.is_verified ? "Verified Record" : "Archive Registry"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink-900">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {ach.summary}
                    </p>
                  </div>
                  <div className="border-t border-aqua-border/70 pt-3 flex items-center justify-between font-display text-xs font-medium text-ink-500">
                    <span className="text-forest">{ach.division_display}</span>
                    <span>{ach.year_label}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — TESTIMONIALS
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-6">
              <span className="ch-pill-soft">Community Feedback</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
                <span className="text-forest">What Our</span>{" "}
                <span className="text-ink-900">Community Says</span>
              </h2>
              <div className="flex flex-col gap-2">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`rounded-xl py-3.5 px-4 text-left flex items-center justify-between font-display text-sm transition-all ${
                      idx === activeTestimonialIdx
                        ? "bg-forest text-white font-semibold shadow-sm"
                        : "bg-aqua-mist/70 text-ink-600 hover:bg-aqua-soft hover:text-forest"
                    }`}
                  >
                    <span>{t.role_category_display}</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        idx === activeTestimonialIdx ? "bg-aqua-pill" : "bg-aqua-border"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {activeTestimonial && (
              <div className="lg:col-span-8 rounded-3xl border border-aqua-border p-8 sm:p-14 bg-brand-wash shadow-brand space-y-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ch-pill-soft">
                    {activeTestimonial.role_category_display}
                  </span>
                  {activeTestimonial.is_placeholder && (
                    <span className="rounded-full border border-aqua-border bg-white px-3 py-1 font-display text-[11px] font-semibold text-ink-500">
                      Coming Soon
                    </span>
                  )}
                </div>
                <blockquote className="font-display text-xl sm:text-3xl font-semibold leading-relaxed tracking-editorial text-ink-900">
                  “{activeTestimonial.quote}”
                </blockquote>
                <div className="border-t border-aqua-border pt-5">
                  <p className="font-display text-base font-bold text-forest">
                    {activeTestimonial.author_name}
                  </p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {activeTestimonial.role_detail}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — ADMISSION CTA (Signature Brand Deep Forest Banner)
      ===================================================================== */}
      <section className="py-20 lg:py-24 bg-brand-wash">
        <div className="ch-container">
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-14 lg:p-16 bg-forest-gradient text-white shadow-brand-lg">
            <CHWatermark
              variant="dark"
              className="absolute -right-10 -bottom-10 w-80 sm:w-96 opacity-50"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7 space-y-5">
                <span className="ch-pill">
                  Admissions & Trial Classes
                </span>
                <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tightest">
                  <span className="text-white">{ctaPart1}</span>{" "}
                  {ctaPart2 && <span className="text-aqua-pill">{ctaPart2}</span>}
                </h2>
                <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                  {home.admission_cta_subcopy}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 lg:justify-end">
                <Button
                  to="/admissions?division=academic"
                  variant="aqua"
                  size="lg"
                  arrow="up-right"
                  className="w-full sm:w-auto"
                >
                  Academic Admission
                </Button>
                <Button
                  to="/admissions?division=creative_it"
                  variant="outline-dark"
                  size="lg"
                  arrow="up-right"
                  className="w-full sm:w-auto"
                >
                  IT Training Enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={gallery.slice(0, 5)}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </>
  );
};
