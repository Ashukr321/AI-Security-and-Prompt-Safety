import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getDocsData } from "@/lib/content";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const PUBLIC_DIAGRAMS = path.join(REPO_ROOT, "website", "public", "diagrams");
const SOURCE_SVGS = path.join(REPO_ROOT, "diagrams", "svg");

describe("Archify diagrams", () => {
  const REQUIRED_DIAGRAMS = ["secure-request-flow", "sections-mind-map"];

  it("includes both light and dark SVGs for every diagram used in the docs", () => {
    for (const name of REQUIRED_DIAGRAMS) {
      for (const theme of ["light", "dark"]) {
        const file = `${name}-${theme}.svg`;
        expect(fs.existsSync(path.join(SOURCE_SVGS, file))).toBe(true);
        expect(fs.existsSync(path.join(PUBLIC_DIAGRAMS, file))).toBe(true);
      }
    }
    expect(
      fs.existsSync(path.join(REPO_ROOT, "diagrams", "ARCHIFY-LICENSE"))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(REPO_ROOT, "diagrams", "ARCHIFY-NOTICE"))
    ).toBe(true);
  });

  it("links every section in the mind map SVGs", () => {
    const { categories } = getDocsData(true);
    for (const theme of ["light", "dark"]) {
      const svg = fs.readFileSync(
        path.join(PUBLIC_DIAGRAMS, `sections-mind-map-${theme}.svg`),
        "utf8"
      );
      for (const cat of categories) {
        expect(svg).toContain(`href="${cat.firstDocUrl}"`);
      }
    }
  });
});
