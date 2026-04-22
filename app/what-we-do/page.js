import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import { Droplets, Utensils, Home, Stethoscope, ArrowRight } from 'lucide-react';
import { programImages } from '@/lib/images';

export const metadata = {
  title: 'What We Do',
  description:
    'Our four programs: safe water, food aid, shelter support and health programs — delivered across Harare Metropolitan Province.',
};

const programs = [
  {
    icon: Droplets, title: 'Safe Water', image: programImages.water,
    lead: 'Clean water, closer to home.',
    body: 'We install boreholes, community taps and household filtration in suburbs where water scarcity forces children to skip school and mothers to walk for hours. Every water point is maintained with a local committee.',
    bullets: ['Boreholes & community water points', 'Household filtration kits', 'Hygiene & sanitation training'],
    color: 'from-brand-blue to-brand-blueDark',
  },
  {
    icon: Utensils, title: 'Food Aid', image: programImages.food,
    lead: 'Nobody should go to bed hungry.',
    body: 'From monthly food hampers for elderly households to school feeding programs that keep children in class, we make sure the most vulnerable have something warm to eat today — and a plan for tomorrow.',
    bullets: ['Monthly food hampers', 'School feeding programs', 'Community kitchens'],
    color: 'from-brand-yellow to-brand-yellowDark',
  },
  {
    icon: Home, title: 'Shelter Support', image: programImages.shelter,
    lead: 'A safe roof is a fresh start.',
    body: 'We repair roofs, replace broken doors and provide dignity kits for families living in crisis — restoring not just walls, but the confidence of a family rebuilding.',
    bullets: ['Emergency shelter repairs', 'Dignity & bedding kits', 'Support for widows & orphans'],
    color: 'from-brand-red to-brand-redDark',
  },
  {
    icon: Stethoscope, title: 'Health Programs', image: programImages.health,
    lead: 'Care that comes to you.',
    body: 'Our mobile clinics and outreach partners provide free screenings, maternal health visits and chronic-care support in the communities where clinics are far and transport is expensive.',
    bullets: ['Mobile clinics & free screenings', 'Maternal & child health', 'Chronic illness support'],
    color: 'from-brand-blueDark to-brand-blue',
  },
];

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Four programs. Thousands of lives changed."
        subtitle="Every project is rooted in the real needs of families in Warren Park, Dzivarasekwa, Mabelreign and Kuwadzana."
      />

      <section className="section space-y-24">
        {programs.map((p, i) => (
          <div key={p.title} className="container-x">
            <Reveal>
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
                <div className="relative">
                  <div className={`absolute -inset-4 rounded-3xl bg-gradient-to-br ${p.color} opacity-20 blur-2xl`} />
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={1000}
                    height={800}
                    className="relative w-full h-[460px] object-cover rounded-3xl shadow-soft"
                  />
                </div>
                <div>
                  <span className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-br ${p.color} px-3 py-1.5 text-xs font-bold text-white`}>
                    <p.icon className="h-4 w-4" /> {p.title}
                  </span>
                  <h2 className="h-display text-3xl md:text-5xl mt-4">{p.lead}</h2>
                  <p className="mt-5 text-lg text-slate-600 leading-relaxed">{p.body}</p>
                  <ul className="mt-6 space-y-2">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-slate-700">
                        <span className="mt-2 h-2 w-2 rounded-full bg-brand-red shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link href="/get-involved#donate" className="btn-primary mt-7">
                    Support this program <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </section>

      <CTASection />
    </>
  );
}
