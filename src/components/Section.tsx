export function Section({ id, eyebrow, title, subtitle, children }: { id?: string; eyebrow?: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="container mx-auto px-6 py-20">
      <div className="mb-12 text-center">
        {eyebrow && <p className="text-xs uppercase tracking-[0.3em] text-neon mb-3">{eyebrow}</p>}
        <h2 className="text-3xl md:text-5xl font-bold text-glow">{title}</h2>
        {subtitle && <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
