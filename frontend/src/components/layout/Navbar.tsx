import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "../ui/BrandLogo";
import { Button } from "../ui/Button";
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
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-ink-150">
        {topAnnouncement && !dismissedAnnouncement && (
          <div className="bg-black text-white border-b border-ink-800">
            <div className="ch-container flex items-center justify-between gap-4 py-2 text-xs">
              <div className="flex items-center gap-2.5 truncate">
                <span className="inline-block h-1.5 w-1.5 shrink-0 bg-mint" aria-hidden="true" />
                <span className="truncate text-ink-200">{topAnnouncement.message}</span>
                {topAnnouncement.link_url && (
                  <Link
                    to={topAnnouncement.link_url}
                    className="inline-flex shrink-0 items-center gap-1 font-medium text-mint hover:underline"
                  >
                    {topAnnouncement.link_label || "Learn More"}
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDismissedAnnouncement(true)}
                aria-label="Dismiss announcement"
                className="text-ink-400 hover:text-white p-1"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="ch-container flex h-20 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="Cerebral Heights Home">
            <BrandLogo surface="light" className="h-8 sm:h-9" />
          </Link>

          {/* Desktop Navigation — Single-line architectural precision */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-2 text-[13px] font-medium tracking-tight transition-colors ${
                    isActive ? "text-black" : "text-ink-500 hover:text-black"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-mint"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Button to="/admissions" variant="mint" size="sm" arrow="up-right" className="whitespace-nowrap">
              Admission / Enquire Now
            </Button>
          </div>

          {/* Mobile & Tablet Toggle */}
          <div className="flex xl:hidden items-center gap-3">
            <Button
              to="/admissions"
              variant="mint"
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
              className="inline-flex h-11 w-11 items-center justify-center border border-black bg-white text-black hover:bg-black hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Full-Screen Editorial Drawer (Rendered outside <header> to prevent backdrop-filter clipping) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-[80] flex flex-col bg-black text-white xl:hidden overflow-y-auto"
        >
          <div className="ch-container flex h-20 shrink-0 items-center justify-between border-b border-ink-800">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerebral Heights Home"
            >
              <BrandLogo surface="dark" className="h-8 sm:h-9" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-ink-700 bg-black text-white hover:border-mint hover:text-mint transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="ch-container py-6 flex-1 flex flex-col justify-between gap-8">
            <nav aria-label="Mobile Navigation" className="divide-y divide-ink-800 border-b border-ink-800">
              {NAV_ITEMS.map((item, index) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-3.5 font-display text-xl sm:text-2xl transition-colors ${
                      isActive ? "text-mint" : "text-white hover:text-mint"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="space-y-5 pb-4">
              <Button
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                variant="mint"
                size="lg"
                arrow="up-right"
                className="w-full"
              >
                Admission / Enquire Now
              </Button>
              <div className="border-t border-ink-800 pt-4 text-xs text-ink-300 space-y-1">
                <p className="font-mono uppercase tracking-index text-ink-400">Campus Location</p>
                <p>{config.address}</p>
                <p>{config.opening_hours}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
