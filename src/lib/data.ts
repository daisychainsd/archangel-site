export interface Bucket {
  slug: string;
  num: string;
  name: string;
  summary: string;
}

export interface FeaturedWork {
  p: string;
  yr: string;
  b: string;
  k: [string, string]; // [color variant, tile size class]
}

export const BUCKETS: Bucket[] = [
  {
    slug: "graphic-design",
    num: "01",
    name: "Graphic Design",
    summary:
      "Print, packaging and digital systems for releases, runs and rotations. Cover-out, label-ready, road-tested.",
  },
  {
    slug: "media-direction",
    num: "02",
    name: "Media Direction",
    summary:
      "Creative direction for moving image — videos, tour content, short-form rotations and documentary cuts.",
  },
  {
    slug: "photo-press-kit",
    num: "03",
    name: "Photo & Press Kit",
    summary:
      "Editorial photography, lookbooks and EPK assembly. Magazine-grade portraits and tour documentation.",
  },
  {
    slug: "stage-design",
    num: "04",
    name: "Stage Design",
    summary:
      "Set design, lighting direction, visual programming. Show-deck through tech rider and load-in.",
  },
  {
    slug: "activations",
    num: "05",
    name: "Activations",
    summary:
      "Launch events, pop-ups, brand partnerships and press showcases. Off-stage moments, on-brand.",
  },
  {
    slug: "social-media",
    num: "06",
    name: "Social Media",
    summary:
      "Channel strategy, asset production and campaign rollout. Steady cadence, sharp drops.",
  },
];

export const FEATURED_WORK: FeaturedWork[] = [
  { p: "Northern Lights", yr: "2025", b: "Media Direction", k: ["ink", "tile-a"] },
  { p: "Late Bloom Tour", yr: "2025", b: "Stage Design", k: ["olive", "tile-b"] },
  { p: "Sleeve Series 03", yr: "2024", b: "Graphic Design", k: ["paper", "tile-c"] },
  { p: "Listening / Berlin", yr: "2025", b: "Activations", k: ["orange", "tile-d"] },
  { p: "Reels Pack 06", yr: "2025", b: "Social Media", k: ["blue", "tile-e"] },
  { p: "EPK V3", yr: "2024", b: "Photo & Press", k: ["paper", "tile-f"] },
];
