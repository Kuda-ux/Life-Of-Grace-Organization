import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { storyImage } from '@/lib/images';
import Reveal from './Reveal';

export default function StoryBlock() {
  return (
    <section className="section bg-brand-cream">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-soft">
              <Image
                src={storyImage}
                alt="Community transformation"
                width={900}
                height={1000}
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:block rounded-3xl bg-brand-yellow text-brand-blueDark p-6 shadow-soft max-w-[220px]">
              <div className="font-display text-4xl font-extrabold">96%</div>
              <div className="text-sm font-semibold mt-1">
                of donations go directly to programs on the ground.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow">Our Story</span>
          <h2 className="h-display text-3xl md:text-5xl mt-3">
            Small acts. <span className="text-brand-red">Lifelong change.</span>
          </h2>
          <p className="mt-5 text-slate-600 text-lg leading-relaxed">
            Life Of Grace Organization was founded to stand with Harare's most
            overlooked families — not as outsiders, but as neighbours.
            From a single water point in Kuwadzana, we now walk alongside thousands
            of people across four communities.
          </p>

          <ul className="mt-7 space-y-3">
            {[
              'Zimbabwean-led, community-first approach',
              'Transparent reporting on every project',
              'Partnerships with local clinics & schools',
              'Volunteer-powered, donor-funded, grace-driven',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-brand-red shrink-0" />
                <span className="text-slate-700">{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/about" className="btn-ghost">
              Our Story <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/impact" className="btn-secondary">See Impact</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
