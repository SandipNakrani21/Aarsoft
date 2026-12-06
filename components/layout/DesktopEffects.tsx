"use client";

import dynamic from "next/dynamic";
import { useMotionTier } from "@/hooks/useMotionTier";

const PointerEffects = dynamic(() => import("@/components/ui/PointerEffects").then((module) => module.PointerEffects), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress").then((module) => module.ScrollProgress), { ssr: false });

export function DesktopEffects() {
  if (useMotionTier() !== "full") return null;
  return <><ScrollProgress /><PointerEffects /></>;
}
