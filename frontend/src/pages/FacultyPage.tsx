import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { FacultyMember, Specialization } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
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
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Academic Teachers & IT Trainers
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                Faculty & Trainers
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Dedicated educators across national school levels, IGCSE/O/A Levels, and IT training disciplines. Unverified profiles remain clearly labeled as CMS seats until official faculty biographies and photographs are published.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-black bg-ink-50 py-6">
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
                  className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider border transition-colors ${
                    divisionFilter === tab.key
                      ? "border-black bg-black text-white"
                      : "border-ink-200 bg-white text-ink-600 hover:border-black"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="h-4 w-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search subject or specialization..."
                className="w-full border border-ink-300 bg-white pl-10 pr-4 py-2.5 text-xs text-black placeholder:text-ink-400 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          {/* Subject / Specialization Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-ink-200">
            <span className="font-mono text-[10.5px] uppercase tracking-index text-ink-500 mr-2">
              Specialization:
            </span>
            <button
              type="button"
              onClick={() => setSpecFilter("all")}
              className={`px-3 py-1 font-mono text-[11px] border transition-colors ${
                specFilter === "all"
                  ? "border-black bg-mint text-black font-medium"
                  : "border-ink-200 bg-white text-ink-600 hover:border-black"
              }`}
            >
              All Subjects
            </button>
            {visibleSpecs.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpecFilter(sp.slug)}
                className={`px-3 py-1 font-mono text-[11px] border transition-colors ${
                  specFilter === sp.slug
                    ? "border-black bg-mint text-black font-medium"
                    : "border-ink-200 bg-white text-ink-600 hover:border-black"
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
            <div className="border border-ink-200 bg-ink-50 p-12 text-center space-y-3">
              <p className="font-display text-xl font-semibold">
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
                  className="border border-black bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3.6] overflow-hidden border-b border-black bg-ink-100 relative">
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover ch-editorial-image"
                      />
                      <span className="absolute top-3 left-3 bg-black text-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider">
                        {member.profile_type_display}
                      </span>
                      {member.is_placeholder && (
                        <span className="absolute bottom-3 right-3 bg-white/95 border border-black text-black px-2 py-0.5 font-mono text-[10px]">
                          Departmental CMS Seat
                        </span>
                      )}
                    </div>

                    <div className="p-7 space-y-3">
                      <p className="font-mono text-[11px] uppercase tracking-index text-ink-500">
                        {member.subject_or_specialization}
                      </p>
                      <h2 className="font-display text-2xl font-semibold leading-snug">
                        {member.name}
                      </h2>
                      <p className="text-xs font-medium text-ink-700">
                        {member.designation}
                      </p>
                      {member.qualification && (
                        <p className="text-xs text-ink-500 border-t border-ink-150 pt-3">
                          <span className="font-mono uppercase text-[10px] text-ink-400 block mb-0.5">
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

                  <div className="px-7 py-3.5 bg-ink-50 border-t border-black flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-black">
                      {member.division_display}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.specializations.map((sp) => (
                        <span
                          key={sp.id}
                          className="font-mono text-[10px] px-2 py-0.5 border border-ink-200 bg-white text-ink-600"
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
