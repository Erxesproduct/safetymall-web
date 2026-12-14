import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-10 w-auto rounded-lg bg-white p-1 object-contain"
            />
            <div>
              <div className="font-display text-base font-bold text-white">
                {BRAND.name}
              </div>
              <div className="text-xs text-lime-400">{BRAND.domain}</div>
            </div>
          </div>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
            {BRAND.description}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-lime-500/30 bg-lime-500/10 px-3 py-1.5 text-[11px] font-semibold text-lime-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Safety is always a good investment.</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-lime-400 hover:text-white"
            >
              <Facebook className="h-3.5 w-3.5 text-lime-400" />
              <span>Facebook</span>
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-pink-500 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5 text-pink-400" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
            Ангилал
          </h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/products" className="hover:text-lime-400">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link href="/products?category=head-eye-face" className="hover:text-lime-400">
                Толгой, нүд, нүүр & сонсгол
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=respiratory-welding"
                className="hover:text-lime-400"
              >
                Амьсгал & Гагнуур
              </Link>
            </li>
            <li>
              <Link href="/products?category=hand-foot-fall" className="hover:text-lime-400">
                Гутал, бээлий & өндрийн хамгаалалт
              </Link>
            </li>
            <li>
              <Link href="/products?category=workwear" className="hover:text-lime-400">
                Ажлын хувцас & Хослол
              </Link>
            </li>
            <li>
              <Link href="/products?category=tools-storage" className="hover:text-lime-400">
                Багаж, цүнх & цэвэрлэгээ
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-lime-400">
                Хүргэлт & Төлбөрийн нөхцөл
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
            Холбоо барих
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs text-slate-400">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-400" />
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-400" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
          <p className="mt-3 text-[11px] text-slate-500">{BRAND.workingHours}</p>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} {BRAND.legalName} · Powered by erxes 3.0 · QPay & eBarimt
      </div>
    </footer>
  );
}
