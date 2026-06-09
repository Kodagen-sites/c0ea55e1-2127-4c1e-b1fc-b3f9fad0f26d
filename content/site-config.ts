/**
 * Generation manifest (commit ALL axes — Phase Gate verifies completeness):
 *   archetype: G              style: S5                 color_variant: blush-charcoal (locked)
 *   voice_family: V1          card_variant: CV4         cta_variant: CTA1
 *   header_variant: center-logo-split    footer_variant: FT3
 *   hero_overlay: HO3         hero_text: H2             hero_entrance: E2
 *   scene_variant: V3         motion_variant: G.M2
 *   g_render_mode: scrub-cinematic
 *   loading_variant: L1
 *   services_variant: SV3     showcase_variant: PV2
 *   hero_composition: HC5     manifesto_variant: MV3
 *   value_prop_variant: VV3   process_variant: PRV2
 *   booking_pattern: n/a      hero_treatment: scrubbed-frames
 *   glass_material: frosted-hairline   motion_vocabulary: frame-scrub
 *   background_treatment: layered-photography-parallax
 *   card_material_variant: image-reveal-mask
 *   motion_bg_pattern: gradient-mesh-flow   motion_bg_density: subtle
 *   narrative_shape: entrance-approach   camera_vocabulary: forward-dolly
 *   composition_pattern: diagonal-leading-line   subject_position: mid
 *   lighting_temperature: candlelit-warm   industry_video_tone: hospitality-warm-slow
 *   bookingVariant: n/a   cartVariant: n/a   industry: professional
 *   auth_strategy: none   customer_management_enabled: false
 *   subscribers_enabled: false
 *   buildMode: landing   assetMode: live-generate
 */

export const siteConfig = {
  company: {
    name: "Campme",
    fullName: "Campme",
    tagline: "Events & Interior Decor",
    description:
      "Campme designs and styles celebrations and interiors across Lagos — weddings, galas, and living spaces composed with a quiet, considered hand.",
    email: "hello@campme.ng",
    phone: "+234 800 000 0000",
    location: "Lagos, Nigeria",
  },

  contact: {
    email: "hello@campme.ng",
    phone: "+234 800 000 0000",
    location: "Lagos, Nigeria",
  },

  footer: {
    contactEmail: "hello@campme.ng",
    address: "Lagos, Nigeria",
  },

  brand: {
    primary: "#3B3236",
    accent: "#F4C9C1",
    bg: "#FDF5F2",
    ink: "#191418",
  },

  typography: {
    display: "Instrument Serif",
    body: "Work Sans",
  },

  hero: {
    h1: [
      { text: "Spaces", accent: false },
      { text: "worth gathering in.", accent: true },
    ],
  },

  cta: {
    primary: "Plan your event",
    secondary: "View our work",
  },

  features: [
    {
      title: "A single, considered hand from first sketch to final candle.",
      description:
        "We hold the whole picture — concept, styling, florals, and on-the-night direction — so every detail belongs to the same quiet language.",
    },
    {
      title: "Designed for the room you actually have",
      description:
        "Halls, gardens, homes, and rooftops across Lagos — we compose for the space and light in front of us, never a template.",
    },
    {
      title: "Sourced and built in-house",
      description:
        "Drapery, florals, tablescapes, and props are produced by our own team, so the vision arrives intact.",
    },
    {
      title: "Calm on the day",
      description:
        "A dedicated lead runs the floor so you can be a guest at your own celebration.",
    },
  ],

  whyUs: {
    heading: "Why Campme",
    items: [
      {
        title: "Restraint",
        description:
          "Luxury is what you choose to leave out. We edit toward a few perfect gestures rather than a crowded room.",
      },
      {
        title: "Craft",
        description:
          "Every installation is built and finished by hand — the florals, the linens, the light.",
      },
      {
        title: "Care",
        description:
          "We carry the logistics so the day feels effortless to everyone in the room.",
      },
    ],
  },

  sectionThemeWord: "Composed",

  servicesHeading: "What we do",

  services: [
    {
      slug: "weddings",
      name: "Wedding & Event Styling",
      description:
        "Ceremonies and receptions styled end to end — concept, drapery, florals, and the moments between.",
    },
    {
      slug: "corporate",
      name: "Corporate Events",
      description:
        "Galas, launches, and gatherings with the polish your brand is measured by.",
    },
    {
      slug: "interior",
      name: "Interior Decor & Staging",
      description:
        "Living rooms, suites, and spaces composed to feel considered and lived-in.",
    },
    {
      slug: "floral",
      name: "Floral & Tablescape Design",
      description:
        "Centerpieces, installations, and tablescapes built by hand for the room and the light.",
    },
  ],

  mixedMedia: {
    skipSecondaryVideo: true,
    accentEyebrow: "The Outcome",
    accentLine: "A room that feels, somehow, exactly right.",
  },

  manifesto:
    "We believe a celebration should feel inevitable — as if the room could not have been any other way.",

  ctaBlock: {
    heading: "Let's compose something memorable.",
    description:
      "Tell us about the day you're planning and the room you have. We'll take it from there.",
  },

  trustBar: [
    "Weddings",
    "Corporate galas",
    "Interiors",
    "Floral installations",
    "Lagos & beyond",
  ],

  socials: {
    instagram: "https://instagram.com/campme",
    pinterest: "https://pinterest.com/campme",
    whatsapp: "https://wa.me/2348000000000",
  },

  headerVariant: "center-logo-split",
  footerVariant: "FT3",

  scrollHero: {
    archetype: "G",
    styleId: "S5",
    assetMode: "live-generate",
    gRenderMode: "scrub-cinematic",
    imageUrl: "",
    scrollDistance: 3,
  },

  seo: {
    siteUrl: "https://campme.ng",
    defaultTitle: "Campme — Events & Interior Decor in Lagos",
    defaultDescription:
      "Campme designs and styles weddings, corporate events, and interiors across Lagos with a quiet, considered hand.",
    locale: "en_NG",
    twitterHandle: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
