import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAllowedAssets, getContentRoot } from "@/lib/content";

export const dynamicParams = false;

const MIME_TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
};

export function generateStaticParams(): { path: string[] }[] {
  const assets = getAllowedAssets();
  return assets.map((rel) => ({
    path: rel.split("/"),
  }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length === 0) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const decoded = segments.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  });

  // Block path traversal and excluded directories
  if (
    decoded.some(
      (s) =>
        !s ||
        s === ".." ||
        s === "." ||
        s.includes("\\") ||
        s.includes("/")
    )
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const relPosix = decoded.join("/");
  const allowed = new Set(getAllowedAssets());
  if (!allowed.has(relPosix)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const root = getContentRoot();
  const fullPath = path.resolve(/*turbopackIgnore: true*/ root, ...decoded);
  if (!fullPath.startsWith(root + path.sep)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (!fs.existsSync(/*turbopackIgnore: true*/ fullPath)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const ext = path.extname(fullPath).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const buffer = fs.readFileSync(/*turbopackIgnore: true*/ fullPath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
