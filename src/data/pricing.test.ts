import { describe, expect, it } from "vitest";
import { checkoutLink } from "./pricing";

describe("Checkout links", () => {
  it("has 12 distinct links, one per plan, billing and country", () => {
    const links = ["Essentials", "Growth", "Scale"].flatMap((p) =>
      (["en-us", "en-ca"] as const).flatMap((l) => (["monthly", "annual"] as const).map((b) => checkoutLink(p, l, b))),
    );
    expect(links.every(Boolean)).toBe(true);
    expect(new Set(links).size).toBe(12);
  });
  it("sends each plan to its own checkout link", () => {
    expect(checkoutLink("Essentials", "en-us", "monthly")).toMatch(/6afce9e121a48a3872d2704a$/);
    expect(checkoutLink("Essentials", "en-ca", "monthly")).toBe(
      "https://links.lavendersuitepro.com/payment-link/6ae8d59c5b49394de8f58dbc",
    );
    expect(checkoutLink("Scale", "en-ca", "annual")).toMatch(/6afcea41906a8b62055d765f$/);
  });
});
