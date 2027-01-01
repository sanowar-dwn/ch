import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { BrandLogo } from "../ui/BrandLogo";
import { Button } from "../ui/Button";
import { CHWatermark } from "../ui/CHWatermark";
import { useSite } from "../../context/SiteContext";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Academics", path: "/academics" },
  { label: "IT Training", path: "/it-training" },
  { label: "Faculty & Trainers", path: "/faculty" },
  { label: "Campus Life", path: "/campus-life" },
  { label: "Achievements", path: "/achievements" },
  { label: "Contact", path: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dismissedAnnouncement, setDismissedAnnouncement] = useState(false);
  const { announcements, config } = useSite();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const topAnnouncement = announcements[0];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-aqua-border/80 shadow-[0_4px_20px_-10px_rgba(2,75,66,0.08)]">
        {topAnnouncement && !dismissedAnnouncement && (
          <div className="bg-forest text-white">
            <div className="ch-container flex items-center justify-between gap-4 py-2 text-xs">
              <div className="flex items-center gap-2.5 truncate">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua-pill px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-forest-950 shrink-0">
                  <Sparkles className="h-2.5 w-2.5" />
                  Notice
                </span>
                <span className="truncate text-white/90 font-medium">
                  {topAnnouncement.message}
                </span>
                {topAnnouncement.link_url && (
                  <Link
                    to={topAnnouncement.link_url}
                    className="inline-flex shrink-0 items-center gap-1 font-display font-semibold text-aqua-pill hover:underline"
                  >
                    {topAnnouncement.link_label || "Learn More"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDismissedAnnouncement(true)}
                aria-label="Dismiss announcement"
                className="rounded-full text-white/70 hover:text-white hover:bg-white/10 p-1 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="ch-container flex h-20 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="Cerebral Heights Home">
            <BrandLogo surface="light" className="h-10 sm:h-11" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1.5 2xl:gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[13px] font-medium transition-all ${
                    isActive
                      ? "bg-aqua-soft text-forest font-semibold"
                      : "text-ink-600 hover:text-forest hover:bg-aqua-mist"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Button
              to="/admissions"
              variant="forest"
              size="sm"
              arrow="up-right"
              className="whitespace-nowrap"
            >
              Admission / Enquire
            </Button>
          </div>

          {/* Mobile & Tablet Toggle */}
          <div className="flex xl:hidden items-center gap-2.5">
            <Button
              to="/admissions"
              variant="forest"
              size="sm"
              className="hidden sm:inline-flex whitespace-nowrap"
            >
              Enquire Now
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-aqua-border bg-aqua-mist text-forest hover:bg-forest hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Full-Screen Brand Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-[80] flex flex-col bg-forest-gradient text-white xl:hidden overflow-y-auto"
        >
          <CHWatermark
            variant="dark"
            className="fixed -bottom-10 -right-10 w-80 opacity-60"
          />

          <div className="ch-container relative z-10 flex h-20 shrink-0 items-center justify-between border-b border-white/10">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerebral Heights Home"
            >
              <BrandLogo surface="dark" className="h-10" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:border-aqua-pill hover:text-aqua-pill transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="ch-container relative z-10 py-6 flex-1 flex flex-col justify-between gap-8">
            <nav aria-label="Mobile Navigation" className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg sm:text-xl font-semibold transition-colors ${
                      isActive
                        ? "bg-aqua-pill text-forest-950"
                        : "text-white hover:bg-white/10 hover:text-aqua-pill"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </NavLink>
              ))}
            </nav>

            <div className="space-y-5 pb-4">
              <Button
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                variant="aqua"
                size="lg"
                arrow="up-right"
                className="w-full"
              >
                Admission / Enquire Now
              </Button>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4 text-xs text-white/80 space-y-1">
                <p className="font-display font-bold uppercase tracking-wider text-aqua-pill">
                  Dhaka Campus
                </p>
                <p>{config.address}</p>
                <p className="text-white/65">{config.opening_hours}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
