import Image from "next/image";
import { industries } from "@/data/company";
import { slugify } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { IndustryPanels } from "./IndustryPanels";
import styles from "./IndustriesSection.module.css";

export function IndustriesSection({ directory = false }: { directory?: boolean }) {
  const sectors = directory ? industries : industries.filter((industry) => !industry.directoryOnly);

  return (
    <Section id="industries" tone="dark" className="overflow-hidden">
      <div aria-hidden="true" className="brand-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full opacity-[0.12] soft-glow"
        style={{ background: "var(--gradient-primary)" }}
      />

      <div className={`container-x relative ${styles.layout}`}>
        <SectionHeading
          dark
          narrow
          eyebrow="Industries"
          lines={[directory ? "Explore Your Industry." : "Context Matters as Much as Code."]}
          description="Every sector has its own vocabulary, constraints and regulatory weight. We learn yours before we design anything."
        >
          {!directory && (
            <ButtonLink href="/industries" variant="onDarkGhost" className="mt-6 self-start">
              View all industries
              <ArrowIcon />
            </ButtonLink>
          )}
        </SectionHeading>

        <IndustryPanels count={sectors.length}>
          {sectors.map((industry, index) => {
            const slug = slugify(industry.name);
            const id = `industry-${slug}`;
            const Icon = industry.icon;

            return (
              <li key={slug} className={styles.item}>
                <article
                  id={id}
                  tabIndex={0}
                  aria-labelledby={`${id}-title`}
                  aria-describedby={`${id}-description`}
                  className={`scroll-mt-32 ${styles.panel}`}
                >
                  <div className={styles.photo}>
                    <Image
                      src={`/industries/${slug}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 65vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <span aria-hidden="true" className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className={styles.compactTitle}>{industry.name}</span>
                  <div className={styles.details}>
                    <h3 id={`${id}-title`} className={styles.title}>
                      <Icon aria-hidden="true" className={styles.icon} strokeWidth={1.6} />
                      {industry.name}
                    </h3>
                    <p id={`${id}-description`} className={styles.description}>{industry.description}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </IndustryPanels>
      </div>
    </Section>
  );
}
