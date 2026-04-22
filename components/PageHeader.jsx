export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-brand-blueDark via-brand-blue to-brand-blueLight text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(circle at 20% 20%, #FACC15 0, transparent 40%), radial-gradient(circle at 80% 80%, #DC2626 0, transparent 40%)'
      }} />
      <div className="container-x relative">
        {eyebrow && <div className="eyebrow text-brand-yellow">{eyebrow}</div>}
        <h1 className="mt-3 font-display font-extrabold text-4xl md:text-6xl leading-tight max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg text-slate-100/90">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
