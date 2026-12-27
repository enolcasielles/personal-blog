export default function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="pb-14 pt-12 sm:pb-20 sm:pt-20">
      <h1 className="heading-1 max-w-4xl">{title}</h1>
      {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
    </header>
  );
}
