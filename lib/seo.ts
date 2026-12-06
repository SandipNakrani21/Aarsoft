import type { Metadata } from "next";
import { site } from "@/data/site";
import { brandLogo } from "@/lib/brand-logo";

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

function shareImage(title: string) {
  return `${site.url}/api/og?title=${encodeURIComponent(title)}`;
}

type SeoInput = {
  title: string;
  description: string;
  /** Path beginning with a slash, e.g. "/services". */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
  /** Skip the site-name suffix for titles that already include it. */
  absoluteTitle?: boolean;
};

/**
 * Builds a complete metadata object: canonical URL, Open Graph and Twitter
 * cards. Every page composes its metadata through this helper so the shape
 * stays consistent.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  keywords,
  absoluteTitle = false,
}: SeoInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const ogImage = shareImage(title);
  const ogTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

export function organizationSchema() {
  const profiles = site.social.filter(({ icon }) => icon !== "whatsapp").map(({ href }) => href);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    foundingDate: String(site.founded),
    logo: `${site.url}${brandLogo.mark}`,
    email: site.contact.email,
    telephone: site.contact.phoneHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2001–2002, IT Park",
      addressLocality: "Surat",
      addressCountry: "IN",
    },
    ...(profiles.length > 0 && { sameAs: profiles }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    publisher: { "@id": organizationId },
    inLanguage: "en",
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": organizationId },
    areaServed: "Worldwide",
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: [shareImage(post.title)],
    inLanguage: "en",
    author: { "@type": "Organization", name: post.author, url: `${site.url}/about` },
    publisher: { "@id": organizationId },
    mainEntityOfPage: `${site.url}/insights/${post.slug}`,
  };
}
