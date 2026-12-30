import React, { useEffect, useMemo, useState } from "react";
import { Play, Calendar, MapPin } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { CampusEvent, GalleryItem } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { LightboxModal } from "../components/common/LightboxModal";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

const GALLERY_CATEGORIES = [
  { key: "all", label: "All Plates" },
  { key: "classrooms", label: "Classrooms" },
  { key: "teaching", label: "Teaching Activities" },
  { key: "it_training", label: "IT Training Sessions" },
  { key: "student_projects", label: "Student Projects" },
  { key: "workshops", label: "Workshops" },
  { key: "events", label: "Events" },
  { key: "campus", label: "Campus Environment" },
];

export const CampusLifePage: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [galData, evtData] = await Promise.all([
        chApi.getGallery(),
        chApi.getEvents(),
      ]);
      setGallery(galData);
      setEvents(evtData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const photoItems = useMemo(() => {
    const photos = gallery.filter((g) => g.media_type === "image");
    if (activeCategory === "all") return photos;
    return photos.filter((g) => g.category === activeCategory);
  }, [gallery, activeCategory]);

  const videoItems = useMemo(
    () => gallery.filter((g) => g.media_type === "video"),
    [gallery]
  );

  if (loading) return <EditorialLoadingState label="Loading campus gallery and events..." />;
  if (error) return <EditorialErrorState message={error} onRetry={load} />;

  return (
    <>
      <SEOHead
        title="Campus Life — Classrooms, Studio & Events"
        description="Explore classrooms, teaching sessions, IT training workstations, workshops, and events at Cerebral Heights in Rasulpur R/A, Dhonia, Dhaka."
      />

      {/* Masthead */}
      <section className="border-b border-black bg-white py-16 lg:py-24">
        <div className="ch-container space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-mint" />
            <span className="ch-index-label text-black">
              Campus Life · Rasulpur R/A, Dhonia, Dhaka
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tightest">
                Environment for Focused Study & Digital Craft.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Visual documentation of academic spaces, digital studio setups, workshops, and institutional gatherings. All temporary editorial visuals are directly replaceable with campus photography via Django Admin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Gallery with Category Filter & Lightbox */}
      <section className="py-16 lg:py-24 bg-white border-b border-ink-150">
        <div className="ch-container space-y-10">
          <div className="flex flex-wrap gap-2 border-b border-ink-200 pb-6">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors ${
                  activeCategory === cat.key
                    ? "border-black bg-black text-white"
                    : "border-ink-200 bg-white text-ink-600 hover:border-black"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photoItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left border border-black bg-ink-50 flex flex-col justify-between overflow-hidden focus:outline-none focus:ring-2 focus:ring-mint"
              >
                <div className="aspect-[16/11] w-full overflow-hidden border-b border-black">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover ch-editorial-image group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 bg-white w-full space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-index text-ink-400">
                    <span>{item.category_display}</span>
                    <span className="text-black group-hover:underline">Lightbox +</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-black">
                    {item.title}
                  </h2>
                  {item.caption && (
                    <p className="text-xs text-ink-600 line-clamp-2">{item.caption}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      {videoItems.length > 0 && (
        <section className="py-20 bg-black text-white border-b border-ink-800">
          <div className="ch-container space-y-10">
            <div className="max-w-2xl space-y-2">
              <span className="ch-index-label-dark text-mint">02 / Video Features</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold">
                Video Gallery
              </h2>
              <p className="text-sm text-ink-300">
                Campus walkthroughs, workshop highlights, and academic briefings managed through the institutional CMS.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {videoItems.map((vid) => (
                <div
                  key={vid.id}
                  className="lg:col-span-8 border border-ink-800 bg-ink-950 overflow-hidden"
                >
                  {vid.video_url ? (
                    <div className="aspect-video">
                      <iframe
                        src={vid.video_url}
                        title={vid.title}
                        className="w-full h-full"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="relative aspect-video overflow-hidden border-b border-ink-800">
                      <img
                        src={vid.image_url}
                        alt={vid.title}
                        className="w-full h-full object-cover opacity-65"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/40 space-y-3">
                        <span className="inline-flex h-14 w-14 items-center justify-center bg-mint text-black">
                          <Play className="h-6 w-6 fill-current" />
                        </span>
                        <p className="font-mono text-xs uppercase tracking-index text-white">
                          CMS Video Embed Slot Ready
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="p-6 space-y-1.5">
                    <h3 className="font-display text-xl font-semibold">{vid.title}</h3>
                    <p className="text-sm text-ink-300">{vid.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Events & Workshops */}
      <section className="py-20 bg-ink-50">
        <div className="ch-container space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="ch-index-label">03 / Seminars & Studio Sessions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-editorial">
              Events & Workshops
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((evt) => (
              <article
                key={evt.id}
                className="border border-black bg-white grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-black overflow-hidden">
                  <img
                    src={evt.image_url}
                    alt={evt.title}
                    loading="lazy"
                    className="h-full w-full aspect-[16/10] sm:aspect-auto object-cover ch-editorial-image"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-index">
                      <span className="text-black">{evt.event_type_display}</span>
                      <span className="px-2 py-0.5 bg-ink-50 border border-ink-200 text-ink-600">
                        {evt.division_display}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold">{evt.title}</h3>
                    <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                      {evt.summary}
                    </p>
                  </div>
                  <div className="border-t border-ink-150 pt-3 space-y-1 text-xs text-ink-500">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-black shrink-0" />
                      <span>{evt.date_label}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-black shrink-0" />
                      <span>{evt.venue}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={photoItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </>
  );
};
