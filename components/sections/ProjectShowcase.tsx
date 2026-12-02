"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { caseStudies } from "@/data/work";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import styles from "./ProjectShowcase.module.css";

export function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const firstTrigger = useRef<HTMLButtonElement>(null);
  const hasOpenedProject = useRef(false);

  useEffect(() => {
    const trigger = firstTrigger.current;
    const firstProject = caseStudies[0];
    if (!trigger || !firstProject || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (hasOpenedProject.current) return;
      hasOpenedProject.current = true;
      setActiveProject(firstProject.slug);
    }, { threshold: 0.5, rootMargin: "-80px 0px 0px" });

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="work" tone="surface">
      <div className="container-x">
        <SplitHeading
          eyebrow="What we do"
          lines={["Products Built for", "Real-World Business."]}
          description="Explore six demonstration platforms for travel, manufacturing, healthcare, commerce, logistics and care. Each shows how software connects the people, tools and decisions behind day-to-day operations."
        >
          <ButtonLink href="/work" variant="secondary">
            View all projects
            <ArrowIcon />
          </ButtonLink>
        </SplitHeading>

        <ul role="list" aria-label="Demonstration projects" className="mt-8 grid gap-2.5 md:mt-10">
          {caseStudies.map((project, index) => {
            const image = `/work/showcase-scenes/${project.slug}.webp`;
            const isOpen = activeProject === project.slug;
            const panelId = `home-project-${project.slug}`;

            return (
              <li key={project.slug} className={styles.project} data-open={isOpen}>
                <h3>
                  <button
                    type="button"
                    ref={index === 0 ? firstTrigger : undefined}
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      hasOpenedProject.current = true;
                      setActiveProject((current) => current === project.slug ? null : project.slug);
                    }}
                  >
                    <span className="min-w-0 text-base font-semibold tracking-[-0.02em] text-ink-900 sm:text-lg md:text-xl">
                      {project.title}
                    </span>
                    <span className={styles.indicator} aria-hidden="true">
                      <Plus className={styles.plus} />
                      <Minus className={styles.minus} />
                    </span>
                    <Image src={image} alt="" width={56} height={48} className={styles.thumbnail} />
                  </button>
                </h3>

                <div id={panelId} className={styles.panel} inert={!isOpen}>
                  <div className={styles.panelBody}>
                    <div className={styles.feature}>
                      <div className={styles.photo}>
                        <Image src={image} alt="" fill sizes="(min-width: 1600px) 1420px, 95vw" className="object-cover object-[center_42%]" />
                      </div>
                      <div className={styles.caption}>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">
                          {project.category} · Demonstration
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-ink-900 md:text-lg">{project.description}</p>
                        <ButtonLink href={`/work/${project.slug}`} variant="secondary" className="mt-5 self-start">
                          View case study
                          <ArrowIcon />
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
