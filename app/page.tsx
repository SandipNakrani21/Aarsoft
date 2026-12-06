import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyAarsoft } from "@/components/sections/WhyAarsoft";
import { TechStack } from "@/components/sections/TechStack";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AiSection } from "@/components/sections/AiSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollScene } from "@/components/ui/ScrollScene";
import { ScrollSceneObserver } from "@/components/ui/ScrollSceneObserver";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: `${site.name} | Custom Software Development`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ScrollScene variant="left">
        <WhoWeAre />
      </ScrollScene>
      <ScrollScene variant="zoom-out">
        <WhyAarsoft />
      </ScrollScene>
      <ScrollScene variant="right">
        <TechStack />
      </ScrollScene>
      <ScrollScene variant="split">
        <ServicesGrid limit={8} />
      </ScrollScene>
      <ScrollScene variant="rise">
        <SolutionsSection limit={6} />
      </ScrollScene>
      <ScrollScene variant="pop">
        <IndustriesSection />
      </ScrollScene>
      <ScrollScene variant="split">
        <ProjectShowcase />
      </ScrollScene>
      <ScrollScene variant="left">
        <ProcessSection />
      </ScrollScene>
      <ScrollScene variant="right">
        <AiSection />
      </ScrollScene>
      <ScrollScene variant="rise">
        <Testimonials />
      </ScrollScene>
      <ScrollScene variant="zoom-out">
        <CtaSection />
      </ScrollScene>
      <ScrollSceneObserver />
    </>
  );
}
