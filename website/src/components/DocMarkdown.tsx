"use client";

import Link from "next/link";
import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { ArchifyDiagram } from "./ArchifyDiagram";

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

interface DocMarkdownProps {
  content: string;
}

export function DocMarkdown({ content }: DocMarkdownProps) {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-9 prose-h2:border-b prose-h2:border-[var(--border)] prose-h2:pb-2 prose-h3:mt-6">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          a({ href, children, ...props }) {
            if (!href) return <span {...props}>{children}</span>;
            const isExternal = /^(https?:|mailto:|tel:)/i.test(href);
            if (isExternal) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...props}
                >
                  {children}
                </a>
              );
            }
            if (href.startsWith("/content/") || href.startsWith("#")) {
              return (
                <a href={href} {...props}>
                  {children}
                </a>
              );
            }
            return (
              <Link href={href} {...props}>
                {children}
              </Link>
            );
          },
          table({ children, ...props }) {
            return (
              <div className="docs-scroll my-6 overflow-x-auto rounded-lg border border-[var(--border)]">
                <table className="!my-0 min-w-full" {...props}>
                  {children}
                </table>
              </div>
            );
          },
          img({ src, alt, ...props }) {
            if (!src || typeof src !== "string") return null;
            const resolvedSrc = src.startsWith("diagrams/svg/")
              ? src.replace(/^diagrams\/svg\//, "/diagrams/")
              : src;
            return (
              <figure className="my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolvedSrc}
                  alt={alt || ""}
                  loading="lazy"
                  className="mx-auto max-h-[520px] w-auto rounded-lg"
                  {...props}
                />
                {alt ? (
                  <figcaption className="mt-2 px-2 pb-1 text-center text-xs text-[var(--fg-subtle)]">
                    {alt}
                  </figcaption>
                ) : null}
              </figure>
            );
          },
          pre({ children, ...props }) {
            const rawText = extractText(children).trim();
            if (
              rawText.includes("Browser / Client") &&
              rawText.includes("Permission-aware RAG retrieval") &&
              rawText.includes("Tool execution")
            ) {
              return (
                <ArchifyDiagram
                  name="secure-request-flow"
                  title="Example Secure Request Flow"
                  textFallback={rawText}
                />
              );
            }
            return (
              <pre className="docs-scroll" {...props}>
                {children}
              </pre>
            );
          },
          input({ type, checked, ...props }) {
            if (type === "checkbox") {
              return (
                <input
                  type="checkbox"
                  checked={Boolean(checked)}
                  readOnly
                  className="mr-1.5 h-3.5 w-3.5 rounded accent-[var(--accent)]"
                  {...props}
                />
              );
            }
            return <input type={type} {...props} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
