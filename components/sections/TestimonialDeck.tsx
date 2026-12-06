"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Testimonial } from "@/data/company";
import styles from "./TestimonialDeck.module.css";

const rotations = [-6, 0, 4, -3, 2];

export function TestimonialDeck({ entries }: { entries: Testimonial[] }) {
  const deckRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck?.parentElement || typeof IntersectionObserver === "undefined") return;

    deck.dataset.deal = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.22) return;
      deck.dataset.deal = "playing";
      observer.disconnect();
    }, { threshold: 0.22 });

    observer.observe(deck.parentElement);
    return () => {
      observer.disconnect();
      delete deck.dataset.deal;
    };
  }, []);

  return (
    <div className={styles.presentation} data-nosnippet="">
      <p className={styles.hint}>Swipe to read more testimonials.</p>
      <div className={styles.scroller} role="region" aria-label="Testimonial cards" tabIndex={0}>
        <ul
          ref={deckRef}
          role="list"
          aria-label="Sample testimonials"
          className={styles.deck}
          style={{ "--card-count": entries.length } as CSSProperties}
        >
          {entries.map((entry, index) => {
            const rotation = rotations[index % rotations.length];
            const motion = {
              "--card-index": index,
              "--origin-offset": (entries.length - 1) / 2 - index,
              "--rest-angle": `${rotation}deg`,
              "--entry-angle": `${rotation * 1.6}deg`,
            } as CSSProperties;

            return (
              <li key={`${entry.name}-${entry.quote}`} className={styles.item} style={motion}>
                <figure className={styles.card}>
                  <span aria-hidden="true" className={styles.mark}>&ldquo;</span>
                  <blockquote className={styles.quote}>
                    <p>{entry.quote}</p>
                  </blockquote>
                  <figcaption className={styles.byline}>
                    <span aria-hidden="true" className={styles.initials}>{entry.initials}</span>
                    <span>
                      <span className={styles.name}>{entry.name} — sample</span>
                      <span className={styles.role}>{entry.role}, {entry.company}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
