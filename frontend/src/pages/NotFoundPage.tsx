import React from "react";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";
import { CHWatermark } from "../components/ui/CHWatermark";

export const NotFoundPage: React.FC = () => (
  <>
    <SEOHead title="Page Not Found (404)" />
    <section className="relative overflow-hidden py-24 lg:py-32 bg-brand-wash">
      <CHWatermark
        variant="light"
        className="absolute right-10 top-10 w-80 sm:w-96"
      />
      <div className="ch-container relative z-10">
        <div className="rounded-3xl border border-aqua-border bg-white p-10 sm:p-14 max-w-2xl space-y-6 shadow-brand-lg">
          <span className="ch-pill">Error 404 · Page Not Found</span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tightest">
            <span className="text-forest">The requested page</span>{" "}
            <span className="text-ink-900">is not in this directory.</span>
          </h1>
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            Return to the Cerebral Heights homepage or navigate directly to Academic Education, IT Training, or Admissions.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/" variant="forest" arrow="right">
              Return Home
            </Button>
            <Button to="/academics" variant="outline">
              Academics
            </Button>
            <Button to="/it-training" variant="outline">
              IT Training
            </Button>
          </div>
        </div>
      </div>
    </section>
  </>
);
