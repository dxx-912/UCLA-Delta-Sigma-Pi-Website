// Homepage photo carousel.
//
// Photos show in the order listed, which follows the files' numbering. The
// homepage and Actives page both use this list.
//
// The slots are square, so `object-cover` trims the sides of landscape files and
// the top/bottom of portrait ones. Photos that don't survive a plain centre crop
// get an override in POSITION below.

export interface GalleryPhoto {
  src: string;
  alt: string;
  /**
   * CSS `object-position`, for photos whose subject isn't centred in the frame.
   * Only the overflow can pan, so how far a given percentage moves the subject
   * depends on the file's aspect ratio — a 4:3 photo in a square slot overflows
   * 33% of the box, a 16:9 one overflows 78%. Lower values push the subject
   * right, higher values push it left. Omit for a plain centre crop.
   */
  position?: string;
  /**
   * Extra magnification past `object-cover`, e.g. 1.15 for 15% closer. Applied
   * as a transform inside a clipping wrapper, so it crops in rather than
   * overflowing the slot. Omit for no extra zoom.
   */
  zoom?: number;
}

const DIR = "/images/gallery photos";

/** Per-file zoom past `object-cover`; everything else sits at cover scale. */
const ZOOM: Record<string, number> = {};

/** Per-file object-position overrides; everything else centre-crops. */
const POSITION: Record<string, string> = {
  // portrait — keep the front row and paddles, trim the ceiling
  "3.jpeg": "center bottom",
  // faces sit right of centre — nudge left so the right edge isn't cut
  "4.JPG": "79% center",
  // line is wider than the square — leave out one end rather than cut two faces
  "10.jpg": "66% center",
};

export const galleryPhotos: GalleryPhoto[] = [
  "1.webp",
  "2.webp",
  "3.jpeg",
  "4.JPG",
  "5.JPG",
  "6.jpg",
  "7.jpg",
  "8.JPG",
  "9.webp",
  "10.jpg",
  "11.JPG",
  "12.JPG",
].map((file) => ({
  src: `${DIR}/${file}`,
  alt: "UCLA Delta Sigma Pi brothers at a chapter event",
  position: POSITION[file],
  zoom: ZOOM[file],
}));
