import React from "react";
import { InternalHeader } from "@navikt/ds-react";
import { SnowIcon } from "@navikt/aksel-icons";
import { useJul } from "./JulContext";

export const SnøfallKnapp: React.FC = () => {
  const { snøfall, setSnøfall } = useJul();

  return (
    <InternalHeader.Button
      type="button"
      aria-label={snøfall ? "Skru av snøfall" : "Skru på snøfall"}
      onClick={() => setSnøfall(!snøfall)}
      style={{ opacity: snøfall ? 1 : 0.5 }}
    >
      <SnowIcon aria-hidden fontSize="1.5rem" />
    </InternalHeader.Button>
  );
};
