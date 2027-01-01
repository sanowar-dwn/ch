import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "../../types/api";

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[90] flex flex-col bg-forest-950/95 backdrop-blur-md text-white"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 sm:px-8 py-4">
        <div className="flex items-center gap-3 text-xs font-display font-semibold uppercase tracking-wider text-white/80">
          <span className="rounded-full bg-aqua-pill px-3 py-1 text-[11px] font-bold text-forest-950">
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline text-aqua-pill">{current.category_display}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 overflow-hidden">
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-forest-900/90 text-white hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="max-h-full max-w-5xl w-full flex flex-col items-center justify-center">
          {current.media_type === "video" && current.video_url ? (
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/15 bg-forest-950 shadow-brand-lg">
              <iframe
                src={current.video_url}
                title={current.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={current.image_url}
              alt={current.title}
              className="max-h-[68vh] w-auto object-contain rounded-2xl border border-white/15 shadow-brand-lg"
            />
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-forest-900/90 text-white hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div className="border-t border-white/10 px-5 sm:px-8 py-5 bg-forest-900/60">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">{current.title}</h3>
            {current.caption && (
              <p className="text-sm text-white/75 mt-0.5">{current.caption}</p>
            )}
          </div>
          <p className="font-display text-xs font-medium text-aqua-pill shrink-0">
            {current.recorded_label}
          </p>
        </div>
      </div>
    </div>
  );
};
