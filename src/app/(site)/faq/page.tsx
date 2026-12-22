import { Cta } from "@/components/site/Cta";
import { FaqList } from "@/components/site/Faq";
import { PageHead } from "@/components/site/PageHead";
import { MENSAGENS } from "@/config/contato";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("faq");

export default function FaqPage() {
  return (
    <>
      <PageHead title="Dúvidas" lead="O que costumam perguntar antes de contratar." />
      <div className="wrap">
        <FaqList />
      </div>
      <Cta title="Não achou a sua?" text="Manda a pergunta no WhatsApp que a gente responde por lá." button="Perguntar no WhatsApp" message={MENSAGENS.duvida} />
    </>
  );
}
