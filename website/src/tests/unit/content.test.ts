import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  clearDocsCache,
  getAllowedAssets,
  getDocBySlug,
  getDocsData,
} from "@/lib/content";

describe("content loader (real notes repo)", () => {
  const data = getDocsData(true);

  it("produces unique, URL-safe slugs and non-empty titles for every doc", () => {
    expect(data.docs.length).toBeGreaterThan(0);
    const seen = new Set<string>();
    for (const doc of data.docs) {
      expect(seen.has(doc.slug)).toBe(false);
      seen.add(doc.slug);
      expect(doc.slug).toMatch(/^[a-z0-9/-]+$/);
      expect(doc.title.trim().length).toBeGreaterThan(0);
    }
  });

  it("maps a folder README to its folder URL and returns undefined for missing files", () => {
    const owasp = getDocBySlug(["owasp-llm-security"]);
    expect(owasp).toBeDefined();
    expect(owasp?.url).toBe("/owasp-llm-security");
    expect(getDocBySlug(["does-not-exist", "nope"])).toBeUndefined();
  });

  it("never titles any doc 'Concept'", () => {
    for (const doc of data.docs) {
      expect(doc.title.toLowerCase()).not.toBe("concept");
    }
  });

  it("ensures every repo image appears on at least one doc page", () => {
    const placed = new Set<string>();
    for (const doc of data.docs) {
      for (const img of doc.inlineImages) placed.add(img);
      for (const img of doc.images) placed.add(img.repoPath);
    }
    for (const repoImg of data.allImages) {
      expect(placed.has(repoImg)).toBe(true);
    }
  });

  it("excludes website/, .git, and .claude from servable assets", () => {
    const assets = getAllowedAssets();
    for (const asset of assets) {
      expect(asset.startsWith("website/")).toBe(false);
      expect(asset.startsWith(".git/")).toBe(false);
      expect(asset.startsWith(".claude/")).toBe(false);
    }
  });
});

describe("content loader (synthetic image-only folder & concept title)", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "docs-test-"));
  const origContentDir = process.env.CONTENT_DIR;

  afterAll(() => {
    if (origContentDir === undefined) delete process.env.CONTENT_DIR;
    else process.env.CONTENT_DIR = origContentDir;
    clearDocsCache();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("creates a dedicated page for an image-only folder and resolves concept.md title", () => {
    fs.writeFileSync(path.join(tmpDir, "README.md"), "# Root\n\nOverview text.");
    const cat = path.join(tmpDir, "01_Basics");
    const imgFolder = path.join(cat, "diagrams");
    const conceptFolder = path.join(cat, "trust-boundaries");
    fs.mkdirSync(imgFolder, { recursive: true });
    fs.mkdirSync(conceptFolder, { recursive: true });
    fs.writeFileSync(
      path.join(imgFolder, "arch.svg"),
      '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
    );
    fs.writeFileSync(
      path.join(conceptFolder, "concept.md"),
      "# Concept\n\nSome content."
    );
    fs.writeFileSync(path.join(cat, "empty.md"), "");

    // Create excluded dirs that must never be served
    fs.mkdirSync(path.join(tmpDir, "website"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "website", "secret.svg"),
      "<svg></svg>"
    );

    process.env.CONTENT_DIR = tmpDir;
    clearDocsCache();
    const synth = getDocsData(true);

    const imgOnlyPage = synth.docs.find((d) => d.slug === "basics/diagrams");
    expect(imgOnlyPage).toBeDefined();
    expect(imgOnlyPage?.images.map((i) => i.repoPath)).toContain(
      "01_Basics/diagrams/arch.svg"
    );

    const conceptPage = synth.docs.find(
      (d) => d.slug === "basics/trust-boundaries/concept"
    );
    expect(conceptPage?.title).toBe("Trust Boundaries");

    const emptyPage = synth.docs.find((d) => d.slug === "basics/empty");
    expect(emptyPage?.content).toBe("This topic is still being written.");

    expect(synth.allAssets).not.toContain("website/secret.svg");
  });
});
