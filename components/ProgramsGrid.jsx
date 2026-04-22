import Image from 'next/image';
import Link from 'next/link';
import { Droplets, Utensils, Home, Stethoscope, ArrowRight } from 'lucide-react';
import { programImages } from '@/lib/images';
import Reveal from './Reveal';

const programs = [
  {
    icon: Droplets, title: 'Safe Water', accent: 'bg-brand-blue text-white',
    image: programImages.water,
    text: 'Drilling boreholes and installing filtration to bring clean, reliable water to families who walk kilometres for a single bucket.',
  },
  {
    icon: Utensils, title: 'Food Aid', accent: 'bg-brand-yellow text-brand-blueDark',
    image: programImages.food,
    text: 'Hot meals, monthly food hampers and school feeding programs for children and elderly in the neighbourhoods we serve.',
  },
  {
    icon: Home, title: 'Shelter Support', accent: 'bg-brand-red text-white',
    image: programImages.shelter,
    text: 'Emergency shelter, home repairs and dignity kits for families displaced by poverty, illness or crisis in Harare.',
  },
  {
    icon: Stethoscope, title: 'Health Programs', accent: 'bg-brand-blueDark text-white',
    image: programImages.health,
    text: 'Mobile clinics, maternal health outreach and chronic-care support delivered directly into underserved communities.',
  },
];

export default function ProgramsGrid() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">What We Do</span>
            <h2 className="h-display text-3xl md:text-5xl mt-3">Four pillars. One mission: human dignity.</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Every program is built hand-in-hand with local leaders in Warren Park,
              Dzivarasekwa, Mabelreign and Kuwadzana — so help reaches the people who need it most.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="group card overflow-hidden h-full flex flex-col">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className={`absolute top-4 left-4 inline-flex items-center gap-2 rounded-full ${p.accent} px-3 py-1.5 text-xs font-bold`}>
                    <p.icon className="h-4 w-4" /> {p.title}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="h-display text-2xl">{p.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed flex-1">{p.text}</p>
                  <Link href="/what-we-do" className="mt-5 inline-flex items-center gap-1 text-brand-red font-semibold hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
