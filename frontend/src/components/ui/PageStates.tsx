import React from "react";
import { Button } from "./Button";

export const EditorialLoadingState: React.FC<{ label?: string }> = ({
  label = "Loading institutional archive...",
}) => (
  <div className="ch-container py-24">
    <div className="border border-ink-150 p-8 sm:p-12 space-y-6 animate-pulse">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 bg-mint inline-block" />
        <span className="font-mono text-xs uppercase tracking-index text-ink-400">
          {label}
        </span>
      </div>
      <div className="h-10 w-2/3 bg-ink-100" />
      <div className="h-4 w-1/2 bg-ink-100" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="h-48 bg-ink-50 border border-ink-150" />
        <div className="h-48 bg-ink-50 border border-ink-150" />
        <div className="h-48 bg-ink-50 border border-ink-150" />
      </div>
    </div>
  </div>
);

export const EditorialErrorState: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <div className="ch-container py-24">
    <div className="border border-black bg-ink-50 p-8 sm:p-12 max-w-2xl space-y-5">
      <p className="ch-index-label text-black">System Notice</p>
      <h2 className="font-display text-2xl font-semibold">
        Unable to load requested content
      </h2>
      <p className="text-sm text-ink-600 leading-relaxed">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="black" size="sm">
          Retry Connection
        </Button>
      )}
    </div>
  </div>
);
