import Image from "next/image";
import Link from "next/link";
import { brandLogo } from "@/lib/brand-logo";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site-config";

/*
 * The logo variants share intrinsic dimensions so the browser reserves space
 * before either image loads.
 */
const ART = {
  /*
   * The brand lockup as supplied: pastel gradient mark and wordmark with
   * "TECHNOLOGIES" in white, for dark grounds such as the footer.
   */
  full: brandLogo.lightText,
  /*
   * The header lockup on light grounds: the same artwork with "TECHNOLOGIES"
   * in Deep Black. Its twin (HEADER_ON_DARK, the supplied white version) is
   * cross-faded in whenever the bar sits over a dark section.
   */
  header: brandLogo.darkText,
} as const;

const HEADER_ON_DARK = ART.full.src;

/** Brand lockup, linked home. */
export function Logo({
  variant = "full",
  className,
  imageClassName,
  href = "/",
  priority = false,
  onDark = false,
}: {
  /** Header lockup only: swap "TECHNOLOGIES" to white over a dark ground. */
  onDark?: boolean;
  variant?: keyof typeof ART;
  className?: string;
  /** Sets the drawn height; width follows the artwork's own proportions. */
  imageClassName?: string;
  href?: string;
  priority?: boolean;
}) {
  const art = ART[variant];

  const imageClass = cn(
    /* object-contain keeps the artwork's shape if a narrow column clamps the width. */
    "w-auto max-w-full object-contain transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
    imageClassName ?? "h-8",
  );

  /*
   * The header's two versions are stacked and cross-faded rather than
   * swapped by `src`, so the change of ground never shows a blank frame
   * while the other file loads.
   */
  if (variant === "header") {
    return (
      <Link
        href={href}
        prefetch={false}
        className={cn("group relative inline-flex items-center rounded-[var(--radius-sm)]", className)}
        aria-label={`${site.name} — home`}
      >
        <Image
          src={art.src}
          width={art.width}
          height={art.height}
          priority={priority && !onDark}
          sizes="(min-width: 1920px) 204px, 164px"
          alt=""
          className={cn(imageClass, onDark && "opacity-0")}
        />
        <Image
          src={HEADER_ON_DARK}
          width={art.width}
          height={art.height}
          priority={priority && onDark}
          sizes="(min-width: 1920px) 204px, 164px"
          alt=""
          className={cn(imageClass, "absolute left-0 top-1/2 -translate-y-1/2", !onDark && "opacity-0")}
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      className={cn("group inline-flex items-center rounded-[var(--radius-sm)]", className)}
      aria-label={`${site.name} — home`}
    >
      <Image
        src={art.src}
        width={art.width}
        height={art.height}
        priority={priority}
        sizes="(min-width: 768px) 240px, 180px"
        /* The link is already labelled, so the art is decorative here. */
        alt=""
        className={cn(
          /* object-contain keeps the artwork's shape if a narrow column clamps the width. */
          "w-auto max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
          imageClassName ?? "h-8",
        )}
      />
    </Link>
  );
}
