"use client";

import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/data/gallery";
import { ArrowLeft, ArrowRight } from "./icons";

const buttonClass =
  "absolute flex h-11 w-11 items-center justify-center bg-charcoal/90 text-white transition-colors hover:bg-charcoal";

/**
 * Full, uncropped view of a gallery photo, with on-screen arrows and the
 * left/right arrow keys to step through the rest (wrapping at the ends). A native modal <dialog>, so the
 * browser handles focus trapping, Escape, and stacking above the sticky nav.
 *
 * Every way out goes through `dialog.close()` and then `onClose`, rather than
 * unmounting directly — that's what returns focus to the photo that opened it.
 */
export default function PhotoLightbox({
  photos,
  index,
  onIndexChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const photo = photos[index];
  const count = photos.length;
  const prevIndex = (index - 1 + count) % count;
  const nextIndex = (index + 1) % count;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();

    // Stop the page scrolling behind the photo.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  // On window, not the dialog: clicking the photo drops focus to the body, and
  // the arrow keys should keep working after that.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowLeft") onIndexChange(prevIndex);
      else if (e.key === "ArrowRight") onIndexChange(nextIndex);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prevIndex, nextIndex, onIndexChange]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={close}
      aria-label={`Photo ${index + 1} of ${count}`}
      className="m-0 flex h-full outline-none max-h-none w-full max-w-none items-center justify-center bg-black/90 p-4 backdrop:bg-transparent sm:p-12"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        // Remount per photo so the old one doesn't linger while the next loads.
        key={photo.src}
        src={photo.src}
        alt={photo.alt}
        className="max-h-full max-w-full object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        onClick={close}
        aria-label="Close photo"
        className={`${buttonClass} right-4 top-4 text-2xl leading-none`}
      >
        <span aria-hidden="true">&times;</span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange(prevIndex);
        }}
        aria-label="Previous photo"
        className={`${buttonClass} left-2 top-1/2 -translate-y-1/2 sm:left-4`}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange(nextIndex);
        }}
        aria-label="Next photo"
        className={`${buttonClass} right-2 top-1/2 -translate-y-1/2 sm:right-4`}
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </dialog>
  );
}
