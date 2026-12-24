export default function InfoPage({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-20">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-5xl font-medium mb-5">{title}</h1>
      {intro && <p className="text-lg text-muted leading-relaxed mb-6">{intro}</p>}
      <div className="prose-asal">{children}</div>
    </div>
  );
}
