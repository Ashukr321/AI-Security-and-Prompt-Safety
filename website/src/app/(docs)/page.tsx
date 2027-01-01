import Link from "next/link";
import { ArrowRight, BookOpen, FolderKanban } from "lucide-react";
import { ArchifyDiagram } from "@/components/ArchifyDiagram";
import { getDocsData } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const { categories, totalTopics, totalCategories } = getDocsData();
  const startHref = categories[0]?.firstDocUrl ?? "/";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>
            {totalTopics} topics &middot; {totalCategories} categories
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
          {siteConfig.name}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          {siteConfig.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={startHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-slate-950"
          >
            Start reading
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mt-10 sm:mt-12" aria-label="Curriculum mind map">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
          Curriculum Map
        </h2>
        <p className="mt-1 text-sm text-[var(--fg-muted)]">
          Explore all {totalCategories} sections visually — click any node to open it.
        </p>
        <ArchifyDiagram
          name="sections-mind-map"
          title="AI Security & Prompt Safety — Curriculum Map"
          interactive
          minWidthClass="min-w-[820px]"
        />
      </section>

      <section className="mt-10 sm:mt-12" aria-label="Categories">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.firstDocUrl}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-all hover:border-[var(--accent-border)] hover:bg-[var(--bg-subtle)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)]">
                    <FolderKanban className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg-subtle)]">
                    {cat.docCount} {cat.docCount === 1 ? "topic" : "topics"}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                  {cat.title}
                </h2>

                <ul className="mt-2.5 space-y-1 text-xs text-[var(--fg-muted)]">
                  {cat.groups
                    .flatMap((g) => g.items)
                    .slice(0, 3)
                    .map((item) => (
                      <li key={item.slug} className="truncate">
                        &bull; {item.title}
                      </li>
                    ))}
                </ul>
              </div>

              <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                Explore section
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
