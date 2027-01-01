"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  PanelLeft,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { NavCategory } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { SearchDialog } from "./SearchDialog";
import { ThemeToggle } from "./ThemeToggle";
import { ZoomControls } from "./ZoomControls";

interface DocsShellProps {
  categories: NavCategory[];
  children: React.ReactNode;
}

function subscribePlatform() {
  return () => {};
}

function getModifierSnapshot(): string {
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
    ? "⌘"
    : "Ctrl";
}

function getModifierServerSnapshot(): string {
  return "Ctrl";
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return false;
}

function SidebarNav({
  categories,
  pathname,
  toggled,
  onToggleCategory,
  onNavigate,
}: {
  categories: NavCategory[];
  pathname: string;
  toggled: Record<string, boolean>;
  onToggleCategory: (slug: string, currentOpen: boolean) => void;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Documentation navigation" className="space-y-1 p-3 pb-10">
      {categories.map((cat) => {
        const isActiveCat = cat.groups.some((g) =>
          g.items.some((item) => item.url === pathname)
        );
        const open = toggled[cat.slug] ?? isActiveCat;

        return (
          <div key={cat.slug} className="rounded-lg">
            <button
              type="button"
              onClick={() => onToggleCategory(cat.slug, open)}
              aria-expanded={open}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors ${
                isActiveCat
                  ? "text-[var(--fg)]"
                  : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              }`}
            >
              <span className="truncate">{cat.title}</span>
              <ChevronRight
                className={`h-3.5 w-3.5 shrink-0 text-[var(--fg-subtle)] transition-transform duration-300 ${
                  open ? "rotate-90 text-[var(--accent)]" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
              inert={!open ? true : undefined}
            >
              <div className="overflow-hidden">
                <div className="ml-2.5 space-y-2 border-l border-[var(--border)] py-1 pl-2.5">
                  {cat.groups.map((grp, gIdx) => (
                    <div key={grp.name ?? `root-${gIdx}`} className="space-y-0.5">
                      {grp.name ? (
                        <div className="px-2 pt-1.5 pb-1 text-[10px] font-semibold tracking-wider text-[var(--fg-subtle)] uppercase">
                          {grp.name}
                        </div>
                      ) : null}
                      {grp.items.map((item) => {
                        const isActive = pathname === item.url;
                        return (
                          <Link
                            key={item.slug}
                            href={item.url}
                            onClick={onNavigate}
                            aria-current={isActive ? "page" : undefined}
                            className={`block rounded-md px-2 py-1.5 text-[13px] leading-snug transition-colors ${
                              isActive
                                ? "bg-[var(--accent-soft)] font-medium text-[var(--accent)]"
                                : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                            }`}
                          >
                            {item.title}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

export function DocsShell({ categories, children }: DocsShellProps) {
  const pathname = usePathname();
  const modKey = useSyncExternalStore(
    subscribePlatform,
    getModifierSnapshot,
    getModifierServerSnapshot
  );

  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const toggleCategory = (slug: string, currentOpen: boolean) => {
    setToggled((prev) => ({ ...prev, [slug]: !currentOpen }));
  };

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setDesktopOpen((prev) => !prev);
    }
  };

  // Global keyboard shortcuts matching on e.code
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;

      // Ctrl/⌘+K (also with Shift held) -> open search
      if (mod && e.code === "KeyK") {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      // Ctrl/⌘+B -> toggle sidebar
      if (mod && e.code === "KeyB") {
        e.preventDefault();
        if (window.innerWidth < 1024) {
          setMobileOpen((prev) => !prev);
        } else {
          setDesktopOpen((prev) => !prev);
        }
        return;
      }

      // Escape closes mobile drawer
      if (e.code === "Escape" && mobileOpen) {
        setMobileOpen(false);
        return;
      }

      // Ignore single-key shortcuts while typing
      if (isEditableElement(e.target) || mod || e.altKey) return;

      // Slash shortcuts: Shift+/ toggles sidebar, plain / opens search
      if (e.code === "Slash") {
        e.preventDefault();
        if (e.shiftKey) {
          if (window.innerWidth < 1024) {
            setMobileOpen((prev) => !prev);
          } else {
            setDesktopOpen((prev) => !prev);
          }
        } else {
          setSearchOpen(true);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)]/85 px-3 backdrop-blur-md sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            title={`Toggle sidebar (${modKey}+B or ?)`}
            data-testid="sidebar-toggle"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--fg)]"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 rounded-lg px-1.5 py-1 text-sm font-semibold tracking-tight text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="truncate">{siteConfig.name}</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search documentation"
            data-testid="search-trigger"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 text-sm text-[var(--fg-muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--fg)] sm:w-56 sm:justify-between"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Search...</span>
            </span>
            <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--fg-subtle)] sm:inline-block">
              {modKey} K
            </kbd>
          </button>
          <ZoomControls />
          <ThemeToggle />
        </div>
      </header>

      <div className="flex">
        {/* Desktop Collapsible Sidebar */}
        <aside
          aria-label="Sidebar"
          data-testid="desktop-sidebar"
          className={`sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-hidden border-r border-[var(--border)] bg-[var(--bg-elevated)] transition-[width,border-color] duration-300 ease-out lg:block ${
            desktopOpen ? "w-64" : "invisible w-0 border-r-transparent"
          }`}
          inert={!desktopOpen ? true : undefined}
        >
          <div className="docs-scroll h-full w-64 overflow-y-auto">
            <SidebarNav
              categories={categories}
              pathname={pathname}
              toggled={toggled}
              onToggleCategory={toggleCategory}
            />
          </div>
        </aside>

        {/* Mobile Off-Canvas Drawer */}
        <div
          className={`fixed inset-0 z-50 lg:hidden ${
            mobileOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
          inert={!mobileOpen ? true : undefined}
        >
          <div
            onClick={() => setMobileOpen(false)}
            className={`absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity duration-300 ${
              mobileOpen ? "opacity-100" : "opacity-0"
            }`}
          />
          <aside
            aria-label="Mobile navigation"
            data-testid="mobile-sidebar"
            className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl transition-transform duration-300 ease-out ${
              mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border)] px-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
                {siteConfig.shortName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="docs-scroll flex-1 overflow-y-auto">
              <SidebarNav
                categories={categories}
                pathname={pathname}
                toggled={toggled}
                onToggleCategory={toggleCategory}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </aside>
        </div>

        {/* Main Content */}
        <main
          className="min-w-0 flex-1 overflow-x-clip"
          style={{ zoom: "var(--zoom, 100%)" }}
        >
          {children}
        </main>
      </div>

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        categories={categories}
      />
    </div>
  );
}
