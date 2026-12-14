import Link from 'next/link';
import { ArrowRight, HardHat, ShieldCheck, Truck } from 'lucide-react';
import { ProductCarouselSection } from '@/components/ProductCarouselSection';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';

const TRUSTED_BRANDS = [
  '3M',
  'Delta Plus',
  'HONEYWELL',
  'Arccaptain',
  'Blue Eagle',
  'Bodyguard Workwear',
  'BENEHAL',
  'LIONCARE',
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 12);
  const workwearProducts = PRODUCTS.filter((p) => p.categoryId === 'workwear').slice(
    0,
    12,
  );
  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');
  const heroShowcase = featuredProducts.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-6 sm:px-6 lg:px-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-lime-400/30 bg-slate-950 text-white shadow-xl">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/40 bg-lime-400/15 px-3 py-1 text-[11px] font-bold text-lime-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Хөдөлмөр хамгаалал & Ажлын хувцас · Албан ёсны дэлгүүр</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {BRAND.name} — Аюулгүй байдалд{' '}
              <span className="text-lime-400">хөрөнгө оруул</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              3M, Delta Plus, Honeywell, Arccaptain, Blue Eagle зэрэг олон улсын
              стандартын хөдөлмөр хамгааллын хэрэгсэл, ажлын хувцас, хамгаалалтын
              гутлыг QPay болон eBarimt баримттайгаар захиалаарай.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-xs font-extrabold text-slate-950 transition-colors hover:bg-lime-300"
              >
                <span>Бүх {PRODUCTS.length} бүтээгдэхүүн үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=workwear"
                className="inline-flex items-center gap-2 rounded-xl border border-lime-400/40 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:border-lime-400 hover:bg-lime-400/15"
              >
                <HardHat className="h-3.5 w-3.5 text-lime-400" />
                <span>Ажлын хувцас & Хослол</span>
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-slate-800 pt-5 text-center sm:text-left">
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {PRODUCTS.length}+
                </div>
                <div className="text-[11px] text-slate-400">Бэлэн бүтээгдэхүүн</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-lime-400">
                  48 цаг
                </div>
                <div className="text-[11px] text-slate-400">УБ хот дотор хүргэлт</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">QPay</div>
                <div className="text-[11px] text-slate-400">Хувь хүн & Байгууллага eBarimt</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {heroShowcase.map((item) => (
              <Link
                key={item.id}
                href={`/products?category=${item.categoryId}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur transition-all hover:border-lime-400/60 hover:bg-white/10"
              >
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-white p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-lime-400">
                    {item.brand}
                  </div>
                  <div className="line-clamp-1 text-xs font-semibold text-white">
                    {item.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted PPE Brands Strip */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3.5 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Албан ёсны брэндүүд:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {TRUSTED_BRANDS.map((brand) => (
            <Link
              key={brand}
              href={`/products?q=${encodeURIComponent(brand)}`}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800 transition-colors hover:border-lime-500 hover:bg-lime-50 hover:text-slate-950"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Ангиллаар сонгох
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Хөдөлмөр хамгааллын хэрэгсэл, ажлын хувцас, гагнуур болон багаж хэрэгсэл
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-lime-700 hover:text-lime-900"
          >
            Бүгдийг үзэх →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categoryCards.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xs backdrop-blur transition-all hover:-translate-y-0.5 hover:border-lime-500 hover:shadow-md"
            >
              {cat.imageUrl && (
                <div className="flex h-28 w-full items-center justify-center rounded-xl bg-slate-50 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
              )}
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                  {cat.badgeLabel}
                </span>
                <h3 className="font-display text-sm font-bold text-slate-950">
                  {cat.shortName}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Carousel */}
      <ProductCarouselSection
        title="Онцлох & Эрэлттэй бүтээгдэхүүнүүд"
        subtitle="Хамгийн их захиалагддаг хамгаалах хэрэгсэл болон бэлэн загварууд"
        badgeText="Онцлох сонголт"
        viewAllHref="/products"
        viewAllLabel={`Бүх ${PRODUCTS.length} бүтээгдэхүүн →`}
        products={featuredProducts}
        variant="featured"
      />

      {/* Workwear Carousel */}
      <ProductCarouselSection
        title="Ажлын хувцас & Хослол"
        subtitle="Өвөл, зуны ажлын хослол, цацруулагчтай хантааз болон комбинзон"
        badgeText="Workwear"
        viewAllHref="/products?category=workwear"
        viewAllLabel="Бүх ажлын хувцас →"
        products={workwearProducts}
        variant="workwear"
      />

      {/* Delivery & Corporate Banner */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-lime-300/70 bg-slate-950 p-7 text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-lime-400/15 px-3 py-1 text-[11px] font-bold text-lime-300">
            <Truck className="h-3.5 w-3.5" />
            <span>Хүргэлт & Өөрөө авах</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold">
            Улаанбаатар хот дотор 48 цагийн дотор хүргэнэ
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {BRAND.deliveryPolicy}
          </p>
          <Link
            href="/about"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-lime-400 hover:text-lime-300"
          >
            <span>Дэлгэрэнгүй нөхцөл үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-lime-100 px-3 py-1 text-[11px] font-bold text-lime-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Байгууллагын захиалга & eBarimt</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold text-slate-950">
            Уул уурхай, барилга, үйлдвэрийн байгууллагуудад НӨАТ-тэй баримт
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Байгууллагын 7 оронтой ТТД оруулан QPay-ээр шууд төлж, eBarimt цахим
            баримт болон хүргэлтийн захиалгаа нэг дор баталгаажуулаарай.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 hover:text-lime-700"
          >
            <span>Захиалга эхлүүлэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
