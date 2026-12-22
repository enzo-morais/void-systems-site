import { CaseNavalha } from "@/components/site/CaseNavalha";
import { Cta } from "@/components/site/Cta";
import { FaqHome } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Steps } from "@/components/site/Steps";
import { WhatsAppDemo } from "@/components/site/WhatsAppDemo";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("home");

export default function Home() {
  return (
    <>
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
