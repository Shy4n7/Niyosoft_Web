export type Reel = {
  slug: string;
  title: string;
  text: string;
  width: number;
  height: number;
  /** ISO 8601 duration, for video structured data. */
  duration: string;
  /** Upload date, for video structured data only. Never shown on the page. */
  uploaded: string;
};

/** Short vertical reels. Files live in public/videos/<slug>.mp4 with a <slug>.webp poster. */
export const reels: readonly Reel[] = [
  {
    slug: "shop-film",
    title: "Smart software for shops",
    text: "No more paper bills, lost bills or late payments. Billing, inventory, apps and online ordering for wholesale shops.",
    width: 720,
    height: 1280,
    duration: "PT21S",
    uploaded: "2026-11-29",
  },
  {
    slug: "billing-reel",
    title: "Bill in seconds",
    text: "From hand-written bills and hour-long account closing to GST-ready bills sent on WhatsApp.",
    width: 720,
    height: 1280,
    duration: "PT30S",
    uploaded: "2026-11-29",
  },
  {
    slug: "one-system-reel",
    title: "One reliable system",
    text: "Billing, stock, payments, ordering, apps, websites, automation and AI, all working together.",
    width: 720,
    height: 1280,
    duration: "PT24S",
    uploaded: "2026-11-24",
  },
  {
    slug: "how-we-work-reel",
    title: "From problem to product",
    text: "We start with the problem, not the technology, then build, launch and train your team.",
    width: 478,
    height: 850,
    duration: "PT20S",
    uploaded: "2026-11-22",
  },
];
