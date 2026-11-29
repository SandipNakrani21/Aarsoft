import { testimonials } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { TestimonialDeck } from "./TestimonialDeck";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" tone="surface" className="overflow-x-clip">
      <div className="container-x">
        <SplitHeading
          eyebrow="Testimonials"
          lines={["What Working With", "Us Sounds Like."]}
          description="Illustrative feedback for demonstration purposes. These sample quotes are not verified client endorsements."
        >
          <ButtonLink href="/work" variant="secondary">
            View our work
            <ArrowIcon />
          </ButtonLink>
        </SplitHeading>

        <TestimonialDeck entries={testimonials} />
      </div>
    </Section>
  );
}
