"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import styles from "./IndustriesSection.module.css";

export function IndustryPanels({ children, count }: { children: ReactNode; count: number }) {
  const active = useRef<HTMLLIElement | null>(null);
  const lastPointer = useRef<{ x: number; y: number } | null>(null);

  function setHoveredPanel(item: HTMLLIElement | null) {
    if (item === active.current) return;

    active.current?.removeAttribute("data-active");
    item?.setAttribute("data-active", "");
    active.current = item;
  }

  function handlePointerMove(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType === "touch") return;
    const { clientX: x, clientY: y } = event;
    if (lastPointer.current?.x === x && lastPointer.current.y === y) return;

    // Resizing a panel can move its edge under a stationary cursor.
    lastPointer.current = { x, y };
    if (!event.currentTarget.hasAttribute("data-tracked-pointer")) {
      event.currentTarget.setAttribute("data-tracked-pointer", "");
    }
    const item = event.target instanceof Element ? event.target.closest<HTMLLIElement>("li") : null;
    if (item?.parentElement === event.currentTarget) setHoveredPanel(item);
  }

  return (
    <ul
      aria-label="Industry sectors"
      role="list"
      className={styles.panels}
      style={{ "--industry-closed-count": count - 1 } as CSSProperties}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        lastPointer.current = null;
        setHoveredPanel(null);
      }}
    >
      {children}
    </ul>
  );
}
