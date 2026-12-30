import React from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Clock, Mail } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { SEOHead } from "../components/common/SEOHead";
import { DivisionEnquiryForm } from "../components/forms/DivisionEnquiryForm";

export const AdmissionsPage: React.FC = () => {
  const { config } = useSite();
  const [searchParams] = useSearchParams();

  const rawDiv = searchParams.get("division");
  const initialDivision: "academic" | "creative_it" =
    rawDiv === "creative_it" || rawDiv === "creative-it" || rawDiv === "it_training" || rawDiv === "it-training"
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
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Admissions & Course Enquiries · Rasulpur R/A, Dhonia, Dhaka
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                Your Next Chapter Starts Here.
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
      <section className="py-16 lg:py-24 bg-ink-50">
        <div className="ch-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Rail: Admissions Process & Campus Desk */}
          <div className="lg:col-span-4 space-y-8">
            <div className="border border-black bg-white p-7 space-y-6">
              <p className="ch-index-label text-black">How Admissions Works</p>
              <ol className="space-y-5 divide-y divide-ink-150">
                <li className="pt-4 first:pt-0 space-y-1">
                  <span className="font-mono text-xs text-black font-semibold">
                    Step 01 — Submit Enquiry
                  </span>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Choose Academic Education or IT Training and indicate the learner's current academic level and desired program.
                  </p>
                </li>
                <li className="pt-4 space-y-1">
                  <span className="font-mono text-xs text-black font-semibold">
                    Step 02 — Academic or Studio Consultation
                  </span>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Our desk contacts you to arrange an in-person syllabus review at our Rasulpur R/A campus or notify you of confirmed IT Training batch schedules.
                  </p>
                </li>
                <li className="pt-4 space-y-1">
                  <span className="font-mono text-xs text-black font-semibold">
                    Step 03 — Confirmed Placement
                  </span>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Placement proceeds transparently based on curriculum readiness and confirmed timetable availability.
                  </p>
                </li>
              </ol>
            </div>

            <div className="border border-black bg-black text-white p-7 space-y-4">
              <span className="ch-index-label-dark text-mint">Campus Admissions Desk</span>
              <div className="space-y-3 text-xs text-ink-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-mint shrink-0 mt-0.5" />
                  <span>{config.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-mint shrink-0 mt-0.5" />
                  <span>{config.opening_hours}</span>
                </p>
                {config.email_admissions && (
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-mint shrink-0" />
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

          {/* Right 8 Cols: Dynamic Enquiry Form */}
          <div className="lg:col-span-8 border border-black bg-white p-6 sm:p-10 lg:p-12">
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
