import React, { useEffect, useState } from "react";
import { tilfeldig, tilfeldigFra } from "./tilfeldig";
import styles from "./Gaveregn.module.css";

const GAVEREGN_EVENT = "jul:gaveregn";
const ANTALL_GAVER = 36;
const VARIGHET_MS = 4000;
const GAVER = ["🎁", "🍬", "⭐", "🎄", "🍪", "🦌", "🔔", "🧦", "🍭"] as const;

export const slippGaveregn = () => {
  window.dispatchEvent(new Event(GAVEREGN_EVENT));
};

interface Gave {
  tegn: string;
  style: React.CSSProperties;
}

const lagGaver = (): Gave[] =>
  Array.from({ length: ANTALL_GAVER }, () => ({
    tegn: tilfeldigFra(GAVER),
    style: {
      left: `${tilfeldig(0, 97)}vw`,
      fontSize: `${tilfeldig(1.2, 2.4)}rem`,
      animationDuration: `${tilfeldig(1.8, 3)}s`,
      animationDelay: `${tilfeldig(0, 0.9)}s`,
    },
  }));

export const Gaveregn: React.FC = () => {
  const [gaver, setGaver] = useState<Gave[] | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      clearTimeout(timeout);
      setGaver(lagGaver());
      timeout = setTimeout(() => setGaver(null), VARIGHET_MS);
    };
    window.addEventListener(GAVEREGN_EVENT, start);
    return () => {
      window.removeEventListener(GAVEREGN_EVENT, start);
      clearTimeout(timeout);
    };
  }, []);

  if (gaver === null) return null;

  return (
    <div className={styles.Gaveregn} aria-hidden>
      {gaver.map((it, i) => (
        <span key={i} className={styles.Gave} style={it.style}>
          {it.tegn}
        </span>
      ))}
    </div>
  );
};
