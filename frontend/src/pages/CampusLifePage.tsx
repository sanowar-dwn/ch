import React, { useEffect, useMemo, useState } from "react";
import { Play, Calendar, MapPin } from "lucide-react";
import { chApi, extractApiError } from "../services/api";
import type { CampusEvent, GalleryItem } from "../types/api";
import { SEOHead } from "../components/common/SEOHead";
import { LightboxModal } from "../components/common/LightboxModal";
import { CHWatermark } from "../components/ui/CHWatermark";
import {
  EditorialErrorState,
  EditorialLoadingState,
} from "../components/ui/PageStates";

const GALLERY_CATEGORIES = [
  { key: "all", label: "All Photos" },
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
      <section className="relative overflow-hidden border-b border-aqua-border/70 bg-brand-wash py-16 lg:py-24">
        <CHWatermark
          variant="light"
          className="absolute right-8 top-8 w-80 sm:w-[420px]"
        />
        <div className="ch-container relative z-10 space-y-6">
          <span className="ch-pill">
            Campus Life · Rasulpur R/A, Dhonia, Dhaka
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tightest">
                <span className="text-forest">Spaces for Study &</span>{" "}
                <span className="text-ink-900">Practical Learning.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                Photos of classrooms, study sessions, computer desks, and workshops. Campus photos can be updated anytime in the admin panel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Gallery with Category Filter & Lightbox */}
      <section className="py-16 lg:py-24 bg-white border-b border-aqua-border/70">
        <div className="ch-container space-y-10">
          <div className="flex flex-wrap gap-2 border-b border-aqua-border/70 pb-6">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                  activeCategory === cat.key
                    ? "bg-forest text-white shadow-sm"
                    : "border border-aqua-border bg-aqua-mist text-ink-600 hover:border-forest hover:text-forest"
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
                className="group text-left ch-card ch-card-hover flex flex-col justify-between overflow-hidden focus:outline-none focus:ring-2 focus:ring-teal"
              >
                <div className="p-2.5 pb-0 w-full">
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-xl">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover ch-brand-image"
                    />
                  </div>
                </div>
                <div className="p-5 bg-white w-full space-y-1.5">
                  <div className="flex items-center justify-between font-display text-xs font-bold">
                    <span className="uppercase tracking-wider text-teal">
                      {item.category_display}
                    </span>
                    <span className="rounded-full bg-aqua-soft px-2.5 py-0.5 text-[11px] text-forest group-hover:bg-forest group-hover:text-white transition-colors">
                      View +
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink-900">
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
        <section className="relative overflow-hidden py-20 bg-forest-gradient text-white">
          <CHWatermark
            variant="dark"
            className="absolute -right-12 bottom-0 w-80 opacity-45"
          />
          <div className="ch-container relative z-10 space-y-10">
            <div className="max-w-2xl space-y-3">
              <span className="ch-pill">Video Features</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                Campus <span className="text-aqua-pill">Video Gallery</span>
              </h2>
              <p className="text-sm text-white/80">
                Campus walkthroughs, workshop highlights, and academic briefings managed through the institutional CMS.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {videoItems.map((vid) => (
                <div
                  key={vid.id}
                  className="lg:col-span-8 rounded-3xl border border-white/15 bg-white/5 overflow-hidden shadow-brand-lg"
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
                    <div className="relative aspect-video overflow-hidden border-b border-white/15">
                      <img
                        src={vid.image_url}
                        alt={vid.title}
                        className="w-full h-full object-cover opacity-75"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-forest-950/45 space-y-3">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-aqua-pill text-forest-950 shadow-brand">
                          <Play className="h-6 w-6 fill-current" />
                        </span>
                        <p className="font-display text-xs font-bold uppercase tracking-wider text-white">
                          CMS Video Embed Slot Ready
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="p-6 space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-white">{vid.title}</h3>
                    <p className="text-sm text-white/75">{vid.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Events & Workshops */}
      <section className="py-20 bg-brand-wash">
        <div className="ch-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="ch-pill-soft">Seminars & Studio Sessions</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-editorial">
              <span className="text-forest">Events &</span>{" "}
              <span className="text-ink-900">Workshops</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((evt) => (
              <article
                key={evt.id}
                className="group ch-card ch-card-hover overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 p-3 pb-0 sm:pb-3 sm:pr-0">
                  <div className="h-full overflow-hidden rounded-xl bg-aqua-mist">
                    <img
                      src={evt.image_url}
                      alt={evt.title}
                      loading="lazy"
                      className="h-full w-full aspect-[16/10] sm:aspect-auto object-cover ch-brand-image"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-display text-xs">
                      <span className="font-bold uppercase tracking-wider text-teal">
                        {evt.event_type_display}
                      </span>
                      <span className="rounded-full bg-aqua-pill px-2.5 py-0.5 text-[10.5px] font-bold text-forest-950">
                        {evt.division_display}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink-900">
                      {evt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                      {evt.summary}
                    </p>
                  </div>
                  <div className="rounded-xl bg-forest text-white p-3.5 space-y-1.5 text-xs">
                    <p className="flex items-center gap-2 font-medium">
                      <Calendar className="h-3.5 w-3.5 text-aqua-pill shrink-0" />
                      <span>{evt.date_label}</span>
                    </p>
                    <p className="flex items-center gap-2 text-white/85">
                      <MapPin className="h-3.5 w-3.5 text-aqua-pill shrink-0" />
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
