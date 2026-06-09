import { siteConfig } from "@/content/site-config";
import { imageSlot, videoSlot } from "@/lib/assets";
import HeroScrub from "@/components/HeroScrub";
import ContactForm from "@/components/ContactForm";
import {
  FadeUp,
  StaggerChildren,
  TextReveal,
  ImageRevealMask,
} from "@/components/motion";

export default function HomePage() {
  return (
    <main className="relative bg-bg text-fg">
      <HeroScrub videoSrc={videoSlot("scene-1")} />
      <AboutSection />
      <ThemeWordSection />
      <ServicesSection />
      <WorkSection />
      <ContactSection />
    </main>
  );
}

// ── #about — image + studio copy + ethos ──────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="section-pad border-t border-primary/10 px-6">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <FadeUp>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary/60">
              The studio
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] md:text-6xl">
              {siteConfig.features[0].title}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-primary/75">
              {siteConfig.company.description}
            </p>
          </FadeUp>

          <StaggerChildren staggerDelay={0.08} initialDelay={0.3} className="mt-10 space-y-5">
            {siteConfig.whyUs.items.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <div>
                  <div className="font-display text-lg">{item.title}</div>
                  <div className="mt-0.5 text-sm text-primary/65">{item.description}</div>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>

        <div>
          <ImageRevealMask
            src={imageSlot("section-about")}
            alt="An elegant Campme table setting"
            aspectClass="aspect-[4/5]"
            className="rounded-2xl border border-primary/10 bg-surface/40"
          />
        </div>
      </div>
    </section>
  );
}

// ── Oversized type manifesto (MV3) ────────────────────────────────────
function ThemeWordSection() {
  return (
    <section className="relative overflow-hidden bg-surface px-6 py-24 md:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <FadeUp>
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary/60">
            {siteConfig.whyUs.heading}
          </div>
        </FadeUp>

        <TextReveal
          as="h2"
          className="mt-6 break-words font-display text-[80px] font-light leading-[0.88] tracking-tight text-primary sm:text-[140px] md:text-[220px] lg:text-[300px]"
          stagger={0.08}
        >
          {siteConfig.sectionThemeWord}
        </TextReveal>

        <FadeUp delay={0.4}>
          <p className="mt-10 max-w-xl text-base text-primary/80 md:text-lg">
            {siteConfig.manifesto}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

// ── #services — image grid (SV3) ──────────────────────────────────────
function ServicesSection() {
  return (
    <section id="services" className="section-pad border-t border-primary/10 px-6">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12">
          <FadeUp>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary/60">
              {siteConfig.servicesHeading}
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-3 font-display text-4xl font-light md:text-6xl">
              A few perfect gestures.
            </h2>
          </FadeUp>
        </div>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {siteConfig.services.map((svc) => {
            const img = imageSlot(`service-${svc.slug}`);
            return (
              <div
                key={svc.slug}
                className="group block overflow-hidden rounded-2xl border border-primary/10 bg-bg transition-colors hover:border-primary/30"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface/40">
                  {img && (
                    <img
                      src={img}
                      alt={svc.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{svc.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary/65">
                    {svc.description}
                  </p>
                </div>
              </div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

// ── #work — showcase gallery (PV2) ────────────────────────────────────
function WorkSection() {
  const shots = [
    { slot: "showcase-1", tall: true },
    { slot: "showcase-2", tall: false },
    { slot: "showcase-3", tall: true },
    { slot: "showcase-4", tall: false },
  ];
  return (
    <section id="work" className="section-pad bg-ink px-6 text-bg">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12">
          <FadeUp>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-bg/50">
              Selected work
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-3 font-display text-4xl font-light md:text-6xl">
              Rooms we&rsquo;ve composed.
            </h2>
          </FadeUp>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {shots.map(({ slot, tall }, i) => {
            const img = imageSlot(slot);
            return (
              <FadeUp
                key={slot}
                delay={i * 0.08}
                className={tall ? "row-span-2" : ""}
              >
                <div
                  className={`overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${
                    tall ? "aspect-[3/4] md:h-full" : "aspect-[4/3]"
                  }`}
                >
                  {img && (
                    <img
                      src={img}
                      alt="Campme event styling"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  )}
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── #contact — CTA + details + form ───────────────────────────────────
function ContactSection() {
  const ctaImg = imageSlot("section-cta");
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28">
      {ctaImg && (
        <img
          src={ctaImg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-bg/82 backdrop-blur-[2px]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <FadeUp>
            <h2 className="font-display text-5xl font-light leading-[1.0] md:text-7xl">
              {siteConfig.ctaBlock.heading}
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-md text-lg text-primary/75">
              {siteConfig.ctaBlock.description}
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <dl className="mt-10 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-20 font-mono uppercase tracking-[0.2em] text-primary/45">
                  Email
                </dt>
                <dd>
                  <a href={`mailto:${siteConfig.company.email}`} className="hover:underline">
                    {siteConfig.company.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 font-mono uppercase tracking-[0.2em] text-primary/45">
                  Phone
                </dt>
                <dd>
                  <a href={`tel:${siteConfig.company.phone}`} className="hover:underline">
                    {siteConfig.company.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 font-mono uppercase tracking-[0.2em] text-primary/45">
                  Studio
                </dt>
                <dd>{siteConfig.company.location}</dd>
              </div>
            </dl>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-primary/50">
              {siteConfig.trustBar.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.2}>
          <div className="rounded-3xl border border-primary/10 bg-bg/80 p-7 backdrop-blur-md">
            <ContactForm />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
