import { describe, expect, it } from "vitest";
import { dagerTilJulaften, kanÅpneLuke, nedtelling } from "./julekalenderLogikk";

describe("julekalender", () => {
  it("teller ned til julaften i år", () => {
    expect(dagerTilJulaften(new Date(2026, 11, 1))).toBe(23);
    expect(nedtelling(new Date(2026, 11, 23))).toBe(
      "Bare 1 dag til julaften! 🎁",
    );
    expect(nedtelling(new Date(2026, 11, 24))).toBe(
      "Det er julaften! God jul 🎅🎄",
    );
  });

  it("teller ned til neste års julaften etter jul", () => {
    expect(dagerTilJulaften(new Date(2026, 11, 25))).toBe(364);
  });

  it("åpner bare luker fram til dagens dato i desember", () => {
    expect(kanÅpneLuke(1, new Date(2026, 11, 1))).toBe(true);
    expect(kanÅpneLuke(2, new Date(2026, 11, 1))).toBe(false);
    expect(kanÅpneLuke(24, new Date(2026, 11, 31))).toBe(true);
    expect(kanÅpneLuke(1, new Date(2026, 10, 30))).toBe(false);
  });
});
