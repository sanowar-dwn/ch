import React, { useEffect, useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { Achievement } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";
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
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-8">
          <span className="ch-pill">
            Institutional Registry · Academic & IT Training Milestones
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-forest">Real Achievements</span>{" "}
                <span className="text-ink-900">Only.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                We only publish real exam results, student projects, and awards after checking the records and getting permission.
              </p>
            </div>
          </div>

          {/* Integrity Policy Banner */}
          <div className="rounded-2xl border border-aqua-border bg-white p-6 shadow-sm flex items-start gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-aqua-soft text-forest">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="space-y-1 text-xs sm:text-sm text-ink-600">
              <p className="font-display font-bold text-ink-900">
                Our Verification Standard
              </p>
              <p>
                Items marked “Archive” are waiting for confirmed results and student work. We never post fake percentages or rankings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Archive Ledger */}
      <section className="py-16 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container space-y-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                  categoryFilter === cat.key
                    ? "bg-forest text-white shadow-sm"
                    : "border border-aqua-border bg-aqua-mist text-ink-600 hover:border-forest hover:text-forest"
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
                className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {ach.image_url && (
                    <div className="p-2.5 pb-0">
                      <div className="aspect-[16/9] overflow-hidden rounded-xl bg-aqua-mist">
                        <img
                          src={ach.image_url}
                          alt={ach.title}
                          loading="lazy"
                          className="h-full w-full object-cover ch-brand-image"
                        />
                      </div>
                    </div>
                  )}
                  <div className="p-7 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-display text-xs">
                      <span className="font-bold uppercase tracking-wider text-teal">
                        {ach.category_display}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          ach.is_verified
                            ? "bg-aqua-pill text-forest-950"
                            : "border border-aqua-border bg-aqua-mist text-ink-600"
                        }`}
                      >
                        {ach.is_verified ? "Verified Publication" : "Archive Registry"}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-ink-900">
                      {ach.title}
                    </h2>
                    {ach.recipient_label && (
                      <p className="font-display text-xs font-semibold text-forest">
                        Scope: {ach.recipient_label}
                      </p>
                    )}
                    <p className="text-sm text-ink-600 leading-relaxed">
                      {ach.summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 py-4 border-t border-aqua-border/70 bg-aqua-mist/60 flex items-center justify-between font-display text-xs font-semibold text-ink-500">
                  <span className="text-forest">{ach.division_display}</span>
                  <span>{ach.year_label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-wash">
        <div className="ch-container">
          <div className="rounded-3xl bg-forest-gradient text-white p-8 sm:p-12 shadow-brand-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Begin Your <span className="text-aqua-pill">Academic or IT Journey</span>
              </h2>
              <p className="text-sm text-white/80">
                Schedule an academic diagnostic consultation or register interest in IT Training.
              </p>
            </div>
            <Button to="/admissions" variant="aqua" size="lg" arrow="up-right">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
