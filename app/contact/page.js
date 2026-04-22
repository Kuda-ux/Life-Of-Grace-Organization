import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Life Of Grace Organization — phone, email and office addresses in Harare, Zimbabwe.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk — and turn intention into impact."
        subtitle="Whether you have a question, a partnership idea, or want to donate — we'd love to hear from you."
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-3">
            <h2 className="h-display text-3xl md:text-4xl">Send us a message</h2>
            <p className="mt-3 text-slate-600">We typically respond within 1–2 business days.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="card p-7 space-y-6">
              <div>
                <h3 className="h-display text-xl">{site.mainOffice.label}</h3>
                <div className="mt-3 flex gap-3 text-slate-700 text-sm">
                  <MapPin className="h-5 w-5 text-brand-red mt-0.5 shrink-0" />
                  <div>
                    {site.mainOffice.lines.map((l) => (<div key={l}>{l}</div>))}
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-6">
                <h3 className="h-display text-xl">{site.subOffice.label}</h3>
                <div className="mt-3 flex gap-3 text-slate-700 text-sm">
                  <MapPin className="h-5 w-5 text-brand-red mt-0.5 shrink-0" />
                  <div>
                    {site.subOffice.lines.map((l) => (<div key={l}>{l}</div>))}
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-6 space-y-3 text-sm">
                <div className="flex gap-3"><Phone className="h-5 w-5 text-brand-red mt-0.5" />
                  <div>{site.phones.map((p) => (<div key={p}><a className="hover:text-brand-blue" href={`tel:${p.replace(/\s/g,'')}`}>{p}</a></div>))}</div>
                </div>
                <div className="flex gap-3"><Mail className="h-5 w-5 text-brand-red mt-0.5" />
                  <a className="hover:text-brand-blue break-all" href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                <div className="flex gap-3"><Clock className="h-5 w-5 text-brand-red mt-0.5" />
                  <div>Mon – Fri · 08:00 – 17:00 (CAT)</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24">
        <div className="container-x">
          <div className="rounded-3xl overflow-hidden shadow-soft ring-1 ring-slate-100">
            <iframe
              title="Life Of Grace Organization — Harare"
              src="https://www.google.com/maps?q=Fidelity%20Life%20Tower%2C%205%20Raleigh%20Street%2C%20Harare&output=embed"
              width="100%"
              height="440"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
