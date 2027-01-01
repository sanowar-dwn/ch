import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Mail, Phone, Clock, MessageCircle } from "lucide-react";
import { BrandLogo } from "../ui/BrandLogo";
import { CHWatermark } from "../ui/CHWatermark";
import { useSite } from "../../context/SiteContext";

export const Footer: React.FC = () => {
  const { config } = useSite();
  const year = new Date().getFullYear();

  const whatsappHref = config.whatsapp_number
    ? `https://wa.me/${config.whatsapp_number.replace(/\D/g, "")}`
    : "/contact";

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white border-t border-forest-800">
      {/* Subtle Brand Isometric CH Watermark */}
      <CHWatermark
        variant="dark"
        className="absolute -right-16 bottom-0 w-96 opacity-50"
      />

      {/* Signature Brand Deep Forest Top Strip */}
      <div className="bg-forest border-b border-white/10">
        <div className="ch-container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-aqua-pill px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-forest-950">
              Admissions & Trial Enquiries
            </span>
            <p className="font-display text-sm sm:text-base font-semibold text-white">
              Build a strong foundation in Academics & Practical IT Skills in Dhaka.
            </p>
          </div>
          <Link
            to="/admissions"
            className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-aqua-pill hover:underline shrink-0"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="ch-container relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand Colophon */}
          <div className="lg:col-span-4 space-y-6 pr-0 lg:pr-8">
            <Link to="/" className="inline-block">
              <BrandLogo surface="dark" className="h-11" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {config.institutional_intro}
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white/90">
              <span className="h-2 w-2 rounded-full bg-aqua-pill shrink-0" aria-hidden="true" />
              <span>{config.experience_statement}</span>
            </div>
          </div>

          {/* Academic Navigation */}
          <div className="sm:col-span-6 lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill">
              Academics
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/academics" className="hover:text-aqua-pill transition-colors">Academic Overview</Link></li>
              <li><Link to="/academics/class-4-5" className="hover:text-aqua-pill transition-colors">Primary: Class 4–5</Link></li>
              <li><Link to="/academics/class-6-8" className="hover:text-aqua-pill transition-colors">Junior: Class 6–8</Link></li>
              <li><Link to="/academics/class-9-10" className="hover:text-aqua-pill transition-colors">Secondary: Class 9–10</Link></li>
              <li><Link to="/academics/igcse" className="hover:text-aqua-pill transition-colors">International: IGCSE</Link></li>
              <li><Link to="/academics/o-levels" className="hover:text-aqua-pill transition-colors">International: O Levels</Link></li>
              <li><Link to="/academics/a-levels" className="hover:text-aqua-pill transition-colors">International: A Levels</Link></li>
            </ul>
          </div>

          {/* IT Training Navigation */}
          <div className="sm:col-span-6 lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill">
              IT Training
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/it-training" className="hover:text-aqua-pill transition-colors">IT Training Overview</Link></li>
              <li><Link to="/it-training/graphic-design" className="hover:text-aqua-pill transition-colors">Graphic Design Track</Link></li>
              <li><Link to="/it-training/ui-ux-design" className="hover:text-aqua-pill transition-colors">UI/UX Design Track</Link></li>
              <li><Link to="/it-training/web-development" className="hover:text-aqua-pill transition-colors">Web Development Track</Link></li>
              <li><Link to="/it-training/programming" className="hover:text-aqua-pill transition-colors">Programming Track</Link></li>
              <li><Link to="/it-training/artificial-intelligence" className="hover:text-aqua-pill transition-colors">Artificial Intelligence Track</Link></li>
            </ul>
          </div>

          {/* Institution & Campus Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-aqua-pill">
              Dhaka Campus
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-aqua-pill mt-0.5" />
                <span>{config.address}</span>
              </p>
              {config.phone_primary && (
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-aqua-pill" />
                  <a href={`tel:${config.phone_primary}`} className="hover:text-white">
                    {config.phone_primary}
                  </a>
                </p>
              )}
              {config.email_primary && (
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-aqua-pill" />
                  <a href={`mailto:${config.email_primary}`} className="hover:text-white break-all">
                    {config.email_primary}
                  </a>
                </p>
              )}
              <p className="flex items-start gap-2.5 text-xs text-white/65">
                <Clock className="h-4 w-4 shrink-0 text-aqua-pill/80 mt-0.5" />
                <span>{config.opening_hours}</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              {config.whatsapp_number ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-display font-semibold text-white hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-display font-semibold text-white hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Direct Enquiry & Campus Info</span>
                </Link>
              )}
            </div>

            {(config.facebook_url || config.instagram_url || config.linkedin_url || config.youtube_url) && (
              <div className="flex items-center gap-3 pt-2 text-xs font-display font-semibold uppercase tracking-wider text-white/60">
                {config.facebook_url && (
                  <a href={config.facebook_url} target="_blank" rel="noreferrer" className="rounded-lg bg-white/5 px-2.5 py-1 hover:text-aqua-pill">FB</a>
                )}
                {config.instagram_url && (
                  <a href={config.instagram_url} target="_blank" rel="noreferrer" className="rounded-lg bg-white/5 px-2.5 py-1 hover:text-aqua-pill">IG</a>
                )}
                {config.linkedin_url && (
                  <a href={config.linkedin_url} target="_blank" rel="noreferrer" className="rounded-lg bg-white/5 px-2.5 py-1 hover:text-aqua-pill">IN</a>
                )}
                {config.youtube_url && (
                  <a href={config.youtube_url} target="_blank" rel="noreferrer" className="rounded-lg bg-white/5 px-2.5 py-1 hover:text-aqua-pill">YT</a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Institutional Links & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {year} {config.institution_name}. All rights reserved. Rasulpur R/A, Dhonia, Dhaka.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/faculty" className="hover:text-white transition-colors">Faculty & Trainers</Link>
            <Link to="/campus-life" className="hover:text-white transition-colors">Campus Life</Link>
            <Link to="/achievements" className="hover:text-white transition-colors">Achievements</Link>
            <Link to="/admissions" className="font-semibold text-aqua-pill hover:underline">Admissions</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
