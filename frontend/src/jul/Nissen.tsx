import React from "react";
import { nanoid } from "nanoid";
import { useAddSystemMessage } from "../state/useSystemMessages";
import { slippGaveregn } from "./Gaveregn";
import { tilfeldigFra } from "./tilfeldig";
import styles from "./Nissen.module.css";

const HILSENER = [
  "Ho ho ho! Du fant nissen 🎅",
  "Nissen har sjekket lista: alle testene dine er snille i år 🎁",
  "Psst! Grøten står på kjøkkenet. Husk smørklatten 🥣",
  "Nissen ønsker deg en grønn pipeline i jula 🟢🎄",
  "Ikke fortell noen at du så meg her 🤫",
] as const;

export const Nissen: React.FC = () => {
  const addMessage = useAddSystemMessage();

  const onClick = () => {
    slippGaveregn();
    addMessage({
      id: nanoid(),
      text: tilfeldigFra(HILSENER),
      timeToLiveMs: 5000,
    });
  };

  return (
    <button
      type="button"
      className={styles.Nissen}
      onClick={onClick}
      aria-hidden
      tabIndex={-1}
      data-testid="nissen"
    >
      🎅
    </button>
  );
};
