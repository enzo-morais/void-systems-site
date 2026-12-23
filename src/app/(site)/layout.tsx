import { SiteShell } from "@/components/site/SiteShell";

// Layout das páginas do site (tema Liquid Glass).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
