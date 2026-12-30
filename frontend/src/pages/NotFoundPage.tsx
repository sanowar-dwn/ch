import React from "react";
import { SEOHead } from "../components/common/SEOHead";
import { Button } from "../components/ui/Button";

export const NotFoundPage: React.FC = () => (
  <>
    <SEOHead title="Page Not Found (404)" />
    <section className="py-28 lg:py-36 bg-white">
      <div className="ch-container">
        <div className="border border-black p-10 sm:p-16 max-w-2xl space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">Error 404 / Page Not Found</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tightest">
            The requested page is not in this directory.
          </h1>
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            Return to the Cerebral Heights homepage or navigate directly to Academic Education, IT Training, or Admissions.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/" variant="mint" arrow="right">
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
