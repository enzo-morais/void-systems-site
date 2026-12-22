import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bots } from "@/config/bots";
import { buildMetadata } from "@/config/seo";
import { BotsNotice } from "@/components/site/BotsNotice";
import { BotDemo } from "@/components/home/BotDemo";
import "@/components/home/bot-card.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return bots.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const bot = bots.find((b) => b.id === id);
  if (!bot) return {};
  return buildMetadata({ title: `${bot.name} — VØID Systems`, description: bot.description }, `/bots/${bot.id}`, false);
}

export default async function BotDetailPage({ params }: Props) {
  const { id } = await params;
  const bot = bots.find((b) => b.id === id);
  if (!bot) notFound();

  return (
    <section className="page">
      {/* duas colunas encostadas nas margens: texto à esquerda, demonstração à direita */}
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div>
          <Link href="/bots" className="lk">
            ← Todos os bots
          </Link>
          <h1 className="mt-5 text-5xl sm:text-7xl">{bot.name}</h1>
            <p className="mt-5 text-base sm:text-lg text-silver max-w-xl">{bot.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {bot.tags.map((tag) => (
                <span key={tag} className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded text-silver" style={{ border: "1px solid #3f3f46", background: "rgba(10, 10, 10, 0.6)" }}>
                  {tag}
                </span>
              ))}
              {bot.badge && (
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded" style={{ background: "rgba(255, 255, 255, 0.08)", color: "#f4f4f5" }}>
                  {bot.badge}
                </span>
              )}
            </div>
        </div>
          <div className="bc">
            <div className="bc-inner">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">O bot em ação</p>
              <BotDemo bot={bot} autoplay />
            </div>
          </div>
      </div>
      <div className="wrap mt-16">
        <BotsNotice />
      </div>
    </section>
  );
}
