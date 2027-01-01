interface ArchifyDiagramProps {
  name: string;
  title: string;
  interactive?: boolean;
  textFallback?: string;
  minWidthClass?: string;
}

export function ArchifyDiagram({
  name,
  title,
  interactive = false,
  textFallback,
  minWidthClass = "min-w-[780px]",
}: ArchifyDiagramProps) {
  const lightSrc = `/diagrams/${name}-light.svg`;
  const darkSrc = `/diagrams/${name}-dark.svg`;

  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--fg-subtle)]">
        <span className="font-medium text-[var(--fg-muted)]">{title}</span>
        <span>
          {interactive ? "Click any node to jump · " : ""}Scroll sideways on small screens
        </span>
      </div>

      <div className="docs-scroll overflow-x-auto p-3 sm:p-4">
        {interactive ? (
          <>
            <object
              type="image/svg+xml"
              data={lightSrc}
              aria-label={title}
              className={`block h-auto w-full ${minWidthClass} dark:hidden`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lightSrc} alt={title} className="w-full" />
            </object>
            <object
              type="image/svg+xml"
              data={darkSrc}
              aria-label={title}
              className={`hidden h-auto w-full ${minWidthClass} dark:block`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={darkSrc} alt={title} className="w-full" />
            </object>
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightSrc}
              alt={title}
              className={`block h-auto w-full ${minWidthClass} rounded-lg dark:hidden`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={darkSrc}
              alt={title}
              className={`hidden h-auto w-full ${minWidthClass} rounded-lg dark:block`}
            />
          </>
        )}
      </div>

      {textFallback ? (
        <details className="border-t border-[var(--border)] bg-[var(--bg)]">
          <summary className="cursor-pointer select-none px-4 py-2 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]">
            Text version
          </summary>
          <pre className="docs-scroll overflow-x-auto border-t border-[var(--border)] bg-[#0b1120] p-4 font-mono text-xs leading-relaxed text-slate-200">
            <code>{textFallback}</code>
          </pre>
        </details>
      ) : null}
    </figure>
  );
}
