import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import AreasServed from '@/components/AreasServed';
import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';
import { site } from '@/lib/site';
import { chairmanImage, storyImage } from '@/lib/images';
import { Target, Eye, Heart } from 'lucide-react';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about Life Of Grace Organization — a Zimbabwean NGO restoring dignity in Harare through water, food, shelter and healthcare.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A Zimbabwean family serving Zimbabwean families."
        subtitle="We are locally-rooted, community-led, and fiercely committed to the dignity of every person we serve."
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Image
              src={storyImage}
              alt="Our community"
              width={900}
              height={900}
              className="w-full h-[520px] object-cover rounded-3xl shadow-soft"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Who We Are</span>
            <h2 className="h-display text-3xl md:text-5xl mt-3">Neighbours before we are an NGO.</h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Life Of Grace Organization is a Harare-based humanitarian non-profit working
              alongside vulnerable families across Warren Park, Dzivarasekwa, Mabelreign
              and Kuwadzana. Our model is simple: listen first, act decisively, and stay.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              From installing a single water tank to standing up mobile health clinics,
              every project is co-designed with the communities we serve — because the
              people closest to the pain are closest to the solution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section bg-brand-cream">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: 'Our Mission', text: 'To restore hope and dignity in Harare by delivering safe water, food, shelter and healthcare to vulnerable households.' },
            { icon: Eye, title: 'Our Vision', text: 'A Zimbabwe where every family — regardless of suburb or circumstance — has access to the essentials of a thriving life.' },
            { icon: Heart, title: 'Our Values', text: 'Compassion. Accountability. Community leadership. Transparent stewardship. Excellence in every hand offered.' },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="card p-8 h-full">
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-blue/10 text-brand-blue">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="h-display text-2xl mt-5">{title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Chairman message */}
      <section className="section">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <Image
                src={chairmanImage}
                alt={`${site.chairman}, Chairman`}
                width={700}
                height={800}
                className="w-full h-[520px] object-cover rounded-3xl shadow-soft"
              />
              <div className="absolute -bottom-5 left-5 right-5 md:left-8 md:right-auto bg-white rounded-2xl shadow-soft p-5">
                <div className="font-display text-xl font-bold text-brand-blueDark">{site.chairman}</div>
                <div className="text-sm text-slate-500">Chairman, Life Of Grace Organization</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Chairman's Message</span>
            <h2 className="h-display text-3xl md:text-5xl mt-3">
              "Grace is best measured by who it reaches."
            </h2>
            <p className="mt-6 text-slate-600 text-lg leading-relaxed">
              When we began, we had no promises to offer — only a quiet commitment to show up.
              Today, thousands of lives have been touched because a few people in Harare decided
              their neighbours were worth fighting for.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Thank you for visiting this home we are building together. Whether you donate,
              volunteer or simply pray for our communities — you are part of this story.
            </p>
            <div className="mt-6 font-display text-brand-red font-bold">— {site.chairman}</div>
          </Reveal>
        </div>
      </section>

      <AreasServed />
      <CTASection />
    </>
  );
}
