import assetManifest from "@/content/asset-manifest.json";
import framesManifest from "@/content/frames-manifest.json";

type AssetManifest = {
  images?: Record<string, string>;
  videos?: Record<string, string>;
};

const manifest = assetManifest as AssetManifest;

/** CDN URL for a generated/resolved image slot, or "" if absent. */
export function imageSlot(slot: string): string {
  return manifest.images?.[slot] ?? "";
}

/** CDN URL for a generated video slot (e.g. "scene-1"), or "" if absent. */
export function videoSlot(slot: string): string {
  return manifest.videos?.[slot] ?? "";
}

/** Scrub-hero frame sequence — extracted + uploaded by the platform. */
export const frames = {
  frameCount: framesManifest.frameCount as number,
  pattern: framesManifest.frameUrlTemplate as string,
};
