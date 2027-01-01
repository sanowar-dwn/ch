import React from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Clock, Mail, Phone } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";
import { CHWatermark } from "../components/ui/CHWatermark";

export const AdmissionsPage: React.FC = () => {
  const { config } = useSite();
  const [searchParams] = useSearchParams();

  const rawDiv = searchParams.get("division");
  const initialDivision: "academic" | "creative_it" =
    rawDiv === "creative_it" ||
    rawDiv === "creative-it" ||
    rawDiv === "it_training" ||
    rawDiv === "it-training"
      ? "creative_it"
      : "academic";

  const programSlug = searchParams.get("program") || undefined;
  const courseSlug = searchParams.get("course") || undefined;

  return (
    <>
      <SEOHead
        title="Admissions & Course Enquiries"
        description="Submit an Academic Education admission enquiry (Class 4–10, IGCSE, O Levels, A Levels) or register interest in IT Training tracks at Cerebral Heights in Dhaka."
      />

      {/* Masthead */}
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            Admissions & Trial Enquiries · Rasulpur R/A, Dhonia, Dhaka
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-forest">Your Next Chapter</span>{" "}
                <span className="text-ink-900">Starts Here.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Select Academic Education for school and international curriculum placement, or IT Training to register interest in upcoming digital skill tracks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process + Dynamic Form */}
      <section className="py-16 lg:py-24 bg-aqua-mist/60">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Rail: Admissions Process & Campus Desk */}
          <div className="lg:col-span-4 space-y-6">
            <div className="ch-card p-7 space-y-6">
              <span className="ch-pill-soft">How Admissions Works</span>
              <ol className="space-y-5 divide-y divide-aqua-border/70">
                {[
                  [
                    "01",
                    "Submit Enquiry",
                    "Choose Academic Education or IT Training and indicate the learner's current academic level and desired program.",
                  ],
                  [
                    "02",
                    "Academic or Studio Consultation",
                    "Our desk contacts you to arrange an in-person syllabus review at our Rasulpur R/A campus or notify you of confirmed IT Training batch schedules.",
                  ],
                  [
                    "03",
                    "Confirmed Placement",
                    "Placement proceeds transparently based on curriculum readiness and confirmed timetable availability.",
                  ],
                ].map(([num, title, desc]) => (
                  <li key={num} className="pt-4 first:pt-0 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-aqua-pill font-display text-[11px] font-bold text-forest-950">
                        {num}
                      </span>
                      <span className="font-display text-sm font-bold text-ink-900">
                        {title}
                      </span>
                    </div>
                    <p className="text-xs text-ink-600 leading-relaxed pl-8">
                      {desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-forest-gradient text-white p-7 shadow-brand-lg space-y-4">
              <CHWatermark
                variant="dark"
                className="absolute -right-8 -bottom-8 w-44 opacity-40"
              />
              <div className="relative z-10 space-y-4">
                <span className="ch-pill">Campus Admissions Desk</span>
                <div className="space-y-3 text-xs text-white/85">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-aqua-pill shrink-0 mt-0.5" />
                    <span>{config.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-aqua-pill shrink-0 mt-0.5" />
                    <span>{config.opening_hours}</span>
                  </p>
                  {config.phone_primary && (
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-aqua-pill shrink-0" />
                      <a href={`tel:${config.phone_primary}`} className="hover:text-white">
                        {config.phone_primary}
                      </a>
                    </p>
                  )}
                  {config.email_admissions && (
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-aqua-pill shrink-0" />
                      <a
                        href={`mailto:${config.email_admissions}`}
                        className="hover:text-white break-all"
                      >
                        {config.email_admissions}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right 8 Cols: Dynamic Enquiry Form */}
          <div className="lg:col-span-8 rounded-3xl border border-aqua-border bg-white p-6 sm:p-10 lg:p-12 shadow-brand-lg">
            <DivisionEnquiryForm
              initialDivision={initialDivision}
              preselectedProgramSlug={programSlug}
              preselectedCourseSlug={courseSlug}
              sourcePage="/admissions"
            />
          </div>
        </div>
      </section>
    </>
  );
};
