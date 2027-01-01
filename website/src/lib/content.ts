import fs from "node:fs";
import path from "node:path";

/**
 * Unrelated images intentionally excluded from auto-placement on docs pages.
 * Ask before adding anything here.
 */
export const IGNORED_IMAGES: string[] = [];

const EXCLUDED_DIRS = new Set([
  "website",
  "node_modules",
  ".git",
  ".claude",
  ".next",
]);

const IMAGE_EXTENSIONS = new Set([
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
]);

const HTML_EXTENSIONS = new Set([".html"]);

const ASSET_EXTENSIONS = new Set([...IMAGE_EXTENSIONS, ...HTML_EXTENSIONS]);

const ACRONYMS: Record<string, string> = {
  ai: "AI",
  llm: "LLM",
  llms: "LLMs",
  owasp: "OWASP",
  rag: "RAG",
  mcp: "MCP",
  pii: "PII",
  xss: "XSS",
  csrf: "CSRF",
  sql: "SQL",
  nosql: "NoSQL",
  json: "JSON",
  html: "HTML",
  css: "CSS",
  url: "URL",
  urls: "URLs",
  uri: "URI",
  api: "API",
  apis: "APIs",
  http: "HTTP",
  https: "HTTPS",
  tls: "TLS",
  ssl: "SSL",
  dns: "DNS",
  jwt: "JWT",
  oauth: "OAuth",
  oauth2: "OAuth 2.0",
  oidc: "OIDC",
  rbac: "RBAC",
  abac: "ABAC",
  ci: "CI",
  cd: "CD",
  dos: "DoS",
  ddos: "DDoS",
  sdk: "SDK",
  cli: "CLI",
  ui: "UI",
  ux: "UX",
  pwa: "PWA",
  seo: "SEO",
  hitl: "HITL",
  id: "ID",
  ir: "IR",
  nist: "NIST",
  mitre: "MITRE",
  atlas: "ATLAS",
  saif: "SAIF",
  gdpr: "GDPR",
  ccpa: "CCPA",
  ssrf: "SSRF",
  rce: "RCE",
  cors: "CORS",
  csp: "CSP",
  nextjs: "Next.js",
  nodejs: "Node.js",
  vs: "vs.",
};

const MINOR_WORDS = new Set([
  "and",
  "or",
  "for",
  "of",
  "in",
  "on",
  "at",
  "as",
  "to",
  "a",
  "an",
  "the",
]);

export interface DocImage {
  /** Repo-relative POSIX path, e.g. "01-prompt-security/diagram.svg" */
  repoPath: string;
  /** Served URL under /content/... */
  src: string;
  /** Human-readable caption derived from filename */
  caption: string;
}

export interface DocVisualization {
  repoPath: string;
  src: string;
  title: string;
}

export interface DocRecord {
  slug: string;
  slugParts: string[];
  url: string;
  title: string;
  description: string;
  categorySlug: string;
  categoryTitle: string;
  group: string | null;
  /** Raw markdown body with H1 stripped (when H1 <= 60 chars) and links/images rewritten */
  content: string;
  /** Repo-relative POSIX path, or synthetic path for image-only folder pages */
  repoPath: string;
  isEmpty: boolean;
  /** Auto-placed images not already linked in the markdown body */
  images: DocImage[];
  /** HTML visualization files co-located with a README */
  visualizations: DocVisualization[];
  /** All image repoPaths referenced inside markdown body (for coverage tests) */
  inlineImages: string[];
  prev: { slug: string; url: string; title: string; categoryTitle: string } | null;
  next: { slug: string; url: string; title: string; categoryTitle: string } | null;
}

export interface NavDocItem {
  slug: string;
  url: string;
  title: string;
  description: string;
  group: string | null;
}

export interface NavGroup {
  name: string | null;
  items: NavDocItem[];
}

export interface NavCategory {
  slug: string;
  title: string;
  order: number;
  dirName: string;
  docCount: number;
  groups: NavGroup[];
  firstDocUrl: string;
}

export interface DocsData {
  categories: NavCategory[];
  docs: DocRecord[];
  docsBySlug: Map<string, DocRecord>;
  allImages: string[];
  allAssets: string[];
  totalTopics: number;
  totalCategories: number;
}

