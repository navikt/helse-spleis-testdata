import React, { useState } from "react";
import {
  BodyLong,
  BodyShort,
  Box,
  Button,
  HGrid,
  InternalHeader,
  Modal,
  VStack,
} from "@navikt/ds-react";
import { useLocalStorageState } from "../state/persistance";
import { slippGaveregn } from "./Gaveregn";
import { ANTALL_LUKER, kanÅpneLuke, LUKER, nedtelling } from "./julekalenderLogikk";
import styles from "./Julekalender.module.css";

export const Julekalender: React.FC = () => {
  const [åpen, setÅpen] = useState(false);
  const [valgtLuke, setValgtLuke] = useState<number>();
  const [åpnedeLuker, setÅpnedeLuker] =
    useLocalStorageState<number[]>("jul.åpnedeLuker");
  const idag = new Date();

  const åpneLuke = (luke: number) => {
    setValgtLuke(luke);
    setÅpnedeLuker((forrige) =>
      forrige?.includes(luke) ? forrige : [...(forrige ?? []), luke],
    );
    if (luke === ANTALL_LUKER) slippGaveregn();
  };

  const valgt = valgtLuke !== undefined ? LUKER[valgtLuke - 1] : undefined;

  return (
    <>
      <InternalHeader.Button
        type="button"
        aria-label="Åpne julekalenderen"
        onClick={() => setÅpen(true)}
        className={styles.Gaveknapp}
      >
        <span aria-hidden>🎁</span>
      </InternalHeader.Button>
      <Modal
        open={åpen}
        onClose={() => setÅpen(false)}
        header={{ heading: "Julekalender 🎄", label: nedtelling(idag) }}
        width="medium"
        closeOnBackdropClick
      >
        <Modal.Body>
          <VStack gap="space-16">
            <HGrid columns={6} gap="space-8">
              {Array.from({ length: ANTALL_LUKER }, (_, i) => i + 1).map(
                (luke) => {
                  const erÅpnet = åpnedeLuker?.includes(luke) ?? false;
                  return (
                    <Button
                      key={luke}
                      type="button"
                      variant={erÅpnet ? "secondary" : "primary"}
                      disabled={!kanÅpneLuke(luke, idag)}
                      onClick={() => åpneLuke(luke)}
                      aria-label={`Luke ${luke}`}
                      aria-pressed={valgtLuke === luke}
                      className={styles.Luke}
                    >
                      <span aria-hidden>
                        {erÅpnet ? LUKER[luke - 1].emoji : luke}
                      </span>
                    </Button>
                  );
                },
              )}
            </HGrid>
            <Box
              aria-live="polite"
              padding="space-16"
              borderRadius="8"
              background="sunken"
              minHeight="5rem"
            >
              {valgt ? (
                <BodyLong>
                  <span aria-hidden className={styles.LukeEmoji}>
                    {valgt.emoji}
                  </span>{" "}
                  <strong>Luke {valgtLuke}:</strong> {valgt.tekst}
                </BodyLong>
              ) : (
                <BodyShort>
                  {idag.getMonth() === 11
                    ? "Velg en luke for å se hva som skjuler seg bak."
                    : "Kalenderen åpner 1. desember. Nissen er ikke klar ennå 🎅"}
                </BodyShort>
              )}
            </Box>
          </VStack>
        </Modal.Body>
      </Modal>
    </>
  );
};
