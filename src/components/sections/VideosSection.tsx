"use client";

import type { SyntheticEvent } from "react";
import { Reveal } from "../Reveal";
import { SectionHeading } from "./SectionHeading";

type Reel = { slug: string; title: string; text: string; width: number; height: number };

/** Short vertical reels. Files live in public/videos/<slug>.mp4 with a <slug>.webp poster. */
const reels: readonly Reel[] = [
  {
    slug: "shop-film",
    title: "Smart software for shops",
    text: "No more paper bills, lost bills or late payments. Billing, inventory, apps and online ordering for wholesale shops.",
    width: 720,
    height: 1280,
  },
  {
    slug: "billing-reel",
    title: "Bill in seconds",
    text: "From hand-written bills and hour-long account closing to GST-ready bills sent on WhatsApp.",
    width: 720,
    height: 1280,
  },
  {
    slug: "one-system-reel",
    title: "One reliable system",
    text: "Billing, stock, payments, ordering, apps, websites, automation and AI, all working together.",
    width: 720,
    height: 1280,
  },
  {
    slug: "how-we-work-reel",
    title: "From problem to product",
    text: "We start with the problem, not the technology, then build, launch and train your team.",
    width: 478,
    height: 850,
  },
];

/** Pause every other reel when one starts, so only one plays at a time. */
function pauseOthers(event: SyntheticEvent<HTMLVideoElement>) {
  document.querySelectorAll<HTMLVideoElement>("#videos video").forEach((video) => {
    if (video !== event.currentTarget) video.pause();
  });
}

export function VideosSection() {
  return (
    <section id="videos" className="scroll-mt-20 bg-paper px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="See it in action"
          title="Our ideas in"
          accent="motion"
          intro="Short videos on the problems we solve and how we solve them."
        />
        <ul className="mx-auto mt-12 grid max-w-sm gap-6 sm:max-w-3xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
          {reels.map((reel, index) => (
            <li key={reel.slug}>
              <Reveal delay={index * 120} className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white">
                <div className="aspect-[9/16] w-full bg-navy">
                  <video
                    className="h-full w-full object-cover"
                    src={`/videos/${reel.slug}.mp4`}
                    poster={`/videos/${reel.slug}.webp`}
                    width={reel.width}
                    height={reel.height}
                    controls
                    playsInline
                    preload="none"
                    onPlay={pauseOthers}
                    aria-label={`${reel.title} video`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{reel.title}</h3>
                  <p className="mt-2 text-slate">{reel.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
