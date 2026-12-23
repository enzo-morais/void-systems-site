/** Dados estruturados (schema.org): ajudam o Google a entender quem somos e do que trata cada página. Não aparecem na tela. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}
