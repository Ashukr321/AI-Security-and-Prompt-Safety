import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIAGRAMS_DIR = import.meta.dirname;
const OUT_SVG_DIR = path.join(DIAGRAMS_DIR, "svg");
const PUBLIC_DIAGRAMS_DIR = path.join(ROOT, "website", "public", "diagrams");

// Locate cloned Archify CLI (override with ARCHIFY_DIR if needed)
const DEFAULT_ARCHIFY_DIR =
  process.env.ARCHIFY_DIR ||
  path.join(
    process.env.USERPROFILE || process.env.HOME || "",
    ".gemini",
    "antigravity",
    "brain",
    "357c5796-1954-4278-b510-4f10dfd0dca6",
    "scratch",
    "archify"
  );

const ARCHIFY_BIN = path.join(DEFAULT_ARCHIFY_DIR, "archify", "bin", "archify.mjs");

if (!fs.existsSync(ARCHIFY_BIN)) {
  console.error(
    `Archify CLI not found at ${ARCHIFY_BIN}. Clone https://github.com/tt-a1i/archify and set ARCHIFY_DIR.`
  );
  process.exit(1);
}

fs.mkdirSync(OUT_SVG_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_DIAGRAMS_DIR, { recursive: true });

// Copy Archify LICENSE & NOTICE next to the generated diagrams
for (const metaFile of ["LICENSE", "NOTICE"]) {
  const src = path.join(DEFAULT_ARCHIFY_DIR, metaFile);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIAGRAMS_DIR, `ARCHIFY-${metaFile}`));
  }
}

// Map mind map node IDs -> docs URLs
const MIND_MAP_LINKS = {
  hub: "/",
  sec_00: "/foundations/overview",
  sec_01: "/prompt-security/system-user-and-developer-messages",
  sec_02: "/guardrails/what-are-ai-guardrails",
  sec_03: "/owasp-llm-security",
  sec_04: "/input-output-security/input-validation",
  sec_05: "/rag-security/rag-architecture-and-trust-boundaries",
  sec_06: "/ai-agent-security/ai-agent-threat-model",
  sec_07: "/identity-api-and-access-control/authentication-vs-authorization",
  sec_08: "/data-privacy-and-compliance/data-classification",
  sec_09: "/model-and-supply-chain-security/model-provenance-and-integrity",
  sec_10: "/red-teaming-and-testing/ai-security-testing-methodology",
  sec_11: "/monitoring-and-incident-response/security-logging",
  sec_12: "/secure-architecture/secure-ai-application-reference-architecture",
  sec_13: "/practical-labs/build-an-input-guardrail",
  sec_14: "/checklists-and-templates/agent-security-checklist",
  sec_15: "/glossary-and-resources/further-reading",
  sec_examples: "/examples/architecture-diagrams",
};

function cleanSvg(svg) {
  let out = svg.replace(/@import\s+url\([^)]+\);?/gi, "");
  out = out.replace(/@font-face\s*\{[^}]*\}/gi, "");
  return out;
}

function addMindMapLinks(svg) {
  let out = svg;
  for (const [nodeId, href] of Object.entries(MIND_MAP_LINKS)) {
    const marker = `data-node-id="${nodeId}"`;
    const attrIdx = out.indexOf(marker);
    if (attrIdx === -1) continue;
    // Find opening <g ...> tag containing this marker
    const openStart = out.lastIndexOf("<g", attrIdx);
    if (openStart === -1) continue;
    // Find matching closing </g> using tag depth
    const tagRe = /<\/?g\b[^>]*>/g;
    tagRe.lastIndex = openStart;
    let depth = 0;
    let endIdx = -1;
    let m;
    while ((m = tagRe.exec(out)) !== null) {
      if (m[0].startsWith("</g")) {
        depth -= 1;
        if (depth === 0) {
          endIdx = m.index + m[0].length;
          break;
        }
      } else if (!m[0].endsWith("/>")) {
        depth += 1;
      }
    }
    if (endIdx === -1) continue;
    const nodeXml = out.slice(openStart, endIdx);
    out =
      out.slice(0, openStart) +
      `<a href="${href}" target="_top" style="cursor:pointer">${nodeXml}</a>` +
      out.slice(endIdx);
  }
  return out;
}

const SPECS = [
  {
    type: "lifecycle",
    input: path.join(DIAGRAMS_DIR, "secure-request-flow.lifecycle.json"),
    stem: "secure-request-flow",
    injectLinks: false,
  },
  {
    type: "architecture",
    input: path.join(DIAGRAMS_DIR, "sections-mind-map.architecture.json"),
    stem: "sections-mind-map",
    injectLinks: true,
  },
];

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "archify-out-"));
try {
  for (const spec of SPECS) {
    const outStem = path.join(tmpDir, spec.stem);
    console.log(`Exporting ${spec.stem} (${spec.type})...`);
    execFileSync(
      process.execPath,
      [ARCHIFY_BIN, "export-svg", spec.type, spec.input, outStem, "--theme", "both"],
      { stdio: "inherit" }
    );

    for (const theme of ["light", "dark"]) {
      const candidates = [
        `${outStem}.${theme}.svg`,
        `${outStem}-${theme}.svg`,
      ];
      const found = candidates.find((p) => fs.existsSync(p));
      if (!found) {
        throw new Error(`Expected SVG for ${spec.stem} (${theme}) not found in ${tmpDir}`);
      }
      const targetName = `${spec.stem}-${theme}.svg`;
      let svg = fs.readFileSync(found, "utf8");
      svg = cleanSvg(svg);
      if (spec.injectLinks) {
        svg = addMindMapLinks(svg);
      }
      const finalPath = path.join(OUT_SVG_DIR, targetName);
      fs.writeFileSync(finalPath, svg, "utf8");
      fs.copyFileSync(finalPath, path.join(PUBLIC_DIAGRAMS_DIR, targetName));
    }
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log("All diagrams built and copied to website/public/diagrams/.");
