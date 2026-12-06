"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./SolutionStack.module.css";

export function SolutionStack({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || typeof IntersectionObserver === "undefined") return;

    const layers = [...stack.querySelectorAll<HTMLElement>(`:scope > li > .${styles.layer}`)];
    if (!layers.length) return;
    // Keep this in sync with the sticky media query in SolutionStack.module.css.
    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-width: 48rem) and (min-height: 25rem), " +
      "(prefers-reduced-motion: no-preference) and (max-width: 47.999rem) and (min-height: 30rem)",
    );
    let frame = 0;
    let visible = false;
    let listening = false;

    function update() {
      frame = 0;
      if (!stack || !listening) return;
      const track = stack.getBoundingClientRect();
      if (track.bottom <= 0 || track.top >= window.innerHeight) return;

      // The incoming card keeps its normal scroll position until it pins. Its
      // overlap drives the card underneath, including when scrolling back up.
      const boxes = layers.map((layer) => layer.getBoundingClientRect());
      layers.slice(0, -1).forEach((layer, index) => {
        const current = boxes[index];
        const leadIn = Math.min(12, current.height * 0.08);
        const overlap = (current.bottom + leadIn - boxes[index + 1].top) / (current.height + leadIn);
        layer.style.setProperty("--stack-overlap", String(Math.max(0, Math.min(1, overlap))));
      });
    }

    function scheduleUpdate() {
      if (!frame && listening) frame = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(scheduleUpdate);
    function stop() {
      if (!listening) return;
      listening = false;
      resize.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function syncLayout() {
      if (!visible || !motion.matches) return stop();
      if (!listening && stack) {
        listening = true;
        resize.observe(stack);
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
      }
      scheduleUpdate();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncLayout();
    }, { rootMargin: "120px 0px" });
    visibility.observe(stack);
    motion.addEventListener("change", syncLayout);

    return () => {
      visibility.disconnect();
      motion.removeEventListener("change", syncLayout);
      stop();
    };
  }, []);

  return <ol ref={stackRef} className={styles.stack} role="list" aria-label="Solutions">{children}</ol>;
}
