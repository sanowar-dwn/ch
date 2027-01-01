import React from "react";
import { useSite } from "../../context/SiteContext";

interface BrandLogoProps {
  surface?: "light" | "dark";
  className?: string;
}

/**
 * Renders the official Cerebral Heights isometric CH emblem & stacked wordmark.
 * Uses CMS uploaded logo URLs when configured in Django Admin, or crisp inline SVG lockup.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  surface = "light",
  className = "h-10 sm:h-11",
}) => {
  const { config } = useSite();
  const cmsUrl =
    surface === "dark" ? config.logo_on_dark_url : config.logo_on_light_url;

  if (cmsUrl) {
    return (
      <img
        src={cmsUrl}
        alt={config.institution_name}
        className={`${className} w-auto object-contain select-none`}
        decoding="async"
      />
    );
  }

  const emblemColor = surface === "dark" ? "#24E2D6" : "#008C90";
  const textColor = surface === "dark" ? "text-white" : "text-ink-900";

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label={config.institution_name}
    >
      <svg
        viewBox="0 0 62 60"
        fill="none"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <path
          d="M3 2.5L28.8 15.8L21.6 20.3L14 16.3V36.6L30.8 45.3V16.4L41.2 11V29.4L48.6 22V7.2L59 1.8V42.7L48.6 48.1V33.6L41.2 39.2V52.1L31.6 57.1L3 42.2V2.5Z"
          fill={emblemColor}
        />
      </svg>
      <span
        className={`font-display font-semibold leading-[1.08] tracking-[-0.02em] text-[15.5px] sm:text-[17px] ${textColor}`}
      >
        <span className="block">Cerebral</span>
        <span className="block">Heights</span>
      </span>
    </span>
  );
};
