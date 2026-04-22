import Link from 'next/link';
import { Heart, HandHeart } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-red via-brand-redDark to-brand-blueDark p-10 md:p-16 text-white shadow-soft">
          <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <span className="eyebrow text-brand-yellow">Act today</span>
            <h2 className="h-display text-white text-3xl md:text-5xl mt-3">
              $25 delivers clean water to a family for a whole year.
            </h2>
            <p className="mt-5 text-lg text-white/90">
              Every contribution is a declaration that another person's life matters.
              Stand with us today.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-involved#donate" className="btn-secondary">
                <Heart className="h-4 w-4" /> Donate Now
              </Link>
              <Link href="/get-involved" className="btn-outline">
                <HandHeart className="h-4 w-4" /> Volunteer or Partner
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
