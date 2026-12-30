import React, { useEffect, useState } from "react";
import { chApi, extractApiError } from "../services/api";
import type { AboutPageContent } from "../types/api";
import { useSite } from "../context/SiteContext";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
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

  return (
    <>
      <SEOHead
        title="About Cerebral Heights"
        description={about.subheadline}
      />

      {/* Masthead */}
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              About Cerebral Heights · Rasulpur R/A, Dhonia, Dhaka
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest leading-[1.02]">
                {about.headline}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-ink-600 leading-relaxed border-l-2 border-black pl-5">
                {about.subheadline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Campus Image */}
      <section className="py-20 lg:py-28 border-b border-ink-150 bg-white">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-3">
            <p className="ch-index-label">01 / Our Story</p>
            <div className="h-[2px] w-10 bg-mint mt-3" />
          </div>
          <div className="lg:col-span-5 space-y-6">
            {storyParagraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "text-lg sm:text-xl leading-relaxed text-black font-normal"
                      : "text-base leading-relaxed text-ink-600"
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="lg:col-span-4">
            <figure className="border border-black bg-ink-50">
              <img
                src={about.image_url}
                alt="Cerebral Heights academic study archive"
                className="w-full aspect-[4/3] object-cover ch-editorial-image"
              />
              <figcaption className="px-4 py-3 border-t border-black font-mono text-[10.5px] uppercase tracking-wider text-ink-500">
                {config.experience_statement}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission & Vision Chiaroscuro Split */}
      <section className="border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-ink-50 p-10 sm:p-16 lg:p-20 border-b lg:border-b-0 lg:border-r border-black space-y-6">
            <span className="font-mono text-xs uppercase tracking-index text-ink-500">
              02 / Institutional Mission
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-editorial">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink-700 max-w-xl">
              {about.mission}
            </p>
          </div>

          <div className="bg-black text-white p-10 sm:p-16 lg:p-20 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-index text-mint">
              <span className="h-1.5 w-1.5 bg-mint" />
              03 / Long-Term Vision
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-editorial text-white">
              Our Vision
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink-300 max-w-xl">
              {about.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & Institutional History */}
      <section className="py-20 lg:py-28 bg-white border-b border-ink-150">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 border border-black p-8 sm:p-12 space-y-5">
            <p className="ch-index-label">04 / Educational Philosophy</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial">
              First Principles Across Academics & Technology
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.educational_philosophy}
            </p>
          </div>

          <div className="lg:col-span-6 border border-black bg-ink-50 p-8 sm:p-12 space-y-5">
            <p className="ch-index-label">05 / Institutional History</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-editorial">
              Approximately Seven Years in Dhaka
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.institutional_history}
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Pillars */}
      <section className="py-20 lg:py-28 bg-ink-50 border-b border-black">
        <div className="ch-container">
          <div className="max-w-2xl mb-14 space-y-4">
            <p className="ch-index-label">06 / Our Approach</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
              How Instruction Operates at Cerebral Heights
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              {about.our_approach}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black">
            {about.approach_pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white border-r border-b border-black p-8 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold">{pillar.index_label}</span>
                  <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-400">
                    {pillar.division_focus}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold">{pillar.title}</h3>
                <p className="text-sm text-ink-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Introduction */}
      <section className="py-20 lg:py-24 bg-black text-white">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="ch-index-label-dark text-mint">07 / Our Campus</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-editorial">
              Rasulpur R/A, Dhonia, Dhaka
            </h2>
            <p className="text-base text-ink-300 leading-relaxed max-w-2xl">
              {about.campus_introduction}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
            <Button to="/academics" variant="mint" arrow="right">
              Explore Academics
            </Button>
            <Button to="/it-training" variant="outline-dark" arrow="right">
              Explore IT Training
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
