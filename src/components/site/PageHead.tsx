/** Cabeçalho das páginas internas: título grande e texto de apoio. */
export function PageHead({ title, lead }: { title: string; lead?: React.ReactNode }) {
  return (
    <div className="page-head wrap">
      <h1>{title}</h1>
      {lead && <p>{lead}</p>}
    </div>
  );
}
