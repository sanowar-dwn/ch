import React, { createContext, useContext, useEffect, useState } from "react";
import { chApi } from "../services/api";
import type { Announcement, SiteConfiguration } from "../types/api";

const DEFAULT_CONFIG: SiteConfiguration = {
  institution_name: "Cerebral Heights",
  tagline: "Where Knowledge Meets Creativity.",
  institutional_intro:
    "Cerebral Heights is a multi-disciplinary educational institution in Dhaka uniting structured Academic Education with practical IT Training and digital skill development.",
  experience_statement:
    "Approximately seven years of dedicated educational practice in Dhaka, Bangladesh.",
  logo_on_light_url: "",
  logo_on_dark_url: "",
  address: "Rasulpur R/A, Dhonia, Dhaka, Bangladesh",
  city: "Dhaka",
  country: "Bangladesh",
  phone_primary: "",
  phone_secondary: "",
  whatsapp_number: "",
  email_primary: "info@cerebralheights.edu.bd",
  email_admissions: "admissions@cerebralheights.edu.bd",
  opening_hours: "Saturday – Thursday: 9:00 AM – 8:00 PM · Friday: Closed",
  google_maps_embed_url:
    "https://www.google.com/maps?q=Rasulpur+R/A,+Dhonia,+Dhaka,+Bangladesh&output=embed",
  google_maps_link:
    "https://www.google.com/maps/search/?api=1&query=Rasulpur+R%2FA+Dhonia+Dhaka+Bangladesh",
  facebook_url: "",
  instagram_url: "",
  linkedin_url: "",
  youtube_url: "",
  default_seo_title: "Cerebral Heights | Academic Education & IT Training in Dhaka",
  default_seo_description:
    "Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka combines structured Academic Education (Class 4–10, IGCSE, O Levels & A Levels) with practical IT Training and digital skill development.",
  og_image_url: "",
  ga4_measurement_id: "",
  meta_pixel_id: "",
  google_site_verification: "",
  updated_at: "",
};

interface SiteContextValue {
  config: SiteConfiguration;
  announcements: Announcement[];
  loading: boolean;
}

const SiteContext = createContext<SiteContextValue>({
  config: DEFAULT_CONFIG,
  announcements: [],
  loading: true,
});

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfiguration>(DEFAULT_CONFIG);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.allSettled([chApi.getSiteConfig(), chApi.getAnnouncements()]).then(
      ([cfgRes, annRes]) => {
        if (!active) return;
        if (cfgRes.status === "fulfilled") {
          setConfig(cfgRes.value);
        }
        if (annRes.status === "fulfilled") {
          setAnnouncements(annRes.value);
        }
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  // Optional GA4, GSC & Meta Pixel integration via environment variables or Django Admin config
  useEffect(() => {
    const gaId = import.meta.env.VITE_GA4_ID || config.ga4_measurement_id;
    if (gaId && !document.getElementById("ch-ga4-script")) {
      const s1 = document.createElement("script");
      s1.id = "ch-ga4-script";
      s1.async = true;
      s1.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s1);

      const s2 = document.createElement("script");
      s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
      document.head.appendChild(s2);
    }

    const gsc = import.meta.env.VITE_GSC_VERIFICATION || config.google_site_verification;
    if (gsc) {
      let meta = document.querySelector('meta[name="google-site-verification"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "google-site-verification");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", gsc);
    }

    const pixelId = import.meta.env.VITE_META_PIXEL_ID || config.meta_pixel_id;
    if (pixelId && !document.getElementById("ch-meta-pixel")) {
      const ps = document.createElement("script");
      ps.id = "ch-meta-pixel";
      ps.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`;
      document.head.appendChild(ps);
    }
  }, [config.ga4_measurement_id, config.google_site_verification, config.meta_pixel_id]);

  return (
    <SiteContext.Provider value={{ config, announcements, loading }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => useContext(SiteContext);
