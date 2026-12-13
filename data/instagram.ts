// "Follow our journey on Instagram" grid on the homepage.
//
// Unlike the gallery carousel, order here is meaningful: newest post first,
// left to right and top to bottom, mirroring the Instagram feed. The grid shows
// 8 posts, and the files are numbered 1-8 in that order.
//
// Tiles are square and most covers are tall posters, so `object-cover` trims the
// top and bottom. Covers whose headline would be cut get an override in POSITION.

export interface InstagramPost {
  src: string;
  alt: string;
  /** CSS `object-position` for the square crop. Omit for a centre crop. */
  position?: string;
}

const DIR = "/images/Instagram photos";

const POSITION: Record<string, string> = {
  // landscape group photo — people sit left of centre
  "2.jpg": "28% center",
  // posters — keep the headline at the top in frame
  "4.jpg": "center 21%",
  "5.jpg": "center 10%",
  "6.jpg": "center top",
};

export const instagramPosts: InstagramPost[] = [
  "1.png",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
].map((file, i) => ({
  src: `${DIR}/${file}`,
  alt: `UCLA Delta Sigma Pi Instagram post ${i + 1}`,
  position: POSITION[file],
}));
