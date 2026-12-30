import React, { useEffect, useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { Achievement } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

const CATEGORIES = [
  { key: "all", label: "All Records" },
  { key: "exam_result", label: "Examination Milestones" },
  { key: "success_story", label: "Student Progression" },
  { key: "it_project", label: "IT Training Projects" },
  { key: "certification", label: "Certifications & Recognition" },
];

export const AchievementsPage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await chApi.getAchievements();
      setAchievements(data);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (categoryFilter === "all") return achievements;
    return achievements.filter((a) => a.category === categoryFilter);
  }, [achievements, categoryFilter]);

  if (loading) return <EditorialLoadingState label="Loading institutional achievements registry..." />;
  if (error) return <EditorialErrorState message={error} onRetry={load} />;

  return (
    <>
      <SEOHead
        title="Achievements & Verified Milestones"
        description="Verified academic examination milestones, student progression stories, IT training projects, and certifications at Cerebral Heights in Dhaka."
      />

      {/* Masthead */}
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container space-y-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Institutional Registry · Academic & IT Training Milestones
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                Verified Achievements. Never Inflated Claims.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Cerebral Heights documents student outcomes with strict evidentiary integrity. Records are published individually through Django Admin only once board transcripts, project deliverables, and publication permissions are verified.
              </p>
            </div>
          </div>

          {/* Integrity Policy Banner */}
          <div className="border border-black bg-ink-50 p-6 flex items-start gap-4">
            <ShieldCheck className="h-5 w-5 text-black shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-ink-700">
              <p className="font-display font-semibold text-black">
                Verification Policy
              </p>
              <p>
                Entries marked as “Archive Registry” indicate structured institutional categories awaiting verified cohort or examination publication. No unverified percentages or synthetic rankings are displayed on this website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Archive Ledger */}
      <section className="py-16 lg:py-24 bg-white border-b border-ink-150">
        <div className="ch-container space-y-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                  categoryFilter === cat.key
                    ? "border-black bg-black text-white"
                    : "border-ink-200 bg-white text-ink-600 hover:border-black"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((ach) => (
              <article
                key={ach.id}
                className="border border-black bg-white flex flex-col justify-between"
              >
                <div>
                  {ach.image_url && (
                    <div className="aspect-[16/9] overflow-hidden border-b border-black bg-ink-100">
                      <img
                        src={ach.image_url}
                        alt={ach.title}
                        loading="lazy"
                        className="h-full w-full object-cover ch-editorial-image"
                      />
                    </div>
                  )}
                  <div className="p-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="uppercase tracking-index text-black">
                        {ach.category_display}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 border text-[10.5px] ${
                          ach.is_verified
                            ? "border-black bg-mint text-black"
                            : "border-ink-200 bg-ink-50 text-ink-600"
                        }`}
                      >
                        {ach.is_verified ? "Verified Publication" : "Archive Registry"}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold">
                      {ach.title}
                    </h2>
                    {ach.recipient_label && (
                      <p className="font-mono text-xs text-ink-500">
                        Scope: {ach.recipient_label}
                      </p>
                    )}
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {ach.summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 py-4 border-t border-ink-150 bg-ink-50 flex items-center justify-between font-mono text-xs text-ink-500">
                  <span>{ach.division_display}</span>
                  <span>{ach.year_label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-black text-white">
        <div className="ch-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              Begin Your Academic or IT Training Journey
            </h2>
            <p className="text-sm text-ink-300">
              Schedule an academic diagnostic consultation or register interest in IT Training.
            </p>
          </div>
          <Button to="/admissions" variant="mint" arrow="up-right">
            Enquire Now
          </Button>
        </div>
      </section>
    </>
  );
};
