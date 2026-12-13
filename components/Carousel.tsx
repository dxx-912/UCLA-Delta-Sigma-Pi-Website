"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { GalleryPhoto } from "@/data/gallery";
import { ArrowLeft, ArrowRight } from "./icons";
import PhotoLightbox from "./PhotoLightbox";

/**
 * Auto-advancing, swipeable photo carousel for the homepage gallery
 * (Section 5.1 — converts the current static row of photos into a real
 * carousel; same photos, same crop treatment, just presented with motion).
 *
 * Photo order comes from data/gallery.ts. Clicking a photo opens it uncropped in
 * PhotoLightbox.
 */
export default function Carousel({
  photos,
  surface = "dark",
}: {
  photos: GalleryPhoto[];
  /** Background the carousel sits on, so the arrow buttons contrast with it. */
  surface?: "dark" | "light";
}) {
  const buttonClass = `flex h-9 w-9 items-center justify-center transition-colors ${
    surface === "dark"
      ? "bg-white/90 text-charcoal hover:bg-white"
      : "bg-charcoal/90 text-white hover:bg-charcoal"
  }`;
  const count = photos.length;
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // A swipe ends with a click on the photo under the pointer; this tells the
  // two apart so swiping doesn't open the lightbox.
  const draggedRef = useRef(false);

  // Responsive number of visible slides.
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, count - visible);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const next = useCallback(
    () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
    [maxIndex],
  );
  const prev = useCallback(
    () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
    [maxIndex],
  );

  // Auto-advance.
  useEffect(() => {
    if (paused || expanded !== null) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [next, paused, expanded]);

  return (
    <div
      className="select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <motion.div
          ref={trackRef}
          className="flex"
          animate={{ x: `-${index * (100 / visible)}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 34 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onPointerDownCapture={() => {
            draggedRef.current = false;
          }}
          onDragStart={() => {
            draggedRef.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) next();
            else if (info.offset.x > 60) prev();
          }}
        >
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className="shrink-0 basis-full px-1.5 sm:basis-1/2 lg:basis-1/3"
            >
              {/* Square slot, so object-cover trims the photo rather than
                  letterboxing; clicking shows it uncropped. The wrapper clips, which is
                  what lets `zoom` scale past cover without the image spilling
                  over the neighbouring slides. */}
              <button
                type="button"
                aria-label={`View full photo ${i + 1} of ${count}`}
                // Off-screen slides stay out of the tab order.
                tabIndex={i >= index && i < index + visible ? 0 : -1}
                onClick={(e) => {
                  // detail is 0 for keyboard clicks, which are never a swipe.
                  if (e.detail === 0 || !draggedRef.current) setExpanded(i);
                }}
                className="block aspect-square w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  // Inline rather than Tailwind classes: these are per-photo
                  // values from data, which JIT can't generate class names for.
                  style={{
                    objectPosition: photo.position ?? "center",
                    transform: photo.zoom ? `scale(${photo.zoom})` : undefined,
                  }}
                  draggable={false}
                  loading="lazy"
                />
              </button>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={prev}
          aria-label="Previous photos"
          className={buttonClass}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          onClick={next}
          aria-label="Next photos"
          className={buttonClass}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {expanded !== null && (
        <PhotoLightbox
          photos={photos}
          index={expanded}
          onIndexChange={setExpanded}
          onClose={() => setExpanded(null)}
        />
      )}
    </div>
  );
}
