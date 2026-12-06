import type { HTMLMotionProps } from "framer-motion";
import type { ElementType, ReactNode } from "react";

/** `scale` grows in from 96%, for visuals and panels rather than copy. */
type Direction = "up" | "down" | "left" | "right" | "scale" | "none";

type RevealProps = {
  children: ReactNode;
  /** Entry direction. Defaults to a subtle upward fade. */
  direction?: Direction;
  delay?: number;
  duration?: number;
  /** Travel distance in pixels. */
  distance?: number;
  /** Render as a different element, e.g. "li" or "section". */
  as?: ElementType;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children" | "variants" | "initial" | "animate">;

/** Renders already-visible content without creating a Motion instance. */
export function Reveal({
  children,
  direction: _direction,
  delay: _delay,
  duration: _duration,
  distance: _distance,
  as: Tag = "div",
  className,
  ...rest
}: RevealProps) {
  return <Tag className={className} {...rest}>{children}</Tag>;
}
