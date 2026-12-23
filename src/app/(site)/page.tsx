import { CaseNavalha } from "@/components/site/CaseNavalha";
import { Cta } from "@/components/site/Cta";
import { FaqHome } from "@/components/site/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Steps } from "@/components/site/Steps";
import { WhatsAppDemo } from "@/components/site/WhatsAppDemo";
import { organizacao, pageMetadata, website } from "@/config/seo";

export const metadata = pageMetadata("home");

export default function Home() {
  return (
    <>
      <JsonLd data={organizacao} />
      <JsonLd data={website} />
      <Hero />
      <Services />
      <WhatsAppDemo />
      <CaseNavalha />
      <Steps />
      <FaqHome />
      <Cta />
    </>
  );
}
