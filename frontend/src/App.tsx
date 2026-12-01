import React from "react";
import { Route, Routes } from "react-router-dom";
import { Theme } from "@navikt/ds-react";

import { useTheme } from "./state/useTheme";
import { HentInntekt } from "./screens/HentInntekt";
import { HentTestgruppe } from "./screens/HentTestgruppe";
import { OpprettDokumenter } from "./screens/opprettDokumenter/OpprettDokumenter";

import { Header } from "./components/nav/Header";
import { SystemMessages } from "./components/SystemMessages";

import styles from "./App.module.css";
import { AppStatus } from "./components/AppStatus";
import { Snøfall } from "./jul/Snøfall";
import { Lysslynge } from "./jul/Lysslynge";
import { Gaveregn } from "./jul/Gaveregn";
import { Kanefart } from "./jul/Kanefart";
import { Nissen } from "./jul/Nissen";
import vinterlandskap from "./assets/jul/vinterlandskap.svg";

export const App = () => {
  const theme = useTheme();

  return (
    <Theme theme={theme} hasBackground className={styles.App}>
      <Header />
      <Lysslynge />
      <main className={styles.Main}>
        <Routes>
          <Route
            path="/"
            element={
              <div className={styles.OpprettDokumenterContainer}>
                <OpprettDokumenter />
                <AppStatus />
              </div>
            }
          />
          <Route path="/inntekt/hent" element={<HentInntekt />} />
          <Route path="/testgruppe" element={<HentTestgruppe />} />
        </Routes>
      </main>
      <img
        src={vinterlandskap}
        alt=""
        aria-hidden
        className={styles.Vinterlandskap}
      />
      <SystemMessages />
      <Snøfall />
      <Gaveregn />
      <Kanefart />
      <Nissen />
    </Theme>
  );
};
