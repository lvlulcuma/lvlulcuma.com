// Page videos: a short film that walks through what one page covers, shown right under the page's title
// (src/components/PageVideo.astro). Each comes in two shapes: wide (16:9) for wider screens and tall (9:16) for phones.
// The videos are in English, with English captions in the picture, so pages in other languages say so under the player.
//
// The MP4s are not in this repository: they're in Cloudflare R2 (bucket lvlulcuma-media), served at MEDIA below
// (public/_headers lets pages play them: media-src). Name them `<file>-wide.mp4` and `<file>-tall.mp4`.
// The posters, each video's first frame as WebP, are the site's own files: public/video/<poster>-wide.webp and -tall.webp.
//
// To replace a video, upload it under a new name (…-v2-wide.mp4) and change `file` here. media.lvlulcuma.com keeps every
// file in Cloudflare's cache for a month, so a file uploaded again under the same name would keep playing the old one.

export const MEDIA = "https://media.lvlulcuma.com";

export type PageVideo = {
  file: string; // the MP4s' path on MEDIA, without "-wide.mp4" / "-tall.mp4"
  poster: string; // the posters' path in public/, without "-wide.webp" / "-tall.webp"
  seconds: number; // how long it runs
};

/** The pages that have a video, by their address after /<lang>/. */
export const VIDEOS: Record<string, PageVideo> = {
  "bug-bounty": { file: "bug-bounty/hub-v1", poster: "/video/bug-bounty/hub", seconds: 338 },
  "bug-bounty/setup": { file: "bug-bounty/setup-v1", poster: "/video/bug-bounty/setup", seconds: 318 },
};
