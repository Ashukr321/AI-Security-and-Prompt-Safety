import { DocsShell } from "@/components/DocsShell";
import { getDocsData } from "@/lib/content";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { categories } = getDocsData();
  return <DocsShell categories={categories}>{children}</DocsShell>;
}
