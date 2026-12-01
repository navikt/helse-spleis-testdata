import React, { PropsWithChildren } from "react";
import { Link, useMatch } from "react-router-dom";
import { FileTextIcon, PersonGroupIcon, WalletIcon } from "@navikt/aksel-icons";
import { Box, HStack, InternalHeader, Spacer } from "@navikt/ds-react";

import { ThemeButton } from "../ThemeButton";
import { Julekalender } from "../../jul/Julekalender";
import { SnøfallKnapp } from "../../jul/SnøfallKnapp";

import logo from "../../assets/logo.png";
import nisselue from "../../assets/jul/nisselue.svg";
import styles from "./Header.module.css";

interface HeaderLinkProps {
  to: string;
  icon: React.ReactNode;
}

const HeaderLink: React.FC<PropsWithChildren<HeaderLinkProps>> = ({
  to,
  icon,
  children,
}) => {
  const isActive = useMatch({ path: to, end: true }) !== null;

  return (
    <InternalHeader.Button
      as={Link}
      to={to}
      isActive={isActive}
      aria-current={isActive ? "page" : undefined}
    >
      {icon}
      {children}
    </InternalHeader.Button>
  );
};

export const Header = React.memo(() => (
  <InternalHeader>
    <InternalHeader.Title as="h1">
      <HStack as="span" gap="space-8" align="center" wrap={false}>
        <span className={styles.Logo}>
          <Box asChild width="1.5rem" height="1.5rem">
            <img src={logo} alt="" />
          </Box>
          <img src={nisselue} alt="" className={styles.Nisselue} />
        </span>
        Spleis testdata
        <span aria-hidden className={styles.Juletre}>
          🎄
        </span>
      </HStack>
    </InternalHeader.Title>
    <HeaderLink to="/" icon={<FileTextIcon aria-hidden fontSize="1.5rem" />}>
      Opprett dokumenter
    </HeaderLink>
    <HeaderLink
      to="/inntekt/hent"
      icon={<WalletIcon aria-hidden fontSize="1.5rem" />}
    >
      Hent inntekt
    </HeaderLink>
    <HeaderLink
      to="/testgruppe"
      icon={<PersonGroupIcon aria-hidden fontSize="1.5rem" />}
    >
      Hent testgruppe
    </HeaderLink>
    <Spacer />
    <Julekalender />
    <SnøfallKnapp />
    <ThemeButton />
  </InternalHeader>
));

Header.displayName = "Header";
