import { Cta } from "@/components/site/Cta";
import { FaqList } from "@/components/site/Faq";
import { PageHead } from "@/components/site/PageHead";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("faq");

export default function FaqPage() {
  return (
    <>
      <PageHead title="Dúvidas" lead="O que costumam perguntar antes de contratar." />
      <div className="wrap">
        <FaqList />
      </div>
      <Cta title="Não achou a sua?" inicial={3} />
    </>
  );
}
