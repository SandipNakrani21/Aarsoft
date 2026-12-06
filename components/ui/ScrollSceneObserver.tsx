"use client";

import { useEffect } from "react";
import styles from "./ScrollScene.module.css";

export function ScrollSceneObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const selector = `.${styles.scene}[data-motion]`;
    const target = document.querySelector(":target");
    const scenes = [...document.querySelectorAll<HTMLElement>(selector)].filter(
      (scene) => !scene.contains(target),
    );
    if (!scenes.length) return;

    const observed = new Set(scenes);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        const scene = target as HTMLElement;
        if (!observed.has(scene)) continue;
        if (scene.dataset.reveal === "waiting") {
          if (!isIntersecting) continue;
          scene.dataset.reveal = "playing";
        } else if (!isIntersecting && boundingClientRect.top >= (rootBounds?.bottom ?? window.innerHeight)) {
          scene.dataset.reveal = "waiting";
          continue;
        }
        observed.delete(scene);
        observer.unobserve(scene);
      }
    });

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const scene = event.target.closest<HTMLElement>(selector);
      if (!scene || (!observed.has(scene) && !scene.dataset.reveal)) return;
      delete scene.dataset.reveal;
      observed.delete(scene);
      observer.unobserve(scene);
    };

    const showAll = () => {
      observer.disconnect();
      observed.clear();
      for (const scene of scenes) delete scene.dataset.reveal;
    };

    for (const scene of scenes) observer.observe(scene);
    document.addEventListener("focusin", revealFocused);
    motionPreference.addEventListener("change", showAll);
    return () => {
      document.removeEventListener("focusin", revealFocused);
      motionPreference.removeEventListener("change", showAll);
      showAll();
    };
  }, []);

  return null;
}
