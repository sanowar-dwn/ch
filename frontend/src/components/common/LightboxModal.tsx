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
      className="fixed inset-0 z-[90] flex flex-col bg-black/95 text-white"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-ink-800 px-5 sm:px-8 py-4">
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-index text-ink-300">
          <span className="h-1.5 w-1.5 bg-mint" />
          <span>
            Plate {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline text-ink-500">·</span>
          <span className="hidden sm:inline text-mint">{current.category_display}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center border border-ink-700 text-white hover:border-mint hover:text-mint transition-colors"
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
            className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-ink-700 bg-black/80 text-white hover:border-mint hover:text-mint transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="max-h-full max-w-5xl w-full flex flex-col items-center justify-center">
          {current.media_type === "video" && current.video_url ? (
            <div className="w-full aspect-video border border-ink-800 bg-ink-950">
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
              className="max-h-[68vh] w-auto object-contain border border-ink-800"
            />
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-ink-700 bg-black/80 text-white hover:border-mint hover:text-mint transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div className="border-t border-ink-800 px-5 sm:px-8 py-5 bg-black">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-medium text-white">{current.title}</h3>
            {current.caption && (
              <p className="text-sm text-ink-300 mt-0.5">{current.caption}</p>
            )}
          </div>
          <p className="font-mono text-[11px] text-ink-400 shrink-0">
            {current.recorded_label}
          </p>
        </div>
      </div>
    </div>
  );
};
