import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tracelenker, søknadIdFra, traceUrlFra } from "./Tracelenker";

describe("traceUrlFra", () => {
  it("henter traceUrl fra svaret", () => {
    expect(
      traceUrlFra('{"traceUrl":"https://console.cloud.google.com/x"}'),
    ).toBe("https://console.cloud.google.com/x");
  });

  it("gir ingenting når svaret mangler traceUrl eller ikke er JSON", () => {
    expect(traceUrlFra('{"traceUrl":null}')).toBeUndefined();
    expect(traceUrlFra("")).toBeUndefined();
    expect(traceUrlFra("ikke json")).toBeUndefined();
    expect(traceUrlFra(undefined)).toBeUndefined();
  });
});

describe("søknadIdFra", () => {
  it("henter søknadId fra svaret", () => {
    expect(
      søknadIdFra(
        '{"traceUrl":null,"søknadId":"f75c33dd-3c89-4305-8de8-472a7e598f82"}',
      ),
    ).toBe("f75c33dd-3c89-4305-8de8-472a7e598f82");
  });

  it("gir ingenting når svaret mangler søknadId eller ikke er JSON", () => {
    expect(søknadIdFra('{"søknadId":null}')).toBeUndefined();
    expect(søknadIdFra("")).toBeUndefined();
    expect(søknadIdFra("ikke json")).toBeUndefined();
  });
});

describe("Tracelenker", () => {
  it("viser ingenting uten lenker", () => {
    render(<Tracelenker lenker={[]} />);
    expect(screen.queryByTestId("tracelenker")).toBeNull();
  });

  it("viser lenkene i ny fane", () => {
    render(
      <Tracelenker
        lenker={[
          { tekst: "Dokumenter", url: "https://console.cloud.google.com/x" },
        ]}
      />,
    );
    const lenke = screen.getByRole("link", { name: /Dokumenter/ });
    expect(lenke).toHaveAttribute("href", "https://console.cloud.google.com/x");
    expect(lenke).toHaveAttribute("target", "_blank");
  });
});
