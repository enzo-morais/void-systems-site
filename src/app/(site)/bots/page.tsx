import { BotCard } from "@/components/home/BotCard";
import { ComboTable } from "@/components/home/ComboTable";
import { BotsNotice } from "@/components/site/BotsNotice";
import { PageHead } from "@/components/site/PageHead";
import { bots } from "@/config/bots";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("bots");

/** Página mantida só para quem já é cliente de bot: fora do menu, do sitemap e do Google, e sem contratação. */
export default function BotsPage() {
  return (
    <>
      <PageHead title="Bots de Discord" />
      <div className="wrap">
        <BotsNotice />
      </div>

      <section className="sec" aria-labelledby="titulo-combos">
        <div className="wrap">
          <div className="sec-top">
            <h2 id="titulo-combos">O que cada combo inclui</h2>
          </div>
          <ComboTable />
        </div>
      </section>

      <section className="sec" aria-labelledby="titulo-avulsos">
        <div className="wrap">
          <div className="sec-top">
            <h2 id="titulo-avulsos">Bots avulsos</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {bots.map((bot) => (
              <BotCard key={bot.id} bot={bot} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
