import Image from "next/image";
import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { solutions } from "@/data/solutions";
import { slugify } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { SolutionStack } from "./SolutionStack";
import styles from "./SolutionStack.module.css";

const number = (value: number) => String(value).padStart(2, "0");

export function SolutionsSection({ limit, directory = false }: { limit?: number; directory?: boolean }) {
  const list = limit ? solutions.slice(0, limit) : solutions;

  return (
    <Section id="solutions" tone="surface">
      <div className="container-x">
        <SplitHeading
          eyebrow="Solutions"
          lines={directory ? ["Choose the Platform", "That Fits Your Goal."] : ["Platforms Built Around", "a Business Outcome."]}
          description="Each of these starts with a problem that costs you time or revenue, not with a technology we wanted to use."
        >
          {!directory && <ButtonLink href="/solutions" variant="secondary">
            View all solutions
            <ArrowIcon />
          </ButtonLink>}
        </SplitHeading>

        <SolutionStack>
          {list.map((solution, index) => {
            const slug = slugify(solution.title);
            const Icon = solution.icon;
            const anchorId = `solution-${slug}`;
            return (
              <li key={slug} role="listitem" className={styles.row}>
                <span id={anchorId} className={styles.anchor} role="group" aria-labelledby={`${anchorId}-title`} />
                <div className={styles.layer} style={{ "--layer": index } as CSSProperties}>
                  <article className={styles.card}>
                    <div className={styles.content}>
                      <div className={styles.cardMeta} aria-hidden="true">
                        <span className={styles.count}>{number(index + 1)}<span> / {number(list.length)}</span></span>
                        <span className={styles.icon}><Icon size={22} strokeWidth={1.5} /></span>
                      </div>
                      <h3 id={`${anchorId}-title`} className={styles.title}>{solution.title}</h3>
                      <p className={styles.description}>{solution.value}</p>
                      <ul className={styles.outcomes}>
                        {solution.outcomes.map((outcome) => (
                          <li key={outcome}>
                            <Check size={14} aria-hidden="true" />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.visual}>
                      <Image
                        src={`/solutions/photography/${slug}.webp`}
                        alt=""
                        fill
                        unoptimized
                        loading={directory ? "eager" : "lazy"}
                        fetchPriority="low"
                      />
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
        </SolutionStack>
      </div>
    </Section>
  );
}
