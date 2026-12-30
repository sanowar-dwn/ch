import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Play } from "lucide-react";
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
import { Reveal } from "../components/ui/Reveal";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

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
    return <EditorialLoadingState label="Composing Cerebral Heights editorial index..." />;
  }

  if (error || !home) {
    return <EditorialErrorState message={error || "Content unavailable"} onRetry={loadAll} />;
  }

  const previewProgram = programs[activeProgramIdx] || programs[0];
  const activeCategory = categories[activeCategoryIdx] || categories[0];
  const activeTestimonial = testimonials[activeTestimonialIdx] || testimonials[0];

  return (
    <>
      <SEOHead
        description="Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development."
      />

      {/* =====================================================================
          SECTION 01 — HERO (Asymmetric Architectural Split + Dual-Division Ledger)
      ===================================================================== */}
      <section className="border-b border-black bg-white">
        <div className="ch-container pt-8 pb-0 lg:pt-12">
          {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-150 pb-4 mb-10 lg:mb-14">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-mint" aria-hidden="true" />
              <span className="ch-index-label text-black">{home.hero_eyebrow}</span>
            </div>
            <span className="font-mono text-[11px] text-ink-400">
              EST. ~7 YEARS · DHAKA, BANGLADESH
            </span>
          </div>

          {/* Asymmetric Headline & Photographic Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 lg:pb-16">
            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <h1 className="font-display text-[2.65rem] sm:text-6xl xl:text-[4.85rem] font-semibold leading-[0.98] tracking-tightest text-black">
                  {home.hero_headline}
                </h1>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-ink-600 font-normal">
                  {home.hero_supporting_copy}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.14}>
                <figure className="group border border-black bg-ink-50 overflow-hidden">
                  <div className="aspect-[16/11] overflow-hidden">
                    <img
                      src={home.hero_image_url}
                      alt={home.hero_image_caption}
                      className="h-full w-full object-cover ch-editorial-image group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-4 py-2.5 border-t border-black bg-white font-mono text-[10.5px] uppercase tracking-wider text-ink-500">
                    <span className="truncate">{home.hero_image_caption}</span>
                    <span className="text-black shrink-0 ml-3">01</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Dual-Division Architectural Gateway Chambers */}
        <div className="border-t border-black">
          <div className="ch-container px-0 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 md:border-x border-black">
              {/* Division 01: Academic Education (White Surface) */}
              <div className="bg-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 border-b md:border-b-0 md:border-r border-black">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-index text-ink-500">
                      Division 01 · Classical Rigor
                    </span>
                    <span className="font-mono text-xs text-black">Class 4 — A Levels</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial">
                    Academic Education
                  </h2>
                  <p className="text-sm sm:text-base text-ink-600 max-w-md leading-relaxed">
                    {home.hero_academic_summary}
                  </p>
                </div>
                <div>
                  <Button to="/academics" variant="black" arrow="right">
                    {home.hero_academic_cta}
                  </Button>
                </div>
              </div>

              {/* Division 02: IT Training (Black Studio Surface + Surgical Mint CTA) */}
              <div className="bg-black text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-index text-mint">
                      <span className="h-1.5 w-1.5 bg-mint" />
                      Division 02 · Modern Capability
                    </span>
                    <span className="font-mono text-xs text-ink-300">Digital & Technical Skills</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial text-white">
                    IT Training
                  </h2>
                  <p className="text-sm sm:text-base text-ink-300 max-w-md leading-relaxed">
                    {home.hero_creative_it_summary}
                  </p>
                </div>
                <div>
                  <Button to="/it-training" variant="mint" arrow="right">
                    {home.hero_creative_it_cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — INTRODUCTION ("Education Beyond Boundaries.")
          Editorial Essay + Offset Two-Plate Photographic Study
      ===================================================================== */}
      <section className="py-20 lg:py-32 border-b border-ink-150 bg-white">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
            {/* Left Index Rail */}
            <div className="lg:col-span-3 space-y-6">
              <div className="lg:sticky lg:top-28 space-y-5">
                <p className="ch-index-label">02 / Institutional Thesis</p>
                <div className="h-[2px] w-10 bg-mint" />
                <p className="text-xs text-ink-500 leading-relaxed max-w-[220px]">
                  Approximately seven years of academic teaching in Rasulpur R/A, Dhonia, Dhaka—extended into contemporary digital education.
                </p>
              </div>
            </div>

            {/* Center Editorial Narrative */}
            <div className="lg:col-span-5 space-y-7">
              <Reveal>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial leading-[1.06]">
                  {home.intro_headline}
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="text-lg sm:text-xl leading-relaxed text-black font-normal border-l-2 border-mint pl-5">
                  {home.intro_lead}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-ink-600">
                  {home.intro_body}
                </p>
              </Reveal>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-display text-sm font-medium text-black border-b border-black pb-1 hover:border-mint transition-colors"
                >
                  <span>Read Our Institutional Story</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Asymmetric Photographic Composition */}
            <div className="lg:col-span-4 space-y-6">
              <Reveal delay={0.12}>
                <div className="border border-ink-200 overflow-hidden bg-ink-50">
                  <img
                    src={home.intro_primary_image_url}
                    alt="Classical academic study texts and notes"
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover ch-editorial-image"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="ml-auto w-4/5 border border-black bg-black text-white p-3">
                  <img
                    src={home.intro_secondary_image_url}
                    alt="Modern IT Training digital workstation"
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover ch-editorial-image"
                  />
                  <p className="pt-2.5 font-mono text-[10px] uppercase tracking-index text-ink-300">
                    Academic Depth × Practical Technology
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — TWO CORE DIVISIONS (Chiaroscuro Architectural Diptych)
      ===================================================================== */}
      <section className="border-b border-black bg-ink-50">
        <div className="ch-container py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-ink-200">
            <div>
              <p className="ch-index-label mb-3">03 / Dual-Division Architecture</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial max-w-2xl">
                {home.divisions_headline}
              </h2>
            </div>
            <p className="text-sm text-ink-600 max-w-sm">
              Distinct learning environments united by conceptual rigor and clear instructional standards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-black mt-12">
            {/* Academic Division Pane */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-12 lg:p-14 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between gap-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-ink-150 pb-4">
                  <span className="font-mono text-xs uppercase tracking-index text-black">
                    03.A — Academic Education
                  </span>
                  <span className="px-2.5 py-1 bg-ink-50 border border-ink-200 font-mono text-[11px]">
                    School & International
                  </span>
                </div>
                <h3 className="font-display text-3xl font-semibold tracking-editorial">
                  Conceptual Mastery & Examination Readiness
                </h3>
                <p className="text-ink-600 text-sm sm:text-base leading-relaxed">
                  Focused on deep conceptual understanding, structured syllabus progression, and calm analytical execution across national school classes and international board examinations.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="border-t border-black pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-index text-ink-400 mb-2">
                      Academic Levels
                    </p>
                    <ul className="space-y-1 text-sm font-medium">
                      <li>School Programs (Class 4–10)</li>
                      <li>Cambridge / Edexcel IGCSE</li>
                      <li>GCE O Levels</li>
                      <li>GCE AS & A Levels</li>
                    </ul>
                  </div>
                  <div className="border-t border-black pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-index text-ink-400 mb-2">
                      Core Subjects
                    </p>
                    <ul className="space-y-1 text-sm text-ink-700">
                      <li>Mathematics & Physics</li>
                      <li>Chemistry & Biology</li>
                      <li>English & Bangla</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-ink-150 flex flex-wrap items-center justify-between gap-4">
                <Button to="/academics" variant="outline" arrow="right">
                  Academic Curriculum
                </Button>
                <Link
                  to="/admissions?division=academic"
                  className="font-mono text-xs uppercase tracking-index text-black hover:underline"
                >
                  Academic Enquiry →
                </Link>
              </div>
            </div>

            {/* IT Training Division Pane */}
            <div className="lg:col-span-6 bg-black text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-ink-800 pb-4">
                  <span className="font-mono text-xs uppercase tracking-index text-mint">
                    03.B — IT Training
                  </span>
                  <span className="px-2.5 py-1 border border-ink-700 font-mono text-[11px] text-ink-200">
                    Skills Initiative
                  </span>
                </div>
                <h3 className="font-display text-3xl font-semibold tracking-editorial text-white">
                  Practical Digital Craft & Creative Technology
                </h3>
                <p className="text-ink-300 text-sm sm:text-base leading-relaxed">
                  Positioned as a contemporary studio initiative developing real digital competence across visual design, software creation, digital media, and applied artificial intelligence.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="border-t border-ink-700 pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-index text-mint mb-2">
                      Editable Domains
                    </p>
                    <ul className="space-y-1 text-sm font-medium text-white">
                      <li>Graphic & UI/UX Design</li>
                      <li>Web Development</li>
                      <li>Programming</li>
                      <li>Motion, Media & AI</li>
                    </ul>
                  </div>
                  <div className="border-t border-ink-700 pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-index text-mint mb-2">
                      Learning Mode
                    </p>
                    <ul className="space-y-1 text-sm text-ink-300">
                      <li>Project-oriented practice</li>
                      <li>First-principles tooling</li>
                      <li>Editable cohort tracks</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-ink-800 flex flex-wrap items-center justify-between gap-4">
                <Button to="/it-training" variant="mint" arrow="right">
                  IT Training Catalogue
                </Button>
                <Link
                  to="/admissions?division=creative_it"
                  className="font-mono text-xs uppercase tracking-index text-ink-300 hover:text-mint transition-colors"
                >
                  Register Track Interest →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — ACADEMIC PROGRAMS (Interactive Architectural Curriculum Ledger)
      ===================================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-black">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="ch-index-label mb-3">04 / Academic Education</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial">
                Academic Programs
              </h2>
            </div>
            <Button to="/academics" variant="outline" size="sm" arrow="up-right">
              View Complete Academic Directory
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Columns: Structured Ruled Program Matrix */}
            <div className="lg:col-span-8 border-t border-black divide-y divide-ink-200 border-b border-black">
              {programs.map((program, idx) => {
                const isActive = idx === activeProgramIdx;
                return (
                  <Link
                    key={program.id}
                    to={`/academics/${program.slug}`}
                    onMouseEnter={() => setActiveProgramIdx(idx)}
                    onFocus={() => setActiveProgramIdx(idx)}
                    className={`group block py-6 px-4 sm:px-6 transition-colors ${
                      isActive ? "bg-ink-50" : "bg-white hover:bg-ink-50"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-ink-400">
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-index px-2 py-0.5 border border-black bg-white text-black">
                            {program.tier_display}
                          </span>
                          <span className="font-mono text-xs text-ink-500">
                            {program.curriculum_framework}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-editorial flex items-center gap-3">
                          <span>{program.grade_label}</span>
                          <span className="text-ink-300 font-light">—</span>
                          <span className="text-lg sm:text-xl font-normal text-ink-700">
                            {program.title}
                          </span>
                        </h3>
                        <p className="text-sm text-ink-600 max-w-2xl">
                          {program.short_summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                        <span className="font-mono text-xs uppercase tracking-wider text-black group-hover:underline">
                          Details
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center border border-black transition-colors ${
                            isActive
                              ? "bg-mint text-black"
                              : "bg-white text-black group-hover:bg-mint"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {program.subjects.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-7">
                        {program.subjects.map((subj) => (
                          <span
                            key={subj.id}
                            className="font-mono text-[10.5px] uppercase tracking-wider text-ink-500 border border-ink-200 bg-white px-2 py-0.5"
                          >
                            {subj.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right 4 Columns: Sticky Architectural Preview Pane */}
            {previewProgram && (
              <div className="lg:col-span-4 lg:sticky lg:top-28 border border-black bg-ink-50">
                <div className="aspect-[16/10] overflow-hidden border-b border-black">
                  <img
                    src={previewProgram.image_url}
                    alt={previewProgram.title}
                    className="h-full w-full object-cover ch-editorial-image"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-index text-ink-500">
                      Program Focus
                    </span>
                    <span className="h-2 w-2 bg-mint" />
                  </div>
                  <h4 className="font-display text-xl font-semibold">
                    {previewProgram.tier_display}: {previewProgram.grade_label}
                  </h4>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    {previewProgram.tagline}
                  </p>
                  {previewProgram.learning_focus?.length > 0 && (
                    <ul className="space-y-2 border-t border-ink-200 pt-4 text-xs text-ink-700">
                      {previewProgram.learning_focus.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-black">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="pt-2">
                    <Link
                      to={`/academics/${previewProgram.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-black hover:underline"
                    >
                      <span>Open {previewProgram.grade_label} Syllabus</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — IT TRAINING SHOWCASE ("Create. Innovate. Build Your Future.")
          Dark-Room Studio Architecture
      ===================================================================== */}
      <section className="py-20 lg:py-32 bg-black text-white border-b border-ink-800">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-ink-800">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2 w-2 bg-mint" />
                <span className="ch-index-label-dark text-mint">
                  05 / IT Training Division
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest text-white">
                {home.creative_it_headline}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end space-y-5">
              <p className="text-sm sm:text-base text-ink-300 leading-relaxed">
                {home.creative_it_subcopy}
              </p>
              <div>
                <Button to="/it-training" variant="mint" arrow="up-right">
                  Explore IT Training Programs
                </Button>
              </div>
            </div>
          </div>

          {/* Studio Discipline Selector + Interactive Split Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-ink-800">
            {/* Discipline Tabs */}
            <div className="lg:col-span-5 divide-y divide-ink-800 border-b lg:border-b-0 lg:border-r border-ink-800">
              {categories.map((cat, idx) => {
                const selected = idx === activeCategoryIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`w-full text-left p-6 sm:p-8 transition-colors flex items-start justify-between gap-4 ${
                      selected
                        ? "bg-ink-900 text-white"
                        : "bg-black text-ink-400 hover:text-white hover:bg-ink-950"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-index text-mint block">
                        {cat.code || `0${idx + 1}`}
                      </span>
                      <span className="font-display text-2xl font-semibold block">
                        {cat.name}
                      </span>
                      <span className="text-xs text-ink-300 block max-w-sm">
                        {cat.tagline}
                      </span>
                    </div>
                    <span
                      className={`mt-1 h-2.5 w-2.5 shrink-0 ${
                        selected ? "bg-mint" : "border border-ink-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Category Detail & Editable Tracks */}
            {activeCategory && (
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-ink-950">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-7 space-y-3">
                      <span className="font-mono text-[11px] uppercase tracking-index text-ink-400">
                        Curriculum Domain · Editable Catalogue
                      </span>
                      <h3 className="font-display text-3xl font-semibold text-white">
                        {activeCategory.name}
                      </h3>
                      <p className="text-sm text-ink-300 leading-relaxed">
                        {activeCategory.description}
                      </p>
                    </div>
                    <div className="sm:col-span-5 border border-ink-800 overflow-hidden">
                      <img
                        src={activeCategory.image_url}
                        alt={activeCategory.name}
                        loading="lazy"
                        className="w-full aspect-[16/11] object-cover ch-editorial-image"
                      />
                    </div>
                  </div>

                  {/* Tracks within selected category */}
                  <div className="space-y-3 pt-4 border-t border-ink-800">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-index text-mint">
                        Structured Tracks in {activeCategory.name}
                      </span>
                      <span className="font-mono text-[10.5px] text-ink-400">
                        Editable via CMS · Cohort Confirmation Required
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {activeCategory.courses.map((course) => (
                        <Link
                          key={course.id}
                          to={`/it-training/${course.slug}`}
                          className="group border border-ink-800 bg-black p-5 hover:border-mint transition-colors flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2">
                            <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-ink-700 text-ink-300">
                              {course.availability_display}
                            </span>
                            <h4 className="font-display text-lg font-semibold text-white group-hover:text-mint transition-colors">
                              {course.title}
                            </h4>
                            <p className="text-xs text-ink-400 line-clamp-2">
                              {course.short_description}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-mint">
                            <span>View Track Outline</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-ink-800 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-400">
                  <span>
                    Courses are published as editable curriculum frameworks and open for enrollment only upon official confirmation.
                  </span>
                  <Link to="/it-training" className="text-white hover:text-mint font-medium shrink-0">
                    All {categories.reduce((acc, c) => acc + c.course_count, 0)} Editable Tracks →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — OUR APPROACH (Pure Swiss Typographic Manifesto)
      ===================================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-ink-150">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-5">
                <p className="ch-index-label">06 / Our Approach</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial leading-tight">
                  {home.approach_headline}
                </h2>
                <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                  {home.approach_intro}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 border-t border-black divide-y divide-ink-200">
              {home.approach_pillars.map((pillar) => (
                <Reveal key={pillar.id}>
                  <div className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline">
                    <div className="sm:col-span-2 flex items-center gap-2">
                      <span className="font-mono text-sm font-medium text-black">
                        {pillar.index_label}
                      </span>
                      <span className="h-1.5 w-1.5 bg-mint" />
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="font-display text-xl font-semibold tracking-editorial">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-400">
                        {pillar.division_focus}
                      </span>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — FACULTY AND TRAINERS (Editorial Contact-Sheet Directory)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-ink-50 border-b border-black">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="ch-index-label">07 / Teaching & Studio Leadership</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial">
                Faculty & Trainers
              </h2>
              <p className="text-sm sm:text-base text-ink-600 max-w-2xl">
                Academic educators, international curriculum specialists, and IT training practitioners. Profiles below reflect departmental seats managed directly through Django Admin without fabricated biographies.
              </p>
            </div>
            <Button to="/faculty" variant="black" size="sm" arrow="right">
              Full Faculty Directory
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-black">
            {faculty.slice(0, 5).map((member) => (
              <article
                key={member.id}
                className="bg-white border-r border-b border-black flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/4.6] overflow-hidden border-b border-ink-200 bg-ink-100 relative">
                    <img
                      src={member.photo_url}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover ch-editorial-image"
                    />
                    <span className="absolute top-3 left-3 bg-black text-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider">
                      {member.profile_type_display}
                    </span>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <p className="font-mono text-[10.5px] uppercase tracking-index text-ink-500">
                      {member.subject_or_specialization}
                    </p>
                    <h3 className="font-display text-lg font-semibold leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs text-ink-600">{member.designation}</p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-ink-150 bg-ink-50 flex items-center justify-between text-[11px] font-mono text-ink-500">
                  <span>{member.division_display}</span>
                  {member.is_placeholder && <span>CMS Seat</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — CAMPUS LIFE (Asymmetric Editorial Contact Sheet + Lightbox)
      ===================================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-ink-150">
        <div className="ch-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="ch-index-label">08 / Environment & Practice</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial">
                Campus Life
              </h2>
              <p className="text-sm sm:text-base text-ink-600 max-w-xl">
                Classrooms, analytical teaching sessions, digital workstations, and workshops at Rasulpur R/A, Dhonia, Dhaka. Select any plate to inspect in full screen.
              </p>
            </div>
            <Button to="/campus-life" variant="outline" size="sm" arrow="up-right">
              Explore Gallery & Events
            </Button>
          </div>

          {/* Asymmetric 12-Col Editorial Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {gallery.slice(0, 5).map((item, idx) => {
              const colSpan =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5"
                  : idx === 2
                  ? "md:col-span-4"
                  : idx === 3
                  ? "md:col-span-4"
                  : "md:col-span-4";
              const aspectClass =
                idx === 0 || idx === 1 ? "aspect-[16/10]" : "aspect-[4/3]";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group text-left border border-black bg-ink-50 overflow-hidden focus:outline-none focus:ring-2 focus:ring-mint ${colSpan}`}
                >
                  <div className={`${aspectClass} overflow-hidden relative`}>
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover ch-editorial-image group-hover:scale-[1.03]"
                    />
                    {item.media_type === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span className="inline-flex h-12 w-12 items-center justify-center bg-mint text-black">
                          <Play className="h-5 w-5 fill-current" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 bg-white border-t border-black flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-index text-ink-400 block">
                        Plate 0{idx + 1} · {item.category_display}
                      </span>
                      <span className="font-display text-base font-medium text-black">
                        {item.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-ink-500 group-hover:text-black shrink-0">
                      Inspect +
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — ACHIEVEMENTS (Verified Institutional Archive Ledger)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-ink-50 border-b border-ink-200">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="ch-index-label">09 / Verified Archive</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
                Achievements & Milestones
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                Cerebral Heights maintains a strict policy of academic integrity: examination distinctions, student projects, and certifications are published exclusively from verified records—never inflated statistics.
              </p>
              <Button to="/achievements" variant="outline" size="sm" arrow="right">
                Open Achievements Registry
              </Button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.slice(0, 4).map((ach, idx) => (
                <article
                  key={ach.id}
                  className="border border-black bg-white p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="uppercase tracking-index text-black">
                        0{idx + 1} · {ach.category_display}
                      </span>
                      <span className="px-2 py-0.5 bg-ink-50 border border-ink-200 text-ink-600">
                        {ach.is_verified ? "Verified Record" : "Archive Registry"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {ach.summary}
                    </p>
                  </div>
                  <div className="border-t border-ink-150 pt-3 flex items-center justify-between font-mono text-[11px] text-ink-500">
                    <span>{ach.division_display}</span>
                    <span>{ach.year_label}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — TESTIMONIALS (Editorial Monograph Switcher)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-black">
        <div className="ch-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-6">
              <p className="ch-index-label">10 / Community Voices</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
                Perspectives Across Our Community
              </h2>
              <div className="flex flex-col border-t border-ink-200">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`py-3.5 px-4 text-left border-b border-ink-200 flex items-center justify-between text-sm transition-colors ${
                      idx === activeTestimonialIdx
                        ? "bg-black text-white font-medium"
                        : "text-ink-600 hover:bg-ink-50 hover:text-black"
                    }`}
                  >
                    <span>{t.role_category_display}</span>
                    <span
                      className={`h-2 w-2 ${
                        idx === activeTestimonialIdx ? "bg-mint" : "bg-transparent"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {activeTestimonial && (
              <div className="lg:col-span-8 border border-black p-8 sm:p-14 bg-ink-50 space-y-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-index text-ink-500">
                    {activeTestimonial.role_category_display}
                  </span>
                  {activeTestimonial.is_placeholder && (
                    <span className="font-mono text-[10.5px] px-2.5 py-1 border border-ink-300 bg-white text-ink-600">
                      CMS Consent Slot · No Fabricated Quotes
                    </span>
                  )}
                </div>
                <blockquote className="font-display text-xl sm:text-3xl font-normal leading-relaxed tracking-editorial text-black">
                  “{activeTestimonial.quote}”
                </blockquote>
                <div className="border-t border-ink-200 pt-5">
                  <p className="font-display text-base font-semibold">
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
          SECTION 11 — ADMISSION CTA ("Your Next Chapter Starts Here.")
      ===================================================================== */}
      <section className="bg-black text-white py-20 lg:py-28">
        <div className="ch-container">
          <div className="border border-ink-800 p-8 sm:p-14 lg:p-16 bg-ink-950">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-2 w-2 bg-mint" />
                  <span className="ch-index-label-dark text-mint">
                    11 / Admissions & Course Enquiries
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest text-white">
                  {home.admission_cta_headline}
                </h2>
                <p className="text-base sm:text-lg text-ink-300 max-w-2xl leading-relaxed">
                  {home.admission_cta_subcopy}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
                <Button
                  to="/admissions?division=academic"
                  variant="mint"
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
