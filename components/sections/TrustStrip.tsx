import Image from "next/image";
import { trustLabels } from "@/data/company";

function TechnologyList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      role="list"
      aria-hidden={duplicate || undefined}
      className={`flex grow shrink-0 items-center justify-around gap-6 pr-6 md:gap-9 md:pr-9 ${
        duplicate ? "motion-reduce:hidden" : "motion-reduce:px-4"
      }`}
    >
      {trustLabels.map((item) => {
        const Glyph = item.icon;
        return (
          <li key={item.name} className="flex items-center gap-2.5 whitespace-nowrap font-display text-base font-medium tracking-[-0.02em] text-ink-900 md:gap-3 md:text-xl">
            {item.logo ? (
              <Image src={item.logo} alt="" width={32} height={32} className="size-6 shrink-0 object-contain md:size-8" />
            ) : Glyph ? (
              <Glyph className="size-6 shrink-0 text-ink-700 md:size-8" strokeWidth={1.6} aria-hidden="true" />
            ) : null}
            <span>{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** A looping strip of the technologies we work with. */
export function TrustStrip() {
  return (
    <section aria-label="Technologies" className="w-full bg-gradient-primary py-4 shadow-md md:py-5">
      <div className="trust-strip-window overflow-hidden motion-reduce:overflow-x-auto">
        {/* Equal halves keep the loop seamless, including on screens wider than one list. */}
        <div className="animate-marquee flex w-max min-w-[200%] motion-reduce:min-w-full">
          <TechnologyList />
          <TechnologyList duplicate />
        </div>
      </div>
    </section>
  );
}
