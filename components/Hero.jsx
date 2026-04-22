'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, HandHeart, ArrowRight, Droplets, Utensils, Home, Stethoscope } from 'lucide-react';
import { heroImage } from '@/lib/images';

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-brand-blueDark">
      {/* Background */}
      <Image
        src={heroImage}
        alt="Zimbabwean community receiving aid"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blueDark/90 via-brand-blueDark/70 to-brand-blueDark/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blueDark/95 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative container-x pt-40 pb-24 md:pt-48 md:pb-32 text-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-semibold tracking-wide border border-white/15"
        >
          <span className="h-2 w-2 rounded-full bg-brand-yellow animate-pulse" />
          Serving Harare Metropolitan Province
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 font-display font-extrabold text-4xl sm:text-5xl md:text-7xl leading-[1.05] max-w-4xl"
        >
          Restoring Hope. <br />
          <span className="text-brand-yellow">Transforming Lives</span> in Harare.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-slate-100/90"
        >
          Providing water, food, shelter, and healthcare to vulnerable communities
          across Warren Park, Dzivarasekwa, Mabelreign and Kuwadzana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Link href="/get-involved#donate" className="btn-primary">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
          <Link href="/get-involved" className="btn-outline">
            <HandHeart className="h-4 w-4" /> Get Involved
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Pillars strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl"
        >
          {[
            { icon: Droplets, label: 'Safe Water' },
            { icon: Utensils, label: 'Food Aid' },
            { icon: Home, label: 'Shelter' },
            { icon: Stethoscope, label: 'Healthcare' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur px-4 py-3 border border-white/10">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-brand-yellow text-brand-blueDark">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-semibold text-sm">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
