import React, { useState } from "react";
import { useJul } from "./JulContext";
import { tilfeldig, tilfeldigFra } from "./tilfeldig";
import styles from "./Snøfall.module.css";

const ANTALL_FNUGG = 60;
const FNUGG = ["❄", "❅", "❆", "•"] as const;

interface Fnugg {
  tegn: string;
  style: React.CSSProperties;
}

const lagFnugg = (): Fnugg[] =>
  Array.from({ length: ANTALL_FNUGG }, () => {
    const varighet = tilfeldig(9, 22);
    return {
      tegn: tilfeldigFra(FNUGG),
      style: {
        left: `${tilfeldig(0, 100)}vw`,
        fontSize: `${tilfeldig(0.6, 1.6)}rem`,
        opacity: tilfeldig(0.5, 1),
        animationDuration: `${varighet}s, ${tilfeldig(3, 6)}s`,
        animationDelay: `-${tilfeldig(0, varighet)}s, 0s`,
      },
    };
  });

export const Snøfall: React.FC = () => {
  const { snøfall } = useJul();
  const [fnugg] = useState(lagFnugg);

  if (!snøfall) return null;

  return (
    <div className={styles.Snøfall} aria-hidden data-testid="snøfall">
      {fnugg.map((it, i) => (
        <span key={i} className={styles.Fnugg} style={it.style}>
          {it.tegn}
        </span>
      ))}
    </div>
  );
};
