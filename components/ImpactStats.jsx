import Reveal from './Reveal';

const stats = [
  { value: '12,000+', label: 'Lives Touched' },
  { value: '4', label: 'Communities Served' },
  { value: '35+', label: 'Water Points' },
  { value: '8,500', label: 'Meals Delivered' },
];

export default function ImpactStats() {
  return (
    <section className="relative -mt-16 z-10">
      <div className="container-x">
        <Reveal>
          <div className="card grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100 overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="py-8 px-5 text-center">
                <div className="font-display font-extrabold text-3xl md:text-4xl text-brand-blueDark">
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
