'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Flame,
  HardHat,
  Home,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр', icon: Home },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

const PRODUCT_SHORTCUTS = [
  { href: '/products?category=head-eye-face', label: 'Толгой & Нүд', icon: HardHat },
  { href: '/products?category=respiratory-welding', label: 'Амьсгал & Гагнуур', icon: Flame },
  { href: '/products?category=hand-foot-fall', label: 'Гутал & Бээлий', icon: ShieldCheck },
  { href: '/products?category=workwear', label: 'Ажлын хувцас', icon: Shirt },
  { href: '/products?category=tools-storage', label: 'Багаж & Цүнх', icon: Wrench },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-lime-950/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-8 w-auto rounded-md object-contain"
          />
          <div className="flex items-center gap-1.5">
            <span className="font-display text-sm font-bold tracking-tight text-slate-950">
              {BRAND.name}
            </span>
            <span className="rounded bg-lime-400 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-950">
              PPE
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Үндсэн цэс"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-slate-950 text-lime-400'
                    : 'text-slate-700 hover:bg-lime-50 hover:text-slate-950'
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>{link.label}</span>
              </Link>
            );
          })}

          <span className="mx-1.5 h-4 w-px bg-slate-200" aria-hidden="true" />

          {PRODUCT_SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className="inline-flex items-center gap-1 rounded-lg border border-lime-300/70 bg-lime-50/70 px-2.5 py-1 text-xs font-semibold text-slate-900 transition-colors hover:border-lime-500 hover:bg-lime-100"
              >
                <Icon className="h-3 w-3 text-lime-700" />
                <span>{shortcut.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-lime-600"
          aria-label="Сагс нээх"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-lime-400" />
          <span>Сагс</span>
          {totalItems > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-lime-400 px-1 text-[10px] font-extrabold text-slate-950">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Compact tablet/mobile nav + product shortcuts */}
      <nav
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-1.5 xl:hidden"
        aria-label="Түргэн цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                active ? 'bg-slate-950 text-lime-400' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="mx-1 h-3.5 w-px shrink-0 bg-slate-200" aria-hidden="true" />
        {PRODUCT_SHORTCUTS.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-lime-50 px-2.5 py-1 text-xs font-semibold text-slate-800"
            >
              <Icon className="h-3 w-3 text-lime-700" />
              <span>{shortcut.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
