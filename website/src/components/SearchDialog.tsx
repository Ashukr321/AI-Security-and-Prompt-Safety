"use client";

import { Command } from "cmdk";
import { FileText, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { NavCategory } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: NavCategory[];
}

/**
 * Custom filter: every whitespace-separated typed word must appear
 * somewhere in the candidate value (title, group, category, description).
 */
function wordMatchFilter(value: string, search: string): number {
  const words = search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 1;
  const hay = value.toLowerCase();
  return words.every((w) => hay.includes(w)) ? 1 : 0;
}

export function SearchDialog({
  open,
  onOpenChange,
  categories,
}: SearchDialogProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSelect = (url: string) => {
    setQuery("");
    onOpenChange(false);
    router.push(url);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery("");
        onOpenChange(next);
      }}
      label={`Search ${siteConfig.name}`}
      filter={wordMatchFilter}
      shouldFilter
    >
      <div className="flex items-center gap-2 px-3">
        <Search className="h-4 w-4 shrink-0 text-[var(--fg-subtle)]" />
        <Command.Input
          value={query}
          onValueChange={setQuery}
          placeholder="Search topics, checklists, labs..."
        />
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Close search"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--fg-subtle)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <Command.List className="docs-scroll">
        <Command.Empty>No topics matched &ldquo;{query}&rdquo;.</Command.Empty>
        {categories.map((cat) => (
          <Command.Group key={cat.slug} heading={cat.title}>
            {cat.groups.flatMap((grp) =>
              grp.items.map((item) => {
                const searchValue = [
                  item.title,
                  grp.name ?? "",
                  cat.title,
                  item.description,
                ].join(" ");
                return (
                  <Command.Item
                    key={item.slug}
                    value={searchValue}
                    onSelect={() => handleSelect(item.url)}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span className="truncate font-medium">{item.title}</span>
                    </span>
                    {grp.name ? (
                      <span className="shrink-0 text-xs text-[var(--fg-subtle)]">
                        {grp.name}
                      </span>
                    ) : null}
                  </Command.Item>
                );
              })
            )}
          </Command.Group>
        ))}
      </Command.List>

      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[11px] text-[var(--fg-subtle)]">
        <span className="flex items-center gap-2">
          <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono">
            ↑↓
          </kbd>
          Navigate
          <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono">
            ↵
          </kbd>
          Open
        </span>
        <span>
          <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono">
            Esc
          </kbd>{" "}
          Close
        </span>
      </div>
    </Command.Dialog>
  );
}
