import { MapPin } from 'lucide-react';
import { site } from '@/lib/site';
import Reveal from './Reveal';

export default function AreasServed() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">Where We Work</span>
            <h2 className="h-display text-3xl md:text-5xl mt-3">Harare Metropolitan Province</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Boots on the ground in four high-density suburbs where our presence
              is known by name, not by brand.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {site.areas.map((area, i) => (
            <Reveal key={area} delay={i * 0.05}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blueDark text-white p-6 h-44 group cursor-default">
                <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-brand-yellow/20 blur-2xl group-hover:scale-125 transition" />
                <MapPin className="h-7 w-7 text-brand-yellow" />
                <div className="mt-auto absolute bottom-5 left-6 right-6">
                  <div className="text-xs uppercase tracking-widest text-white/60">Community</div>
                  <div className="font-display text-2xl font-bold">{area}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
