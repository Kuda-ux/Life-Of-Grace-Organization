import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { Heart, HandHeart, Building2, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Get Involved',
  description:
    'Donate, volunteer or partner with Life Of Grace Organization to bring water, food, shelter and healthcare to Harare families.',
};

const donateTiers = [
  { amount: '$25', impact: 'Clean water for a family for a year' },
  { amount: '$50', impact: 'A month of hot meals for an elderly household' },
  { amount: '$120', impact: 'Shelter repair kit for one family' },
  { amount: '$500', impact: 'A full mobile health outreach day' },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Be the reason a family sleeps safe tonight."
        subtitle="Three ways to walk with us — choose the one that fits your heart and your capacity."
      />

      {/* Donate */}
      <section id="donate" className="section scroll-mt-24">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <span className="eyebrow">Donate</span>
            <h2 className="h-display text-3xl md:text-5xl mt-3">
              Your gift delivers <span className="text-brand-red">essentials</span>, not overhead.
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              96% of every dollar goes directly to programs on the ground. Choose a
              one-time or monthly gift — every amount changes something.
            </p>
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              {donateTiers.map((t) => (
                <div key={t.amount} className="card p-5">
                  <div className="font-display font-extrabold text-3xl text-brand-blueDark">{t.amount}</div>
                  <div className="mt-1 text-slate-600 text-sm">{t.impact}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}?subject=Donation%20enquiry`} className="btn-primary">
                <Heart className="h-4 w-4" /> Donate via Email
              </a>
              <a href={`tel:${site.phones[0].replace(/\s/g, '')}`} className="btn-ghost">
                <Phone className="h-4 w-4" /> Call to Donate
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-8">
              <h3 className="h-display text-2xl">Bank & mobile giving</h3>
              <p className="mt-2 text-slate-600 text-sm">
                Contact us for secure bank transfer or EcoCash / mobile money details.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex gap-3"><Mail className="h-5 w-5 text-brand-red mt-0.5" /> <a className="hover:text-brand-blue break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li className="flex gap-3"><Phone className="h-5 w-5 text-brand-red mt-0.5" /> {site.phones.join(' / ')}</li>
              </ul>
              <div className="mt-6 p-5 rounded-2xl bg-brand-cream border border-brand-yellow/40">
                <div className="text-sm text-slate-700">
                  <strong className="text-brand-blueDark">Transparency promise:</strong> Every donor receives quarterly
                  impact reports showing exactly how your gift was used.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Volunteer & Partner */}
      <section className="section bg-brand-cream">
        <div className="container-x grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="card p-8 h-full">
              <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-yellow text-brand-blueDark">
                <HandHeart className="h-6 w-6" />
              </span>
              <h3 className="h-display text-2xl mt-5">Volunteer with us</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Give your time, skills and heart. Whether for a single outreach day
                or an ongoing project — your hands make the difference.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {['Community outreach days', 'Medical & health professionals', 'Logistics & distribution', 'Digital & media volunteers'].map((v) => (
                  <li key={v} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-brand-red shrink-0" />{v}</li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary mt-7">Apply to volunteer</Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-8 h-full">
              <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-red text-white">
                <Building2 className="h-6 w-6" />
              </span>
              <h3 className="h-display text-2xl mt-5">Partner with us</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Corporates, churches, foundations and fellow NGOs — let's co-create
                programs with measurable impact in Harare's most vulnerable communities.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {['Corporate CSR partnerships', 'Foundation grants', 'NGO program collaborations', 'Faith-based community partners'].map((v) => (
                  <li key={v} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-brand-red shrink-0" />{v}</li>
                ))}
              </ul>
              <Link href="/contact" className="btn-secondary mt-7">Start a partnership</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
