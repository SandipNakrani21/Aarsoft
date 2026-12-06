"use client";

import * as motion from "framer-motion/m";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroBackground } from "@/components/visuals/HeroBackground";
import { stats } from "@/data/company";
import { useMotionTier } from "@/hooks/useMotionTier";
import { useReveal } from "@/hooks/useReveal";
import { useIntroDone } from "@/lib/intro";
import { EASE_OUT } from "@/lib/motion";
import { site } from "@/lib/site-config";

/*
 * The hero shows the first three of the shared figures, with labels worded
 * for the hero. The shared labels elsewhere on the site are unchanged.
 */
const heroLabels = ["Clients Served", "Projects Delivered", "Engineering Experts"];
const heroStats = stats.slice(0, 3).map((item, i) => ({ ...item, label: heroLabels[i] ?? item.label }));
const COUNT_DURATION_MS = 2600;

function countLabel(item: (typeof heroStats)[number], progress: number) {
  return progress === 1 || item.countTo === undefined
    ? item.value
    : `${item.prefix ?? ""}${Math.floor(item.countTo * progress)}${item.suffix ?? ""}`;
}

/*
 * Load sequence, in seconds after the intro loader opens. The whole thing
 * lands inside about 1.4s and nothing waits on it: every control is
 * clickable from the first frame.
 *
 *   0.05  badge
 *   0.15  headline, line by line
 *   0.55  supporting copy
 *   0.68  calls to action, staggered
 */
const SEQUENCE = { badge: 0.05, headline: 0.15, copy: 0.55, ctas: 0.68 };

function HeroStats({ play }: { play: boolean }) {
  const { ref, shown } = useReveal<HTMLDListElement>();
  const reduced = useMotionTier() === "none";
  const values = useRef<(HTMLSpanElement | null)[]>([]);
  const counting = play && shown;

  // All three values use the same elapsed time and reach their totals on the same frame.
  useEffect(() => {
    const update = (progress: number) => {
      heroStats.forEach((item, index) => {
        const element = values.current[index];
        const label = countLabel(item, progress);
        if (element && element.textContent !== label) element.textContent = label;
      });
    };
    if (reduced || !counting) {
      update(1);
      return;
    }

    let startedAt: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      startedAt ??= now;
      const next = Math.min((now - startedAt) / COUNT_DURATION_MS, 1);
      update(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [counting, reduced]);

  return (
    <dl ref={ref} className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-6 border-t border-[rgba(193,184,255,0.18)] pt-8">
      {heroStats.map((item, index) => (
        <div key={item.label}>
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <span className="block text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              <span className="sr-only">{item.value}</span>
              <span aria-hidden="true" className="tabular-nums" ref={(element) => { values.current[index] = element; }}>
                {item.value}
              </span>
            </span>
            <span aria-hidden="true" className="mt-2 block text-[0.9375rem] text-ink-300">
              {item.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Centred hero over the brand artwork (see HeroBackground). Everything sits
 * on one axis — badge, headline, copy, actions, figures — and the section
 * fills the first screen so the artwork frames it on every side.
 */
export function Hero() {
  const reduced = useReducedMotion();
  /* The sequence waits for the intro loader to open, so it plays in view. */
  const play = useIntroDone();

  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: false as const,
          animate: play ? { opacity: 1, y: 0 } : undefined,
          transition: { duration: 0.8, delay, ease: EASE_OUT },
        };

  /*
   * Depth on scroll-out: the copy drifts up slowly and dims while the
   * artwork behind it lags (see HeroBackground). Desktop only.
   */

  return (
    <section
      className="dark-section relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-[calc(var(--nav-h)+3rem)] md:pb-20 md:pt-[calc(var(--nav-h)+4rem)]"
    >
      <HeroBackground />

      <div className="container-x relative">
        <motion.div
          className="mx-auto flex max-w-6xl flex-col items-center text-center"
        >
          <motion.div {...fadeUp(SEQUENCE.badge)}>
            <span className="inline-flex items-center gap-3 rounded-full border border-[rgba(193,184,255,0.28)] bg-[rgba(13,12,21,0.5)] px-5 py-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink-200 backdrop-blur sm:text-[0.875rem] sm:tracking-[0.18em]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--gradient-primary)" }}
              />
              Digital Engineering &amp; Product Development Partner
            </span>
          </motion.div>

          {/* Short lines keep the display type large at every width. */}
          <TextReveal
            as="h1"
            delay={SEQUENCE.headline}
            lines={["Engineering Digital Products", "Built for What’s Next."]}
            gradientLines={[1]}
            fill
            soft
            play={play}
            className="hero-display mx-auto mt-8 text-center font-semibold text-white"
          />

          <motion.p
            {...fadeUp(SEQUENCE.copy)}
            className="mt-8 max-w-[54ch] text-xl leading-relaxed text-ink-200 md:text-2xl"
          >
            {site.shortName} helps startups, businesses and enterprises turn complex ideas
            into scalable software, intelligent applications and digital
            experiences built for real-world growth.
          </motion.p>

          <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
            <motion.div {...fadeUp(SEQUENCE.ctas)} className="w-full sm:w-auto">
              <Magnetic className="flex w-full sm:inline-flex sm:w-auto">
                <ButtonLink href="/contact" prefetch={false} variant="onDark" size="lg" className="w-full sm:w-auto">
                  Start a Project
                  <ArrowIcon />
                </ButtonLink>
              </Magnetic>
            </motion.div>
            <motion.div {...fadeUp(SEQUENCE.ctas + 0.08)} className="w-full sm:w-auto">
              <ButtonLink
                href="/work"
                prefetch={false}
                variant="onDarkGhost"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Our Work
              </ButtonLink>
            </motion.div>
          </div>

          <HeroStats play={play} />
        </motion.div>
      </div>
    </section>
  );
}
