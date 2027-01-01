import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import { DocMarkdown } from "@/components/DocMarkdown";
import { getAllDocSlugs, getDocBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  return getAllDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};

  const fullTitle = `${doc.title} — ${doc.categoryTitle}`;
  return {
    title: fullTitle,
    description: doc.description,
    alternates: {
      canonical: doc.url,
    },
    openGraph: {
      type: "article",
      title: fullTitle,
      description: doc.description,
      url: doc.url,
      siteName: siteConfig.name,
    },
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  return (
    <article className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[var(--fg-subtle)]"
      >
        <Link href="/" className="transition-colors hover:text-[var(--fg)]">
          {siteConfig.shortName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span>{doc.categoryTitle}</span>
        {doc.group ? (
          <>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span>{doc.group}</span>
          </>
        ) : null}
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="font-medium text-[var(--fg-muted)]">{doc.title}</span>
      </nav>

      {/* Title */}
      <header className="mb-6 border-b border-[var(--border)] pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
          {doc.title}
        </h1>
      </header>

      {/* Body */}
      <DocMarkdown content={doc.content} />

      {/* Auto-placed images */}
      {doc.images.length > 0 ? (
        <section className="mt-10 space-y-6" aria-label="Diagrams and images">
          <h2 className="border-b border-[var(--border)] pb-2 text-lg font-semibold text-[var(--fg)]">
            Diagrams &amp; Visuals
          </h2>
          {doc.images.map((img) => (
            <figure
              key={img.repoPath}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="mx-auto max-h-[560px] w-auto rounded-lg"
              />
              <figcaption className="mt-2.5 text-center text-xs text-[var(--fg-subtle)]">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      {/* HTML Visualizations */}
      {doc.visualizations.length > 0 ? (
        <section className="mt-10 space-y-6" aria-label="Interactive visualizations">
          <h2 className="border-b border-[var(--border)] pb-2 text-lg font-semibold text-[var(--fg)]">
            Interactive Visualizations
          </h2>
          {doc.visualizations.map((viz) => (
            <div
              key={viz.repoPath}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
                <span className="text-sm font-medium text-[var(--fg)]">
                  {viz.title}
                </span>
                <a
                  href={viz.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                >
                  Open full screen
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                src={viz.src}
                title={viz.title}
                sandbox="allow-scripts"
                className="h-[460px] w-full bg-white"
              />
            </div>
          ))}
        </section>
      ) : null}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Pagination"
        className="mt-12 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2"
      >
        {doc.prev ? (
          <Link
            href={doc.prev.url}
            className="group flex flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-subtle)]"
          >
            <span className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous &middot; {doc.prev.categoryTitle}
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
              {doc.prev.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {doc.next ? (
          <Link
            href={doc.next.url}
            className="group flex flex-col items-end rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-right transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-subtle)]"
          >
            <span className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
              {doc.next.categoryTitle} &middot; Next
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
              {doc.next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
