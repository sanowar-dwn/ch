import React from "react";
import { Button } from "./Button";

export const EditorialLoadingState: React.FC<{ label?: string }> = ({
  label = "Loading Cerebral Heights...",
}) => (
  <div className="ch-container py-24">
    <div className="rounded-3xl border border-aqua-border bg-aqua-mist/50 p-8 sm:p-12 space-y-6 animate-pulse">
      <div className="inline-flex items-center gap-2.5 rounded-full bg-aqua-soft px-4 py-1.5">
        <span className="h-2 w-2 rounded-full bg-teal inline-block" />
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-forest">
          {label}
        </span>
      </div>
      <div className="h-10 w-2/3 rounded-xl bg-aqua-border/50" />
      <div className="h-4 w-1/2 rounded-lg bg-aqua-border/40" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="h-48 rounded-2xl bg-white border border-aqua-border/70" />
        <div className="h-48 rounded-2xl bg-white border border-aqua-border/70" />
        <div className="h-48 rounded-2xl bg-white border border-aqua-border/70" />
      </div>
    </div>
  </div>
);

export const EditorialErrorState: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <div className="ch-container py-24">
    <div className="rounded-3xl border border-aqua-border bg-aqua-mist p-8 sm:p-12 max-w-2xl space-y-5 shadow-brand">
      <span className="ch-pill-soft">Connection Notice</span>
      <h2 className="font-display text-2xl font-bold text-ink-900">
        Unable to load requested content
      </h2>
      <p className="text-sm text-ink-600 leading-relaxed">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="forest" size="sm">
          Retry Connection
        </Button>
      )}
    </div>
  </div>
);
