import { Link } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { imagePaths, products } from "@/lib/products";
import { ArrowLeft, Check, ChevronLeft, Heart, Leaf, PackageCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { toast } from "sonner";

const featuredProducts = products.slice(0, 4);

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const { addItem } = useCart();
  return (
    <article className="souk-card group">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-[4/4.5] overflow-hidden bg-[#eee7dc]">
          <img src={product.image} alt={product.nameAr} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          {product.badge && <span className="absolute right-4 top-4 rounded-full bg-[#12253a] px-3 py-1.5 text-xs font-bold text-[#e8c36b]">{product.badge}</span>}
          <span className="absolute left-4 top-4 rounded-full bg-white/90 p-2 text-[#12253a] opacity-0 shadow-sm transition group-hover:opacity-100"><Heart className="h-4 w-4" /></span>
        </div>
      </Link>
      <div className="p-5">
        <Link href={`/product/${product.id}`}>
          <h3 className="line-clamp-1 text-base font-bold text-[#12253a] transition hover:text-[#0f6b52]">{product.nameAr}</h3>
        </Link>
        <p className="english-display mt-1 text-sm text-[#7d8179]">{product.nameEn}</p>
        <div className="mt-3 flex items-center gap-1 text-xs text-[#7d8179]"><Star className="h-3.5 w-3.5 fill-[#c99a3a] text-[#c99a3a]" /><span className="font-semibold text-[#12253a]">{product.rating}</span><span>({product.reviews})</span></div>
        <div className="mt-4 flex items-center justify-between border-t border-[#e7dece] pt-4">
          <div><span className="text-lg font-bold text-[#0f6b52]">{product.price}</span><span className="mr-1 text-xs text-[#7d8179]">{product.currency}</span>{product.originalPrice && <span className="mr-2 text-xs text-[#a8a39b] line-through">{product.originalPrice}</span>}</div>
          <button aria-label={`أضف ${product.nameAr} إلى السلة`} onClick={() => { addItem(product); toast.success("تمت إضافة المنتج إلى السلة"); }} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f2ee] text-[#0f6b52] transition hover:bg-[#c99a3a] hover:text-[#12253a]"><ShoppingBag className="h-4 w-4" /></button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <section className="container py-5 md:py-8">
        <div className="grid overflow-hidden rounded-[1.5rem] bg-[#12253a] lg:grid-cols-[1.05fr_0.95fr]" dir="ltr">
          <div className="relative min-h-[430px] overflow-hidden lg:min-h-[620px]">
            <img src={imagePaths.hero} alt="سوق خليجي مع حلويات وشاي" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#12253a]/5 to-[#12253a]/20" />
            <div className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-[#12253a]/55 px-4 py-2 text-xs text-white backdrop-blur-sm">ضيافة من قلب الخليج</div>
          </div>
          <div className="arabesque flex flex-col justify-center px-7 py-14 text-right sm:px-12 lg:px-14" dir="rtl">
            <span className="eyebrow mb-5">دار الضيافة · منذ ٢٠١١</span>
            <h1 className="max-w-xl text-4xl leading-[1.18] text-white sm:text-5xl lg:text-[4.25rem]">لحظاتك الكريمة،<br /><span className="text-[#e8c36b]">بطعمٍ من الخليج</span></h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg">حلويات شرقية وأواني شاي مختارة بعناية، لتصل روح المجلس إلى بيتك — هديةً أو لحظةً تستحق التمهّل.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="souk-btn">اكتشف المجموعة <ArrowLeft className="h-4 w-4" /></Link>
              <Link href="/about" className="souk-btn-outline">حكاية الدار</Link>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-5 text-xs text-white/60">
              <div><div className="mb-1 text-lg font-bold text-[#e8c36b]">١٢+</div><div>عاماً من الحرفة</div></div>
              <div><div className="mb-1 text-lg font-bold text-[#e8c36b]">٤.٩/٥</div><div>رضا الضيوف</div></div>
              <div><div className="mb-1 text-lg font-bold text-[#e8c36b]">٢٤–٤٨س</div><div>توصيل داخل الإمارات</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e7dece] bg-[#fffdf9]">
        <div className="container grid gap-5 py-6 sm:grid-cols-3">
          {[
            { icon: Leaf, title: "مكونات صادقة", desc: "زعفران، هيل وتمر من مصادر نعرفها" },
            { icon: PackageCheck, title: "تغليف يليق بالهدية", desc: "تفاصيل مصممة لتُفتح بفرح" },
            { icon: Truck, title: "وصول آمن", desc: "شحن مبرد للحلويات داخل الإمارات" },
          ].map(({ icon: Icon, title, desc }) => <div key={title} className="flex items-start gap-3 px-2 sm:justify-center"><Icon className="mt-1 h-5 w-5 shrink-0 text-[#0f6b52]" /><div><div className="text-sm font-bold text-[#12253a]">{title}</div><div className="mt-1 text-xs text-[#7d8179]">{desc}</div></div></div>)}
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><span className="eyebrow">من سوقنا إلى مجلسك</span><h2 className="section-title mt-4">اختر مزاج الضيافة</h2><p className="mt-3 max-w-xl text-sm leading-7 text-[#6e756f]">أربع طرق لنقول أهلاً: قطعة حلوى، فنجان شاي، أو هدية تختصر الكثير.</p></div>
          <Link href="/products" className="group flex items-center gap-2 text-sm font-bold text-[#0f6b52]">عرض كل المنتجات <ChevronLeft className="h-4 w-4 transition group-hover:-translate-x-1" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          {[
            { title: "حلويات شرقية", en: "SWEETS", image: imagePaths.baklava, href: "/products?category=sweets", tone: "bg-[#7c4934]" },
            { title: "أواني الشاي", en: "TEA WARE", image: imagePaths.teaware, href: "/products?category=tea-sets", tone: "bg-[#0f6b52]" },
            { title: "شاي وبهارات", en: "TEA & SPICES", image: imagePaths.giftbox, href: "/products?category=tea", tone: "bg-[#12253a]" },
            { title: "هدايا الضيافة", en: "GIFTING", image: imagePaths.maamoul, href: "/products?category=gifts", tone: "bg-[#9a6c32]" },
          ].map((category) => <Link key={category.title} href={category.href} className="group relative h-72 overflow-hidden rounded-2xl"><img src={category.image} alt={category.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /><div className={`absolute inset-0 ${category.tone} opacity-40 mix-blend-multiply transition group-hover:opacity-25`} /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12253a]/90 to-transparent p-5 pt-16"><div className="english-display text-xs tracking-[0.18em] text-[#e8c36b]">{category.en}</div><div className="mt-1 text-xl font-bold text-white">{category.title}</div></div></Link>)}
        </div>
      </section>

      <section className="paper-grid border-y border-[#e7dece] py-20 md:py-28">
        <div className="container">
          <div className="mb-10 flex items-end justify-between gap-5"><div><span className="eyebrow">مختارات الدار</span><h2 className="section-title mt-4">الأكثر محبةً هذا الأسبوع</h2></div><Link href="/products" className="hidden text-sm font-bold text-[#0f6b52] sm:block">تسوق المجموعة كاملة ←</Link></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>

      <section className="arabesque">
        <div className="container grid items-center gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28" dir="ltr">
          <div className="grid grid-cols-2 gap-3" dir="rtl">
            {[{ n: "١٢", label: "عاماً من الخبرة" }, { n: "٣", label: "أجيال من الوصفات" }, { n: "٢٧", label: "مدينة نصل إليها" }, { n: "١٠٠٪", label: "صناعة يدوية" }].map((stat) => <div key={stat.label} className="border border-white/15 bg-white/5 p-5 backdrop-blur-sm"><div className="text-3xl font-bold text-[#e8c36b]">{stat.n}</div><div className="mt-2 text-xs text-white/55">{stat.label}</div></div>)}
          </div>
          <div className="text-right" dir="rtl"><span className="eyebrow">حكاية تُروى مع كل فنجان</span><h2 className="mt-5 text-3xl text-white sm:text-4xl">الضيافة ليست شيئاً نقدمه،<br /><span className="text-[#e8c36b]">بل طريقة نعيش بها</span></h2><p className="mt-6 max-w-xl text-base leading-8 text-white/65">في بيتنا، تبدأ الوصفة من السوق وتنتهي حول المائدة. نعمل مع صُنّاع محليين، نختبر كل دفعة، ونغلفها كما لو كانت ذاهبة إلى شخص نحبه.</p><Link href="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-[#e8c36b] transition hover:text-white">اقرأ حكاية دار الضيافة <ArrowLeft className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="container py-20 md:py-24">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#e7dece] bg-[#fffdf9] p-8 text-center shadow-[0_10px_35px_rgba(18,37,58,0.05)] sm:p-12"><span className="eyebrow">رسالة من الدار</span><h2 className="section-title mt-4">اجعل أول ضيافة هذا الشهر لنا</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#6e756f]">اشترك لتصلك وصفات التقديم، قصص الصنّاع، وإصداراتنا الموسمية قبل الجميع.</p><form className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={(event) => { event.preventDefault(); toast.success("أهلاً بك في دار الضيافة"); }}><input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني" className="input-field flex-1" /><button type="submit" className="souk-btn whitespace-nowrap">اشترك الآن <Check className="h-4 w-4" /></button></form></div>
      </section>
    </main>
  );
}
