"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./SolutionStack.module.css";

export function SolutionStack({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const layers = [...stack.querySelectorAll<HTMLElement>(`:scope > li > .${styles.layer}`)];
    if (!layers.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let sticky = false;

    function update() {
      frame = 0;
      if (!stack || !sticky) return;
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
      if (!frame && sticky) frame = requestAnimationFrame(update);
    }

    function syncLayout() {
      sticky = motion.matches && getComputedStyle(layers[0]).position === "sticky";
      scheduleUpdate();
    }

    const resize = new ResizeObserver(scheduleUpdate);
    resize.observe(stack);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", syncLayout);
    motion.addEventListener("change", syncLayout);
    syncLayout();

    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", syncLayout);
      motion.removeEventListener("change", syncLayout);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <ol ref={stackRef} className={styles.stack} role="list" aria-label="Solutions">{children}</ol>;
}
