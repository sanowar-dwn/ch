import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { FacultyMember, Specialization } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { CHWatermark } from "../components/ui/CHWatermark";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

export const FacultyPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDiv = searchParams.get("division") || "all";

  const [members, setMembers] = useState<FacultyMember[]>([]);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [divisionFilter, setDivisionFilter] = useState<string>(initialDiv);
  const [specFilter, setSpecFilter] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [facData, specData] = await Promise.all([
        chApi.getFaculty(),
        chApi.getSpecializations(),
      ]);
      setMembers(facData);
      setSpecializations(specData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const visibleSpecs = useMemo(() => {
    if (divisionFilter === "all") return specializations;
    return specializations.filter(
      (s) => s.division === divisionFilter || s.division === "both"
    );
  }, [specializations, divisionFilter]);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (
        divisionFilter !== "all" &&
        m.division !== divisionFilter &&
        m.division !== "both"
      ) {
        return false;
      }
      if (
        specFilter !== "all" &&
        !m.specializations.some((sp) => sp.slug === specFilter)
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${m.name} ${m.designation} ${m.subject_or_specialization} ${m.qualification} ${m.biography}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [members, divisionFilter, specFilter, query]);

  if (loading) return <EditorialLoadingState label="Loading faculty and trainers directory..." />;
  if (error) return <EditorialErrorState message={error} onRetry={load} />;

  return (
    <>
      <SEOHead
        title="Faculty & Trainers"
        description="Directory of Academic Education teachers, International Curriculum instructors, and IT trainers at Cerebral Heights in Dhaka."
      />

      {/* Masthead */}
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            Academic Teachers & IT Trainers
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-forest">Faculty &</span>{" "}
                <span className="text-ink-900">Trainers</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Meet our dedicated educators for school classes, IGCSE, and O/A Levels alongside the practitioners leading our practical IT Training studios in Dhaka.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-aqua-border/70 bg-aqua-mist/70 py-6">
        <div className="ch-container space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Division Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Divisions" },
                { key: "academic", label: "Academic Education" },
                { key: "creative_it", label: "IT Training" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setDivisionFilter(tab.key);
                    setSpecFilter("all");
                    if (tab.key === "all") {
                      setSearchParams({});
                    } else {
                      setSearchParams({ division: tab.key });
                    }
                  }}
                  className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                    divisionFilter === tab.key
                      ? "bg-forest text-white shadow-sm"
                      : "border border-aqua-border bg-white text-ink-600 hover:border-forest hover:text-forest"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="h-4 w-4 text-teal absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search subject or specialization..."
                className="w-full rounded-full border border-aqua-border bg-white pl-10 pr-4 py-2.5 text-xs text-ink-900 placeholder:text-ink-400 focus:border-teal focus:ring-2 focus:ring-aqua-pill/50 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Subject / Specialization Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-aqua-border/70">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-forest mr-2">
              Specialization:
            </span>
            <button
              type="button"
              onClick={() => setSpecFilter("all")}
              className={`rounded-full px-3.5 py-1 font-display text-xs font-semibold transition-all ${
                specFilter === "all"
                  ? "bg-aqua-pill text-forest-950 shadow-sm"
                  : "border border-aqua-border bg-white text-ink-600 hover:border-teal hover:text-forest"
              }`}
            >
              All Subjects
            </button>
            {visibleSpecs.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpecFilter(sp.slug)}
                className={`rounded-full px-3.5 py-1 font-display text-xs font-semibold transition-all ${
                  specFilter === sp.slug
                    ? "bg-aqua-pill text-forest-950 shadow-sm"
                    : "border border-aqua-border bg-white text-ink-600 hover:border-teal hover:text-forest"
                }`}
              >
                {sp.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-20 bg-white">
        <div className="ch-container">
          {filteredMembers.length === 0 ? (
            <div className="rounded-3xl border border-aqua-border bg-aqua-mist p-12 text-center space-y-3">
              <p className="font-display text-xl font-bold text-ink-900">
                No matching faculty or trainer profiles found
              </p>
              <p className="text-sm text-ink-500">
                Try clearing the specialization filter or search term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMembers.map((member) => (
                <article
                  key={member.id}
                  className="group ch-card ch-card-hover overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2.5 pb-0">
                      <div className="aspect-[4/4.3] overflow-hidden rounded-xl bg-aqua-mist relative">
                        <img
                          src={member.photo_url}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top ch-brand-image"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-forest/90 backdrop-blur-sm text-white px-3 py-1 font-display text-[10.5px] font-semibold uppercase tracking-wider">
                          {member.profile_type_display}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-teal">
                        {member.subject_or_specialization}
                      </p>
                      <h2 className="font-display text-2xl font-bold leading-snug text-ink-900">
                        {member.name}
                      </h2>
                      <p className="text-xs font-semibold text-forest">
                        {member.designation}
                      </p>
                      {member.qualification && (
                        <p className="text-xs text-ink-500 border-t border-aqua-border/70 pt-3">
                          <span className="font-display font-bold uppercase text-[10px] text-ink-400 block mb-0.5">
                            Credentials
                          </span>
                          {member.qualification}
                        </p>
                      )}
                      {member.biography && (
                        <p className="text-sm text-ink-600 leading-relaxed pt-1">
                          {member.biography}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-3.5 bg-aqua-mist/70 border-t border-aqua-border/70 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-forest">
                      {member.division_display}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.specializations.map((sp) => (
                        <span
                          key={sp.id}
                          className="rounded-full px-2.5 py-0.5 border border-aqua-border bg-white font-display text-[10.5px] font-medium text-ink-700"
                        >
                          {sp.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
