'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/data/catalog';

interface ProductCarouselSectionProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  viewAllHref: string;
  viewAllLabel: string;
  products: Product[];
  variant: 'featured' | 'workwear';
}

export function ProductCarouselSection({
  title,
  subtitle,
  badgeText,
  viewAllHref,
  viewAllLabel,
  products,
  variant,
}: ProductCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.75, 320);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const isWorkwear = variant === 'workwear';

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border p-5 shadow-sm sm:p-7 ${
        isWorkwear
          ? 'border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50/90'
          : 'border-lime-300/80 bg-gradient-to-br from-lime-50 via-white to-emerald-50/90'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute -left-16 -top-16 h-64 w-64 rounded-full blur-3xl ${
            isWorkwear ? 'bg-amber-300/35' : 'bg-lime-300/35'
          }`}
        />
        <div
          className={`absolute -bottom-20 -right-12 h-72 w-72 rounded-full blur-3xl ${
            isWorkwear ? 'bg-orange-300/30' : 'bg-emerald-300/30'
          }`}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: isWorkwear
              ? 'radial-gradient(rgba(217, 119, 6, 0.14) 1px, transparent 1px)'
              : 'radial-gradient(rgba(101, 163, 13, 0.15) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          {badgeText && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-bold ${
                isWorkwear
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-slate-950 text-lime-400 shadow-xs'
              }`}
            >
              {isWorkwear ? (
                <ShieldCheck className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-950">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
          )}
        </div>

        <Link
          href={viewAllHref}
          className={`rounded-xl border bg-white/90 px-3.5 py-2 text-xs font-bold shadow-xs backdrop-blur transition-colors ${
            isWorkwear
              ? 'border-amber-200 text-amber-800 hover:border-amber-500 hover:bg-amber-600 hover:text-white'
              : 'border-lime-300 text-lime-800 hover:border-lime-600 hover:bg-slate-950 hover:text-lime-400'
          }`}
        >
          {viewAllLabel}
        </Link>
      </div>

      <div className="relative z-10 mt-6">
        <button
          type="button"
          onClick={() => scrollByDirection('left')}
          aria-label="Өмнөх бүтээгдэхүүн"
          className={`absolute -left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white/95 text-slate-900 shadow-lg backdrop-blur transition-all hover:scale-105 sm:-left-3 ${
            isWorkwear
              ? 'border-amber-200 hover:border-amber-600 hover:bg-amber-600 hover:text-white'
              : 'border-lime-300 hover:border-slate-950 hover:bg-slate-950 hover:text-lime-400'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 py-1"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[270px] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByDirection('right')}
          aria-label="Дараагийн бүтээгдэхүүн"
          className={`absolute -right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white/95 text-slate-900 shadow-lg backdrop-blur transition-all hover:scale-105 sm:-right-3 ${
            isWorkwear
              ? 'border-amber-200 hover:border-amber-600 hover:bg-amber-600 hover:text-white'
              : 'border-lime-300 hover:border-slate-950 hover:bg-slate-950 hover:text-lime-400'
          }`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
