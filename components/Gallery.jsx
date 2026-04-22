'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { gallery } from '@/lib/images';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <section className="section">
      <div className="container-x">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {gallery.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setIndex(i)}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-100 ${
                i % 5 === 0 ? 'md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full' : 'aspect-[4/3]'
              }`}
              aria-label={`Open image: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blueDark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-4 left-4 right-4 text-left text-white translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition">
                <div className="font-semibold">{img.caption}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm grid place-items-center p-4" onClick={() => setIndex(null)}>
          <button className="absolute top-5 right-5 text-white p-2 rounded-full bg-white/10 hover:bg-white/20" onClick={() => setIndex(null)} aria-label="Close">
            <X />
          </button>
          <button
            className="absolute left-4 md:left-8 text-white p-2 rounded-full bg-white/10 hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + gallery.length) % gallery.length); }}
            aria-label="Previous"
          >
            <ChevronLeft />
          </button>
          <button
            className="absolute right-4 md:right-8 text-white p-2 rounded-full bg-white/10 hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % gallery.length); }}
            aria-label="Next"
          >
            <ChevronRight />
          </button>
          <div className="relative w-full max-w-5xl aspect-[16/10]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={gallery[index].src}
              alt={gallery[index].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            <div className="absolute -bottom-10 left-0 right-0 text-center text-white/90 text-sm">
              {gallery[index].caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
