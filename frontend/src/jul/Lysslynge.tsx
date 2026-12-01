import React from "react";
import styles from "./Lysslynge.module.css";

const ANTALL_LYS = 48;
const FARGER = [styles.Rød, styles.Grønn, styles.Gull, styles.Blå];

export const Lysslynge: React.FC = () => (
  <div className={styles.Lysslynge} aria-hidden>
    {Array.from({ length: ANTALL_LYS }, (_, i) => (
      <span
        key={i}
        className={`${styles.Pære} ${FARGER[i % FARGER.length]}`}
        style={{ animationDelay: `${(i % 7) * 0.3}s` }}
      />
    ))}
  </div>
);
