import type { ReactNode } from "react";
import styles from "./ScrollScene.module.css";

type RevealVariant = "left" | "right" | "split" | "rise" | "pop" | "zoom-out";

export function ScrollScene({ children, variant }: { children: ReactNode; variant: RevealVariant }) {
  return (
    <div className={styles.scene} data-motion={variant}>
      {children}
    </div>
  );
}
