"use client";

import { useState } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";
import { HeroScrollText, type HeroChapter } from "@/components/motion";
import { frames } from "@/lib/assets";

/**
 * Scrub-cinematic Archetype G hero (g_render_mode: scrub-cinematic).
 * ScrollCanvas scrubs the extracted Veo frame sequence; its live `onProgress`
 * drives HeroScrollText through three chapters. videoSrc falls back to the
 * loop clip if the frame sequence is unavailable.
 */
export default function HeroScrub({ videoSrc }: { videoSrc: string }) {
  const [progress, setProgress] = useState(0);

  const chapters: HeroChapter[] = [
    {
      at: 0,
      eyebrow: "Campme — Lagos",
      headlineLines: ["Spaces", "worth gathering in."],
      subline:
        "Events and interiors styled with a quiet, considered hand.",
    },
    {
      at: 0.4,
      eyebrow: "Weddings · Galas · Interiors",
      headlineLines: ["Composed", "with restraint."],
      subline:
        "A single hand from first sketch to the last lit candle.",
    },
    {
      at: 0.75,
      eyebrow: "Begin",
      headlineLines: ["Stay a", "little longer."],
      cta: { label: "Plan your event", href: "#contact" },
    },
  ];

  return (
    <ScrollCanvas
      frameCount={frames.frameCount}
      pattern={frames.pattern}
      padLength={4}
      scrollDistance={3}
      videoSrc={videoSrc}
      loadingLabel="Campme"
      loadingVariant="L1"
      onProgress={setProgress}
    >
      <HeroScrollText
        progress={progress}
        chapters={chapters}
        position="bottom-left"
        textColor="#FDF5F2"
        accentColor="#F4C9C1"
        accentTextColor="#191418"
      />
    </ScrollCanvas>
  );
}
