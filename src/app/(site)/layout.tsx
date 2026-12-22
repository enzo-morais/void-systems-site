import { SiteShell } from "@/components/site/SiteShell";

// Layout das páginas do site (tema Liquid Glass). O painel da equipe e o login têm o próprio visual.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
