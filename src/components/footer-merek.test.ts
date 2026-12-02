import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Owner rule: the site footer carries the program brand "Nempo × Kala Muda",
// not the old "Nempo Garut" wording.
const MEREK = "Nempo × Kala Muda";
const LAMA = "Nempo Garut";

const footer = readFileSync(
  resolve(process.cwd(), "src/components/layout.tsx"),
  "utf8",
);
const footerBlok = footer.slice(footer.indexOf("{!minimalChrome && <footer"));

describe("site footer brand name", () => {
  it("footer brand block reads Nempo × Kala Muda", () => {
    expect(footerBlok).toContain(MEREK);
    expect(footerBlok).not.toContain(LAMA);
  });

  it("footer copyright line reads Nempo × Kala Muda", () => {
    expect(footerBlok).toContain("Hak Cipta Dilindungi");
    expect(footerBlok).toContain(`&copy; 2025 ${MEREK}`);
  });
});