export function getContentRoot(): string {
  if (process.env.CONTENT_DIR) {
    return path.resolve(/*turbopackIgnore: true*/ process.env.CONTENT_DIR);
  }
  return path.resolve(/*turbopackIgnore: true*/ process.cwd(), "..");
}

function toPosix(p: string): string {
  return p.split(path.sep).join("/");
}

function stripNumberPrefix(name: string): string {
  return name.replace(/^\d+[-_]+/, "");
}

function slugifySegment(raw: string): string {
  const withoutExt = raw.replace(/\.(md|html)$/i, "");
  const stripped = stripNumberPrefix(withoutExt);
  return stripped
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "index";
}

function humanizeName(raw: string): string {
  const withoutExt = raw.replace(/\.(md|svg|png|jpe?g|webp|gif|html)$/i, "");
  const stripped = stripNumberPrefix(withoutExt);
  const parts = stripped.split(/[-_\s]+/).filter(Boolean);
  return parts
    .map((part, idx) => {
      const lower = part.toLowerCase();
      if (ACRONYMS[lower]) return ACRONYMS[lower];
      if (idx > 0 && MINOR_WORDS.has(lower)) return lower;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

function contentUrl(repoPath: string): string {
  return (
    "/content/" +
    repoPath
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/")
  );
}

function isReadme(fileName: string): boolean {
  return /^readme\.md$/i.test(fileName);
}

function isConcept(fileName: string): boolean {
  return /^concept\.md$/i.test(fileName);
}

function extractTitleAndBody(
  rawMarkdown: string,
  fileName: string,
  parentFolderName: string
): { title: string; body: string } {
  const normalized = rawMarkdown.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");

  let inFence = false;
  let firstH1Idx = -1;
  let firstH1Text = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const h1Match = line.match(/^#\s+(.+?)\s*#*$/);
    if (h1Match) {
      firstH1Idx = i;
      firstH1Text = h1Match[1]
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .trim();
      break;
    }
  }

  const folderTitle = humanizeName(parentFolderName);
  const fileTitle =
    isReadme(fileName) || isConcept(fileName)
      ? folderTitle
      : humanizeName(fileName);

  if (firstH1Idx !== -1 && firstH1Text.length > 0 && firstH1Text.length <= 60) {
    const finalTitle = /^concept$/i.test(firstH1Text) ? folderTitle : firstH1Text;
    const before = lines.slice(0, firstH1Idx);
    const after = lines.slice(firstH1Idx + 1);
    const body = [...before, ...after].join("\n").replace(/^\n+/, "");
    return { title: finalTitle, body };
  }

  return { title: fileTitle, body: normalized };
}

function extractDescription(body: string): string {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  let inFence = false;
  const paragraphLines: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^```/.test(line)) {
      inFence = !inFence;
      if (paragraphLines.length) break;
      continue;
    }
    if (inFence) continue;

    if (!line) {
      if (paragraphLines.length) break;
      continue;
    }

    // Skip headings, blockquotes, lists, tables, HR, HTML tags, pure images
    if (
      line.startsWith("#") ||
      line.startsWith(">") ||
      line.startsWith("|") ||
      line.startsWith("<") ||
      /^[-*+]\s+/.test(line) ||
      /^\d+\.\s+/.test(line) ||
      /^([-*_])\1{2,}$/.test(line) ||
      /^!\[/.test(line)
    ) {
      if (paragraphLines.length) break;
      continue;
    }

    // Skip italic-only template placeholders like _Summarize this concept..._
    const stripped = line
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/^_(.+)_$/, "$1")
      .replace(/\s+/g, " ")
      .trim();

    if (stripped) paragraphLines.push(stripped);
  }

  const joined = paragraphLines.join(" ").trim();
  if (!joined) return "";
  if (joined.length <= 160) return joined;
  return joined.slice(0, 157).replace(/\s+\S*$/, "") + "...";
}

function wordsOf(name: string): string[] {
  return stripNumberPrefix(name.replace(/\.[^.]+$/, ""))
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 0);
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function listAllAssetsRecursive(root: string): string[] {
  const results: string[] = [];

  function walk(dir: string) {
    if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) return;
    const entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, {
      withFileTypes: true,
    });
    for (const entry of entries) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      if (dir === root && entry.name === "diagrams") continue;
      const full = path.join(/*turbopackIgnore: true*/ dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (ASSET_EXTENSIONS.has(ext)) {
          const rel = toPosix(
            path.relative(/*turbopackIgnore: true*/ root, full)
          );
          results.push(rel);
        }
      }
    }
  }

  walk(root);
  return results.sort();
}

export function getAllowedAssets(): string[] {
  const root = getContentRoot();
  return listAllAssetsRecursive(root);
}

interface RawDocEntry {
  repoPath: string;
  absPath: string;
  dirRepoPath: string;
  fileName: string;
  parentFolderName: string;
  categoryDirName: string;
  categorySlug: string;
  categoryTitle: string;
  categoryOrder: number;
  group: string | null;
  slug: string;
  slugParts: string[];
  rawContent: string;
  isImageOnly?: boolean;
  explicitImages?: string[];
}

function collectMarkdownFiles(
  root: string,
  dir: string,
  categoryMeta: {
    dirName: string;
    slug: string;
    title: string;
    order: number;
  },
  subSegments: string[],
  out: RawDocEntry[],
  imageOnlyDirs: Set<string>,
  allImagesSet: Set<string>
) {
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) return;
  const entries = fs
    .readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })
    .filter((e) => !EXCLUDED_DIRS.has(e.name));

  const mdFiles = entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md"))
    .sort((a, b) => {
      const aReadme = isReadme(a.name);
      const bReadme = isReadme(b.name);
      if (aReadme && !bReadme) return -1;
      if (!aReadme && bReadme) return 1;
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });

  const subDirs = entries
    .filter((e) => e.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  // Check if this folder has images directly inside it and no .md files
  const relDir = toPosix(path.relative(/*turbopackIgnore: true*/ root, dir));
  const directImages = entries
    .filter(
      (e) =>
        e.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(e.name).toLowerCase()) &&
        !IGNORED_IMAGES.includes(
          toPosix(path.relative(/*turbopackIgnore: true*/ root, path.join(/*turbopackIgnore: true*/ dir, e.name)))
        )
    )
    .map((e) =>
      toPosix(
        path.relative(
          /*turbopackIgnore: true*/ root,
          path.join(/*turbopackIgnore: true*/ dir, e.name)
        )
      )
    )
    .filter((p) => allImagesSet.has(p));

  const group =
    subSegments.length > 0 ? humanizeName(subSegments[0]) : null;
  const parentFolderName =
    subSegments.length > 0
      ? subSegments[subSegments.length - 1]
      : categoryMeta.dirName;

  for (const file of mdFiles) {
    const absPath = path.join(/*turbopackIgnore: true*/ dir, file.name);
    const repoPath = toPosix(
      path.relative(/*turbopackIgnore: true*/ root, absPath)
    );
    const rawContent = fs.readFileSync(
      /*turbopackIgnore: true*/ absPath,
      "utf8"
    );
    const slugParts = [
      categoryMeta.slug,
      ...subSegments.map((s) => slugifySegment(s)),
    ];
    if (!isReadme(file.name)) {
      slugParts.push(slugifySegment(file.name));
    }
    const slug = slugParts.join("/");

    out.push({
      repoPath,
      absPath,
      dirRepoPath: relDir,
      fileName: file.name,
      parentFolderName,
      categoryDirName: categoryMeta.dirName,
      categorySlug: categoryMeta.slug,
      categoryTitle: categoryMeta.title,
      categoryOrder: categoryMeta.order,
      group,
      slug,
      slugParts,
      rawContent,
    });
  }

  // Image-only folder page (no .md files in this directory, at least one image)
  if (mdFiles.length === 0 && directImages.length > 0 && subSegments.length > 0) {
    imageOnlyDirs.add(relDir);
    const slugParts = [
      categoryMeta.slug,
      ...subSegments.map((s) => slugifySegment(s)),
    ];
    out.push({
      repoPath: `${relDir}/__images__.md`,
      absPath: path.join(/*turbopackIgnore: true*/ dir, "__images__.md"),
      dirRepoPath: relDir,
      fileName: "README.md",
      parentFolderName,
      categoryDirName: categoryMeta.dirName,
      categorySlug: categoryMeta.slug,
      categoryTitle: categoryMeta.title,
      categoryOrder: categoryMeta.order,
      group,
      slug: slugParts.join("/"),
      slugParts,
      rawContent: "",
      isImageOnly: true,
      explicitImages: directImages,
    });
  }

  for (const sub of subDirs) {
    collectMarkdownFiles(
      root,
      path.join(/*turbopackIgnore: true*/ dir, sub.name),
      categoryMeta,
      [...subSegments, sub.name],
      out,
      imageOnlyDirs,
      allImagesSet
    );
  }
}

let cachedDocsData: DocsData | null = null;

export function clearDocsCache(): void {
  cachedDocsData = null;
}

export function getDocsData(forceReload = false): DocsData {
  if (cachedDocsData && !forceReload && process.env.NODE_ENV === "production") {
    return cachedDocsData;
  }

  const root = getContentRoot();
  const allAssets = listAllAssetsRecursive(root);
  const allImages = allAssets.filter(
    (p) =>
      IMAGE_EXTENSIONS.has(path.extname(p).toLowerCase()) &&
      !IGNORED_IMAGES.includes(p)
  );
  const allImagesSet = new Set(allImages);
  const allHtml = allAssets.filter((p) =>
    HTML_EXTENSIONS.has(path.extname(p).toLowerCase())
  );

  // Discover category directories: numbered folders first (00-..., 01_...), then `examples`
  const rootEntries = fs.existsSync(/*turbopackIgnore: true*/ root)
    ? fs.readdirSync(/*turbopackIgnore: true*/ root, { withFileTypes: true })
    : [];

  const numberedDirs = rootEntries
    .filter(
      (e) =>
        e.isDirectory() &&
        !EXCLUDED_DIRS.has(e.name) &&
        /^\d+[-_]/.test(e.name)
    )
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  const extraDirs = rootEntries
    .filter(
      (e) =>
        e.isDirectory() &&
        !EXCLUDED_DIRS.has(e.name) &&
        !/^\d+[-_]/.test(e.name) &&
        e.name.toLowerCase() === "examples"
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const categoryDirs = [...numberedDirs, ...extraDirs];
  const rawDocs: RawDocEntry[] = [];
  const imageOnlyDirs = new Set<string>();

  categoryDirs.forEach((catDir, idx) => {
    const slug = slugifySegment(catDir.name);
    const title = humanizeName(catDir.name);
    const categoryMeta = {
      dirName: catDir.name,
      slug,
      title,
      order: idx,
    };

    // Root README.md becomes "Overview" page in the first category
    if (idx === 0) {
      const rootReadmePath = path.join(/*turbopackIgnore: true*/ root, "README.md");
      if (fs.existsSync(/*turbopackIgnore: true*/ rootReadmePath)) {
        rawDocs.push({
          repoPath: "README.md",
          absPath: rootReadmePath,
          dirRepoPath: "",
          fileName: "README.md",
          parentFolderName: "Overview",
          categoryDirName: catDir.name,
          categorySlug: slug,
          categoryTitle: title,
          categoryOrder: idx,
          group: null,
          slug: `${slug}/overview`,
          slugParts: [slug, "overview"],
          rawContent: fs.readFileSync(
            /*turbopackIgnore: true*/ rootReadmePath,
            "utf8"
          ),
        });
      }
    }

    collectMarkdownFiles(
      root,
      path.join(/*turbopackIgnore: true*/ root, catDir.name),
      categoryMeta,
      [],
      rawDocs,
      imageOnlyDirs,
      allImagesSet
    );
  });

  // Deduplicate slugs if any collision occurs
  const slugCounts = new Map<string, number>();
  for (const doc of rawDocs) {
    const count = slugCounts.get(doc.slug) ?? 0;
    if (count > 0) {
      const nextSlug = `${doc.slug}-${count + 1}`;
      doc.slug = nextSlug;
      doc.slugParts = nextSlug.split("/");
    }
    slugCounts.set(doc.slug, count + 1);
  }

  // Lookup maps for link rewriting
  const repoPathToUrl = new Map<string, string>();
  const dirToReadmeUrl = new Map<string, string>();
  for (const doc of rawDocs) {
    if (!doc.isImageOnly) {
      repoPathToUrl.set(doc.repoPath.toLowerCase(), `/${doc.slug}`);
      if (isReadme(doc.fileName) && doc.repoPath !== "README.md") {
        dirToReadmeUrl.set(doc.dirRepoPath.toLowerCase(), `/${doc.slug}`);
      }
    } else {
      dirToReadmeUrl.set(doc.dirRepoPath.toLowerCase(), `/${doc.slug}`);
    }
  }
  // Root README maps to Overview
  if (rawDocs.some((d) => d.repoPath === "README.md")) {
    const overview = rawDocs.find((d) => d.repoPath === "README.md")!;
    repoPathToUrl.set("readme.md", `/${overview.slug}`);
  }

  // Track which images are placed on which doc
  const linkedImagesGlobal = new Set<string>();
  const docInlineImages = new Map<string, Set<string>>();
  const docAutoImages = new Map<string, Set<string>>();

  // Pass 1: parse titles/bodies, rewrite links & inline images, record linked images
  const processed = rawDocs.map((raw) => {
    const isRootReadme = raw.repoPath === "README.md";
    const { title: extractedTitle, body: rawBody } = raw.isImageOnly
      ? { title: humanizeName(raw.parentFolderName), body: "" }
      : extractTitleAndBody(raw.rawContent, raw.fileName, raw.parentFolderName);
    const title = isRootReadme ? "Overview" : extractedTitle;

    const inlineSet = new Set<string>();

    const resolveRelative = (href: string): string => {
      const decoded = safeDecode(href);
      const baseDir = raw.dirRepoPath;
      const joined = baseDir
        ? path.posix.normalize(path.posix.join(baseDir, decoded))
        : path.posix.normalize(decoded);
      return joined.replace(/^\/+/, "");
    };

    // Rewrite repo diagrams/svg/ references to public /diagrams/
    let body = rawBody.replaceAll("diagrams/svg/", "/diagrams/");

    // Rewrite markdown images ![alt](src)
    body = body.replace(
      /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,
      (match, alt: string, rawSrc: string, imgTitle?: string) => {
        if (/^(https?:|data:|\/)/i.test(rawSrc)) return match;
        const resolved = resolveRelative(rawSrc.split("#")[0].split("?")[0]);
        if (allImagesSet.has(resolved)) {
          inlineSet.add(resolved);
          linkedImagesGlobal.add(resolved);
          const titlePart = imgTitle ? ` "${imgTitle}"` : "";
          return `![${alt}](${contentUrl(resolved)}${titlePart})`;
        }
        return match;
      }
    );

    // Rewrite raw HTML <img src="...">
    body = body.replace(
      /<img\b([^>]*?)\bsrc=["']([^"']+)["']([^>]*?)>/gi,
      (match, pre: string, rawSrc: string, post: string) => {
        if (/^(https?:|data:|\/)/i.test(rawSrc)) return match;
        const resolved = resolveRelative(rawSrc.split("#")[0].split("?")[0]);
        if (allImagesSet.has(resolved)) {
          inlineSet.add(resolved);
          linkedImagesGlobal.add(resolved);
          return `<img${pre}src="${contentUrl(resolved)}"${post}>`;
        }
        return match;
      }
    );

    // Rewrite markdown links [text](href) — skip images (negative lookbehind for !)
    body = body.replace(
      /(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,
      (match, text: string, rawHref: string, linkTitle?: string) => {
        if (/^(https?:|mailto:|tel:|#)/i.test(rawHref)) return match;
        const [hrefNoHash, hash] = rawHref.split("#");
        const cleanHref = hrefNoHash.split("?")[0];
        if (!cleanHref) return match;

        // Already a /content/ asset or root-relative link
        if (cleanHref.startsWith("/")) return match;

        const resolved = resolveRelative(cleanHref).replace(/\/+$/, "");
        const resolvedLower = resolved.toLowerCase();
        const suffix = hash ? `#${hash}` : "";
        const titlePart = linkTitle ? ` "${linkTitle}"` : "";

        // Exact .md target
        if (resolvedLower.endsWith(".md")) {
          const targetUrl = repoPathToUrl.get(resolvedLower);
          if (targetUrl) return `[${text}](${targetUrl}${suffix}${titlePart})`;
          // Missing note -> plain text (no 404)
          return text;
        }

        // Folder link pointing to a category/sub-folder README or first doc
        const folderReadmeUrl = dirToReadmeUrl.get(resolvedLower);
        if (folderReadmeUrl) {
          return `[${text}](${folderReadmeUrl}${suffix}${titlePart})`;
        }

        // Asset link (svg/png/html)
        if (allAssets.includes(resolved)) {
          return `[${text}](${contentUrl(resolved)}${suffix}${titlePart})`;
        }

        // Folder link without README -> link to first doc inside that folder
        const firstInside = rawDocs.find(
          (d) =>
            d.dirRepoPath.toLowerCase() === resolvedLower ||
            d.dirRepoPath.toLowerCase().startsWith(`${resolvedLower}/`)
        );
        if (firstInside) {
          return `[${text}](/${firstInside.slug}${suffix}${titlePart})`;
        }

        // Unresolvable internal relative link (e.g., LICENSE) -> plain text
        return text;
      }
    );

    const isEmpty = !raw.isImageOnly && body.trim().length === 0;
    const description = isEmpty
      ? "This topic is still being written."
      : raw.isImageOnly
        ? `Diagrams and visual assets for ${title}.`
        : extractDescription(body) || `${title} — ${raw.categoryTitle}`;

    docInlineImages.set(raw.slug, inlineSet);
    docAutoImages.set(raw.slug, new Set(raw.explicitImages ?? []));
    for (const img of raw.explicitImages ?? []) {
      linkedImagesGlobal.add(img);
    }

    return { raw, title, body, isEmpty, description };
  });

  // Pass 2: Filename word matching (image whose words all appear in doc's filename)
  for (const imgPath of allImages) {
    if (linkedImagesGlobal.has(imgPath)) continue;
    const imgWords = wordsOf(path.posix.basename(imgPath));
    if (imgWords.length === 0) continue;

    const imgDir = path.posix.dirname(imgPath);
    // Prefer docs in same folder first, then anywhere in the same category
    const candidates = rawDocs.filter((d) => !d.isImageOnly && !isReadme(d.fileName));
    const sameDirMatches = candidates.filter((d) => {
      if (d.dirRepoPath !== imgDir) return false;
      const docWordSet = new Set(wordsOf(d.fileName));
      return imgWords.every((w) => docWordSet.has(w));
    });

    if (sameDirMatches.length > 0) {
      for (const m of sameDirMatches) {
        docAutoImages.get(m.slug)!.add(imgPath);
      }
      linkedImagesGlobal.add(imgPath);
      continue;
    }

    // Fallback: any doc in the same category
    const imgTop = imgPath.split("/")[0];
    const sameCatMatches = candidates.filter((d) => {
      if (d.categoryDirName !== imgTop) return false;
      const docWordSet = new Set(wordsOf(d.fileName));
      return imgWords.every((w) => docWordSet.has(w));
    });

    if (sameCatMatches.length > 0) {
      for (const m of sameCatMatches) {
        docAutoImages.get(m.slug)!.add(imgPath);
      }
      linkedImagesGlobal.add(imgPath);
    }
  }

  // Pass 3: Unlinked images -> nearest doc in same folder, else nearest parent folder (README preferred)
  for (const imgPath of allImages) {
    if (linkedImagesGlobal.has(imgPath)) continue;
    let curDir = path.posix.dirname(imgPath);
    if (curDir === ".") curDir = "";

    let placed = false;
    while (true) {
      const inDir = rawDocs.filter((d) => d.dirRepoPath === curDir);
      if (inDir.length > 0) {
        const target = inDir.find((d) => isReadme(d.fileName)) ?? inDir[0];
        docAutoImages.get(target.slug)!.add(imgPath);
        linkedImagesGlobal.add(imgPath);
        placed = true;
        break;
      }
      if (!curDir) break;
      const parent = path.posix.dirname(curDir);
      curDir = parent === "." ? "" : parent;
    }

    // Last resort: attach to the very first doc (Overview)
    if (!placed && rawDocs.length > 0) {
      docAutoImages.get(rawDocs[0].slug)!.add(imgPath);
      linkedImagesGlobal.add(imgPath);
    }
  }

  // Pass 4: Build final DocRecord list with HTML visualizations & prev/next links
  const docs: DocRecord[] = processed.map((item, idx) => {
    const { raw, title, body, isEmpty, description } = item;
    const autoSet = docAutoImages.get(raw.slug) ?? new Set<string>();
    const inlineSet = docInlineImages.get(raw.slug) ?? new Set<string>();

    const images: DocImage[] = [...autoSet]
      .filter((p) => !inlineSet.has(p))
      .sort()
      .map((p) => ({
        repoPath: p,
        src: contentUrl(p),
        caption: humanizeName(path.posix.basename(p)),
      }));

    // HTML visualizations co-located with a README
    const visualizations: DocVisualization[] =
      isReadme(raw.fileName) && !raw.isImageOnly && raw.repoPath !== "README.md"
        ? allHtml
            .filter((h) => path.posix.dirname(h) === raw.dirRepoPath)
            .map((h) => ({
              repoPath: h,
              src: contentUrl(h),
              title: humanizeName(path.posix.basename(h)),
            }))
        : [];

    const prevItem = idx > 0 ? processed[idx - 1] : null;
    const nextItem = idx < processed.length - 1 ? processed[idx + 1] : null;

    return {
      slug: raw.slug,
      slugParts: raw.slugParts,
      url: `/${raw.slug}`,
      title,
      description,
      categorySlug: raw.categorySlug,
      categoryTitle: raw.categoryTitle,
      group: raw.group,
      content: isEmpty ? "This topic is still being written." : body,
      repoPath: raw.repoPath,
      isEmpty,
      images,
      visualizations,
      inlineImages: [...inlineSet].sort(),
      prev: prevItem
        ? {
            slug: prevItem.raw.slug,
            url: `/${prevItem.raw.slug}`,
            title: prevItem.title,
            categoryTitle: prevItem.raw.categoryTitle,
          }
        : null,
      next: nextItem
        ? {
            slug: nextItem.raw.slug,
            url: `/${nextItem.raw.slug}`,
            title: nextItem.title,
            categoryTitle: nextItem.raw.categoryTitle,
          }
        : null,
    };
  });

  // Build sidebar navigation tree grouped by category -> group
  const catMap = new Map<string, NavCategory>();
  const groupMaps = new Map<string, Map<string, NavGroup>>();

  for (const doc of docs) {
    if (!catMap.has(doc.categorySlug)) {
      const catRaw = rawDocs.find((d) => d.categorySlug === doc.categorySlug)!;
      catMap.set(doc.categorySlug, {
        slug: doc.categorySlug,
        title: doc.categoryTitle,
        order: catRaw.categoryOrder,
        dirName: catRaw.categoryDirName,
        docCount: 0,
        groups: [],
        firstDocUrl: doc.url,
      });
      groupMaps.set(doc.categorySlug, new Map());
    }

    const cat = catMap.get(doc.categorySlug)!;
    cat.docCount += 1;
    const gMap = groupMaps.get(doc.categorySlug)!;
    const gKey = doc.group ?? "__root__";
    if (!gMap.has(gKey)) {
      const grp: NavGroup = { name: doc.group, items: [] };
      gMap.set(gKey, grp);
      cat.groups.push(grp);
    }
    gMap.get(gKey)!.items.push({
      slug: doc.slug,
      url: doc.url,
      title: doc.title,
      description: doc.description,
      group: doc.group,
    });
  }

  const categories = [...catMap.values()].sort((a, b) => a.order - b.order);
  const docsBySlug = new Map(docs.map((d) => [d.slug, d]));

  const data: DocsData = {
    categories,
    docs,
    docsBySlug,
    allImages,
    allAssets,
    totalTopics: docs.length,
    totalCategories: categories.length,
  };

  if (process.env.NODE_ENV === "production") {
    cachedDocsData = data;
  }

  return data;
}

export function getDocBySlug(slugParts: string[]): DocRecord | undefined {
  const { docsBySlug } = getDocsData();
  return docsBySlug.get(slugParts.join("/"));
}

export function getAllDocSlugs(): string[][] {
  const { docs } = getDocsData();
  return docs.map((d) => d.slugParts);
}
