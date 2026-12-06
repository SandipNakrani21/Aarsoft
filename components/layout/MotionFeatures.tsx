"use client";

import { domAnimation, LazyMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

export function MotionFeatures({ children }: { children: ReactNode }) {
  const [features, setFeatures] = useState(domAnimation);

  useEffect(() => {
    const desktopLayout = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let disposed = false;

    const loadLayout = () => {
      if (!desktopLayout.matches) return;
      void import("./desktopMotionFeatures").then(({ default: layout }) => {
        if (!disposed) setFeatures(layout);
      });
    };

    loadLayout();
    desktopLayout.addEventListener("change", loadLayout);
    return () => {
      disposed = true;
      desktopLayout.removeEventListener("change", loadLayout);
    };
  }, []);

  return <LazyMotion features={features}>{children}</LazyMotion>;
}
