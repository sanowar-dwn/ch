import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { AboutPageContent } from "../types/api";
import { useSite } from "../context/SiteContext";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";
import { Reveal } from "../components/ui/Reveal";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const AboutPage: React.FC = () => {
  const { config } = useSite();
  const [about, setAbout] = useState<AboutPageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await chApi.getAboutContent();
      setAbout(data);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <EditorialLoadingState label="Loading institutional profile..." />;
  if (error || !about) return <EditorialErrorState message={error} onRetry={load} />;

  const storyParagraphs = about.our_story.split(/\n\s*\n/).filter(Boolean);
  const words = about.headline.trim().split(/\s+/);
  const mid = Math.ceil(words.length / 2);
  const head1 = words.slice(0, mid).join(" ");
  const head2 = words.slice(mid).join(" ");

  return (
    <>
      <SEOHead
        title="About Cerebral Heights"
        description={about.subheadline}
      />

      {/* Masthead */}
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-6 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            About Cerebral Heights · Rasulpur R/A, Dhonia, Dhaka
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest leading-[1.06]">
                <span className="text-forest">{head1}</span>{" "}
                {head2 && <span className="text-ink-900">{head2}</span>}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-ink-600 leading-relaxed rounded-2xl bg-white/85 border border-aqua-border p-5 shadow-sm">
                {about.subheadline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Campus Image */}
      <section className="py-20 lg:py-28 border-b border-aqua-border/70 bg-white">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="ch-pill-soft">Our Story</span>
            {storyParagraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "text-lg sm:text-xl leading-relaxed text-ink-900 font-medium"
                      : "text-base leading-relaxed text-ink-600"
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "~7 Years of Dedicated Teaching in Dhaka",
                "School, IGCSE, O Levels & A Levels",
                "Clear Conceptual Learning Over Cramming",
                "Practical IT & Digital Skills Studio",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-aqua-mist border border-aqua-border/80 px-4 py-3 text-xs sm:text-sm font-display font-semibold text-forest-900"
                >
                  <Check className="h-4 w-4 text-forest shrink-0 stroke-[2.75]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="group rounded-3xl border border-aqua-border bg-aqua-mist p-3 shadow-brand-lg">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={about.image_url}
                  alt="Cerebral Heights academic study space"
                  className="w-full aspect-[4/3] object-cover ch-brand-image"
                />
              </div>
              <figcaption className="px-3 pt-3.5 pb-1 font-display text-xs font-semibold text-forest">
                {config.experience_statement}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16 lg:py-24 bg-brand-wash border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-aqua-border bg-white p-9 sm:p-12 shadow-brand space-y-5">
            <span className="ch-pill-soft">Institutional Mission</span>
            <h2 className="font-display text-3xl font-extrabold tracking-editorial text-forest">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink-700">
              {about.mission}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-forest-gradient text-white p-9 sm:p-12 shadow-brand-lg space-y-5">
            <CHWatermark
              variant="dark"
              className="absolute -right-8 -bottom-8 w-56 opacity-45"
            />
            <div className="relative z-10 space-y-5">
              <span className="ch-pill">Long-Term Vision</span>
              <h2 className="font-display text-3xl font-extrabold tracking-editorial text-white">
                Our Vision
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-white/85">
                {about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & Institutional History */}
      <section className="py-20 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 ch-card p-8 sm:p-11 space-y-4">
            <span className="ch-pill-soft">Educational Philosophy</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-ink-900">
              Start With <span className="text-forest">Strong Basics</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.educational_philosophy}
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-aqua-border bg-aqua-mist p-8 sm:p-11 space-y-4">
            <span className="ch-pill-soft">Our History</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-editorial text-ink-900">
              Around Seven Years <span className="text-forest">in Dhaka</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.institutional_history}
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Pillars */}
      <section className="py-20 lg:py-28 bg-aqua-mist/70 border-b border-aqua-border/70">
        <div className="ch-container">
          <div className="max-w-2xl mb-12 space-y-4">
            <span className="ch-pill">Our Approach</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
              <span className="text-ink-900">How We Teach at</span>{" "}
              <span className="text-forest">Cerebral Heights</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.our_approach}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.approach_pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="ch-card ch-card-hover p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-aqua-pill font-display text-xs font-bold text-forest-950">
                    {pillar.index_label}
                  </span>
                  <span className="rounded-full bg-aqua-mist border border-aqua-border px-3 py-0.5 font-display text-[10.5px] font-semibold uppercase tracking-wider text-forest">
                    {pillar.division_focus}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-ink-900">
                  {pillar.title}
                </h3>
                <p className="text-sm text-ink-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Introduction Banner */}
      <section className="py-20 bg-white">
        <div className="ch-container">
          <div className="relative overflow-hidden rounded-3xl bg-forest-gradient text-white p-8 sm:p-14 shadow-brand-lg grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <CHWatermark
              variant="dark"
              className="absolute -right-10 -bottom-10 w-80 opacity-45"
            />
            <div className="relative z-10 lg:col-span-7 space-y-4">
              <span className="ch-pill">Our Dhaka Campus</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-editorial">
                Rasulpur R/A, <span className="text-aqua-pill">Dhonia, Dhaka</span>
              </h2>
              <p className="text-base text-white/80 leading-relaxed max-w-2xl">
                {about.campus_introduction}
              </p>
            </div>
            <div className="relative z-10 lg:col-span-5 flex flex-wrap gap-3.5 lg:justify-end">
              <Button to="/academics" variant="aqua" arrow="right">
                Explore Academics
              </Button>
              <Button to="/it-training" variant="outline-dark" arrow="right">
                Explore IT Training
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
