"use client";

import { useEffect } from "react";
import styles from "./ScrollScene.module.css";

export function ScrollSceneObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const sceneSelector = `.${styles.scene}[data-motion]`;
    const cardSelector = `${sceneSelector} [data-reveal-card]`;
    const target = document.querySelector(":target");
    const scenes = [...document.querySelectorAll<HTMLElement>(sceneSelector)].filter(
      (scene) => !scene.contains(target),
    );
    const cards = [...document.querySelectorAll<HTMLElement>(cardSelector)];
    const elements = [...scenes, ...cards];
    if (!elements.length) return;

    const observed = new Set(elements);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        const element = target as HTMLElement;
        if (!observed.has(element)) continue;
        if (element.dataset.reveal === "waiting") {
          if (!isIntersecting) continue;
          element.dataset.reveal = "playing";
        } else if (!isIntersecting && (
          boundingClientRect.top >= (rootBounds?.bottom ?? window.innerHeight) ||
          (element.hasAttribute("data-reveal-card") && boundingClientRect.height === 0)
        )) {
          // Mobile grids may not have measured cards until their section nears the viewport.
          element.dataset.reveal = "waiting";
          continue;
        }
        observed.delete(element);
        observer.unobserve(element);
      }
    });

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const selector of [sceneSelector, cardSelector]) {
        const element = event.target.closest<HTMLElement>(selector);
        if (!element) continue;
        delete element.dataset.reveal;
        observed.delete(element);
        observer.unobserve(element);
      }
    };

    const showAll = () => {
      observer.disconnect();
      observed.clear();
      for (const element of elements) delete element.dataset.reveal;
    };

    for (const element of elements) observer.observe(element);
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
