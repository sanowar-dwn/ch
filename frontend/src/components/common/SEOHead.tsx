import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSite } from "../../context/SiteContext";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  structuredData?: Record<string, unknown>;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  ogImage,
  structuredData,
}) => {
  const { config } = useSite();
  const location = useLocation();

  const siteBase = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, "");
  const canonicalUrl = `${siteBase}${location.pathname}`;
  const fullTitle = title
    ? `${title} | ${config.institution_name}`
    : config.default_seo_title;
  const metaDesc = description || config.default_seo_description;
  const image = ogImage || config.og_image_url || `${siteBase}/images/hero-architecture.jpg`;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", metaDesc);
    setMeta(
      "name",
      "keywords",
      keywords ||
        "Cerebral Heights Dhaka, Coaching Centre in Dhonia, O Level Coaching in Dhaka, A Level Coaching in Dhaka, IGCSE Coaching in Dhaka, IT Training in Dhaka, Digital Skills Training"
    );
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", metaDesc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", image);
    setMeta("property", "og:locale", "en_BD");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", metaDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Local SEO & EducationalOrganization JSON-LD
    const baseOrgSchema = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: config.institution_name,
      description: metaDesc,
      url: siteBase,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rasulpur R/A, Dhonia",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      email: config.email_primary || undefined,
      telephone: config.phone_primary || undefined,
      department: [
        {
          "@type": "EducationalOrganization",
          name: "Cerebral Heights — Academic Education",
          description: "Class 4–10, IGCSE, O Levels, and A Levels academic instruction in Dhaka.",
        },
        {
          "@type": "EducationalOrganization",
          name: "Cerebral Heights — IT Training",
          description: "Practical IT training, digital, and technology skill development initiative.",
        },
      ],
    };

    const jsonLd = structuredData || baseOrgSchema;
    let scriptEl = document.getElementById("ch-jsonld-schema");
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = "ch-jsonld-schema";
      scriptEl.setAttribute("type", "application/ld+json");
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [fullTitle, metaDesc, keywords, canonicalUrl, image, config, siteBase, structuredData]);

  return null;
};
