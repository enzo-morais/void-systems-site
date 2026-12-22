"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { PageHead } from "@/components/site/PageHead";
import { DISCORD_INVITE_URL } from "@/config/store";

const beneficios = [
  { titulo: "Comissão por venda", desc: "Você ganha uma porcentagem de cada projeto que fechar." },
  { titulo: "Acesso ao painel", desc: "Um lugar só pra acompanhar as suas vendas e os seus clientes." },
  { titulo: "Horário flexível", desc: "Trabalhe no seu tempo, sem horário fixo." },
];

const etapas = [
  "Você preenche o formulário.",
  "A gente analisa a sua candidatura.",
  "Os aprovados são anunciados no nosso Discord.",
  "Quem entra recebe acesso ao painel da equipe.",
];

const campos = [
  { name: "name", label: "Seu nome", placeholder: "Nome completo", autoComplete: "name" },
  { name: "age", label: "Idade", placeholder: "Ex.: 18", inputMode: "numeric" },
  { name: "discord", label: "Usuário do Discord", placeholder: "Ex.: usuario" },
  { name: "discordId", label: "ID do Discord", placeholder: "Ex.: 123456789012345678", inputMode: "numeric" },
  { name: "why", label: "Por que você quer fazer parte da equipe?", placeholder: "Conte um pouco da sua motivação", rows: 3 },
  { name: "experience", label: "Tem experiência com vendas ou atendimento?", placeholder: "Conte o que você já fez", rows: 3 },
  { name: "hours", label: "Quantas horas por dia pode dedicar?", placeholder: "Ex.: 2 a 4 horas", wide: true },
  { name: "extra", label: "Quer dizer mais alguma coisa? (opcional)", rows: 2, optional: true },
] as const satisfies readonly {
  name: string;
  label: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric";
  rows?: number;
  wide?: boolean;
  optional?: boolean;
}[];

export default function EquipePage() {
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // guarda as respostas para não perder nada ao clicar em "Voltar"
  const [values, setValues] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const body = Object.fromEntries(campos.map((c) => [c.name, values[c.name] ?? ""]));
    try {
      const res = await fetch("/api/public/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) setSubmitted(true);
      else setError((await res.json().catch(() => null))?.error || "Não foi possível enviar. Tente de novo.");
    } catch {
      setError("Sem conexão. Confira a internet e tente de novo.");
    }
    setLoading(false);
  }

  if (submitted) {
    return (
      <>
        <PageHead title="Candidatura enviada" lead="A gente vai analisar com calma. Os aprovados são anunciados no nosso Discord, então fique de olho por lá." />
        <div className="wrap btns">
          <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className="btn p big">
            Ir para o Discord
          </a>
          <Link href="/" className="btn s big">
            Voltar ao início
          </Link>
        </div>
      </>
    );
  }

  if (started) {
    return (
      <>
        <PageHead title="Sua candidatura" />
        <div className="wrap">
          <form onSubmit={handleSubmit} className="glass acc form">
            {campos.map((c) => {
              const opts: { rows?: number; wide?: boolean; optional?: boolean; placeholder?: string; autoComplete?: string; inputMode?: "numeric" } = c;
              const shared = {
                id: `eq-${c.name}`,
                name: c.name,
                value: values[c.name] ?? "",
                required: !opts.optional,
                placeholder: opts.placeholder,
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [c.name]: e.target.value })),
              };
              return (
                <div key={c.name} className={`fld${opts.rows || opts.wide ? " wide" : ""}`}>
                  <label htmlFor={shared.id}>{c.label}</label>
                  {opts.rows ? <textarea {...shared} rows={opts.rows} /> : <input type="text" {...shared} autoComplete={opts.autoComplete} inputMode={opts.inputMode} />}
                </div>
              );
            })}
            <p className="form-err wide" role="alert">
              {error}
            </p>
            <div className="wide form-end">
              <p>
                Usamos estes dados só para analisar a sua candidatura. Saiba mais na{" "}
                <Link href="/privacidade" className="lk">
                  Política de Privacidade
                </Link>
                .
              </p>
              <div className="btns">
                <button type="button" onClick={() => setStarted(false)} className="btn s">
                  Voltar
                </button>
                <button type="submit" disabled={loading} className="btn p">
                  {loading && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
                  {loading ? "Enviando" : "Enviar candidatura"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHead title="Venda com a gente" lead="Procuramos pessoas pra apresentar os nossos sites e a automação de WhatsApp a pequenos negócios." />
      <div className="wrap g12 split">
        <div className="split-head">
          <ol className="todo">
            {etapas.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ol>
          <button type="button" onClick={() => setStarted(true)} className="btn p big">
            Iniciar formulário <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <dl className="split-body glass acc pairs">
          {beneficios.map((b) => (
            <div key={b.titulo}>
              <dt>{b.titulo}</dt>
              <dd>{b.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
