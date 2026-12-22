import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CASE_URL } from "@/config/contato";
import desktop from "@/assets/case-navalha-desktop.jpg";
import mobile from "@/assets/case-navalha-celular.jpg";

/** Projeto demonstrativo: usado na home e na página de clientes. */
export function CaseNavalha() {
  return (
    <section id="exemplo" className="sec" aria-labelledby="titulo-exemplo">
      <div className="wrap g12 case">
        <div className="case-shots">
          <Image src={desktop} alt="Site da Navalha Studio no computador: título “Corte certo, sem fila.” ao lado do formulário de agendamento, com serviços, dias e horários." sizes="(max-width: 1000px) 92vw, 62vw" className="case-desktop" />
          <Image src={mobile} alt="O mesmo site aberto no celular." sizes="(max-width: 1000px) 26vw, 15vw" className="case-mobile" />
        </div>
        <div className="case-text">
          <h2 id="titulo-exemplo">Navalha Studio</h2>
          <p>Site de barbearia com agendamento online e atendimento com IA no WhatsApp, funcionando junto. Abre e marca um horário pra testar.</p>
          <a href={CASE_URL} target="_blank" rel="noopener noreferrer" className="btn p big">
            Abrir o site <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="case-note">Projeto demonstrativo: a barbearia, os nomes e os preços são de exemplo.</p>
        </div>
      </div>
    </section>
  );
}
