import React from "react";
import { useSite } from "../../context/SiteContext";

interface BrandLogoProps {
  surface?: "light" | "dark";
  className?: string;
}

/**
 * Renders the Cerebral Heights logo asset while strictly preserving proportions
 * and original colors. Automatically uses uploaded CMS logos when configured in Django Admin.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  surface = "light",
  className = "h-9 sm:h-10",
}) => {
  const { config } = useSite();
  const cmsUrl =
    surface === "dark" ? config.logo_on_dark_url : config.logo_on_light_url;
  const fallbackAsset =
    surface === "dark" ? "/brand/logo-on-dark.svg" : "/brand/logo-on-light.svg";

  return (
    <img
      src={cmsUrl || fallbackAsset}
      alt={config.institution_name}
      className={`${className} w-auto object-contain select-none`}
      decoding="async"
    />
  );
};
