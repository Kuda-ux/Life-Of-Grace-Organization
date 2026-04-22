'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart } from 'lucide-react';
import { nav, site } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm'
          : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="container-x flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3" aria-label={site.name}>
          <Image
            src="/logo.jpeg"
            alt={site.name}
            width={48}
            height={48}
            priority
            className="h-11 w-11 rounded-full object-cover ring-2 ring-brand-blue/10"
          />
          <div className="hidden sm:block leading-tight">
            <div className="font-display font-extrabold text-brand-blueDark text-lg">
              Life Of Grace
            </div>
            <div className="text-[11px] font-semibold tracking-widest text-brand-red">
              ORGANIZATION
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'text-brand-red'
                    : 'text-slate-700 hover:text-brand-blue hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/get-involved#donate" className="btn-primary text-sm">
            <Heart className="h-4 w-4" /> Donate
          </Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-xl text-brand-blueDark hover:bg-slate-100"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ${
          open ? 'max-h-[480px]' : 'max-h-0'
        }`}
      >
        <div className="container-x pb-4 flex flex-col gap-1 border-t border-slate-100 pt-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2.5 rounded-xl font-semibold ${
                pathname === item.href
                  ? 'bg-brand-blue/5 text-brand-red'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/get-involved#donate" className="btn-primary mt-2 w-full">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
        </div>
      </div>
    </header>
  );
}
