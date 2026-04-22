import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { site, nav } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-brand-blueDark text-slate-200 mt-24">
      <div className="container-x py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.jpeg" alt={site.name} width={56} height={56} className="rounded-full ring-2 ring-white/10" />
            <div>
              <div className="font-display font-extrabold text-white text-lg leading-tight">Life Of Grace</div>
              <div className="text-[11px] font-bold tracking-widest text-brand-yellow">ORGANIZATION</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-300">
            A Zimbabwean humanitarian NGO restoring dignity through water, food, shelter and healthcare in Harare's most vulnerable communities.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Facebook, href: site.socials.facebook },
              { icon: Twitter, href: site.socials.twitter },
              { icon: Instagram, href: site.socials.instagram },
              { icon: Linkedin, href: site.socials.linkedin },
            ].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} aria-label="social" className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-brand-yellow hover:text-brand-blueDark transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand-yellow transition">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-brand-yellow mt-0.5 shrink-0" />
              <span>{site.mainOffice.lines.join(', ')}</span>
            </li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-brand-yellow mt-0.5 shrink-0" />
              <span>{site.phones.join(' / ')}</span>
            </li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-brand-yellow mt-0.5 shrink-0" />
              <a href={`mailto:${site.email}`} className="hover:text-brand-yellow break-all">{site.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white">Make an Impact</h4>
          <p className="mt-4 text-sm text-slate-300">
            Your gift delivers clean water, a hot meal, or medical care to a family today.
          </p>
          <Link href="/get-involved#donate" className="btn-secondary mt-5 w-full">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div>Registered in Harare, Zimbabwe · Chairman: {site.chairman}</div>
        </div>
      </div>
    </footer>
  );
}
