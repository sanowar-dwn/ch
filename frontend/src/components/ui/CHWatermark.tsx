import React from "react";

interface CHWatermarkProps {
  className?: string;
  variant?: "light" | "dark";
}

/**
 * Oversized isometric Cerebral Heights "CH" emblem watermark motif,
 * directly matching the soft aqua faded backdrop in the official brand creatives.
 */
export const CHWatermark: React.FC<CHWatermarkProps> = ({
  className = "w-72 sm:w-96",
  variant = "light",
}) => {
  const gradId = React.useId();
  const topColor = variant === "dark" ? "#24E2D6" : "#7DF3EA";
  const topOpacity = variant === "dark" ? "0.14" : "0.42";

  return (
    <svg
      viewBox="0 0 62 60"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="31" y1="0" x2="31" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={topColor} stopOpacity={topOpacity} />
          <stop offset="68%" stopColor={topColor} stopOpacity={variant === "dark" ? "0.05" : "0.15"} />
          <stop offset="100%" stopColor={topColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M3 2.5L28.8 15.8L21.6 20.3L14 16.3V36.6L30.8 45.3V16.4L41.2 11V29.4L48.6 22V7.2L59 1.8V42.7L48.6 48.1V33.6L41.2 39.2V52.1L31.6 57.1L3 42.2V2.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};
