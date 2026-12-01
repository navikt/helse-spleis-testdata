import React, { useEffect, useState } from "react";
import styles from "./Kanefart.module.css";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
const VARIGHET_MS = 7000;

export const Kanefart: React.FC = () => {
  const [flyr, setFlyr] = useState(false);

  useEffect(() => {
    let posisjon = 0;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      posisjon = event.key === KONAMI[posisjon] ? posisjon + 1 : 0;
      if (posisjon === 0 && event.key === KONAMI[0]) posisjon = 1;
      if (posisjon === KONAMI.length) {
        posisjon = 0;
        clearTimeout(timeout);
        setFlyr(true);
        timeout = setTimeout(() => setFlyr(false), VARIGHET_MS);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(timeout);
    };
  }, []);

  if (!flyr) return null;

  return (
    <div className={styles.Kanefart} role="status">
      <span className={styles.Kane} aria-hidden>
        🦌🦌🦌🛷🎅
      </span>
      <span className={styles.Hoho}>Ho ho ho! God jul fra Spleis! 🎄</span>
    </div>
  );
};
