import { Link, useParams } from "wouter";
import { ArrowLeft, Heart, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { toast } from "sonner";
import { products } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((item) => item.id === id);
  const { addItem } = useCart();

  if (!product) return <main className="flex min-h-[60vh] items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold text-[#12253a]">المنتج غير موجود</h1><Link href="/products" className="souk-btn mt-6">العودة للمجموعة</Link></div></main>;

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const addToCart = () => { addItem(product); toast.success("تمت إضافة المنتج إلى السلة"); };

  return (
    <main className="paper-grid min-h-screen py-10 md:py-16">
      <div className="container">
        <div className="mb-8 flex items-center gap-2 text-sm text-[#7d8179]"><Link href="/products" className="hover:text-[#0f6b52]">المجموعة</Link><span>/</span><span className="text-[#12253a]">{product.nameAr}</span></div>
        <div className="grid gap-10 rounded-2xl border border-[#e7dece] bg-[#fffdf9] p-4 shadow-[0_14px_40px_rgba(18,37,58,0.06)] md:grid-cols-2 md:p-7">
          <div className="relative overflow-hidden rounded-xl bg-[#eee7dc]"><img src={product.image} alt={product.nameAr} className="aspect-[4/4.5] h-full w-full object-cover" /><button aria-label="إضافة للمفضلة" className="absolute left-4 top-4 rounded-full bg-white/90 p-3 text-[#12253a] shadow-sm"><Heart className="h-5 w-5" /></button>{product.badge && <span className="absolute right-4 top-4 rounded-full bg-[#12253a] px-4 py-2 text-xs font-bold text-[#e8c36b]">{product.badge}</span>}</div>
          <div className="flex flex-col justify-center p-2 text-right md:p-6"><span className="eyebrow">اختيار دار الضيافة</span><h1 className="mt-4 text-3xl text-[#12253a] sm:text-4xl">{product.nameAr}</h1><p className="english-display mt-2 text-lg text-[#7d8179]">{product.nameEn}</p><div className="mt-5 flex items-center gap-2 text-sm"><div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className={`h-4 w-4 ${index < Math.round(product.rating) ? "fill-[#c99a3a] text-[#c99a3a]" : "text-[#d8d0c3]"}`} />)}</div><span className="font-bold text-[#12253a]">{product.rating}</span><span className="text-[#7d8179]">({product.reviews} تقييم)</span></div><div className="mt-6 flex items-baseline gap-2"><span className="text-3xl font-bold text-[#0f6b52]">{product.price}</span><span className="text-sm text-[#7d8179]">{product.currency}</span>{product.originalPrice && <span className="mr-2 text-base text-[#a8a39b] line-through">{product.originalPrice}</span>}</div><p className="mt-6 text-base leading-8 text-[#52606b]">{product.descriptionAr}</p><div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-lg bg-[#f6f0e6] p-3"><div className="text-xs text-[#7d8179]">المنشأ</div><div className="mt-1 font-bold text-[#12253a]">{product.origin || "الخليج"}</div></div><div className="rounded-lg bg-[#f6f0e6] p-3"><div className="text-xs text-[#7d8179]">الوزن</div><div className="mt-1 font-bold text-[#12253a]">{product.weight || "قطعة واحدة"}</div></div></div><button onClick={addToCart} className="souk-btn mt-7 w-full py-4 text-base"><ShoppingBag className="h-5 w-5" /> أضف إلى سلة الضيافة</button><div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#e7dece] pt-6 text-center text-xs text-[#7d8179]"><div><Truck className="mx-auto mb-2 h-5 w-5 text-[#0f6b52]" />توصيل آمن</div><div><ShieldCheck className="mx-auto mb-2 h-5 w-5 text-[#0f6b52]" />جودة موثوقة</div><div><RotateCcw className="mx-auto mb-2 h-5 w-5 text-[#0f6b52]" />استبدال سهل</div></div></div>
        </div>
        {related.length > 0 && <section className="mt-20"><div className="mb-7 flex items-end justify-between"><div><span className="eyebrow">قد يعجبك أيضاً</span><h2 className="section-title mt-4 text-2xl">تكمل ضيافتك</h2></div><Link href="/products" className="text-sm font-bold text-[#0f6b52]">كل المنتجات <ArrowLeft className="mr-1 inline h-4 w-4" /></Link></div><div className="grid gap-5 sm:grid-cols-3">{related.map((item) => <Link key={item.id} href={`/product/${item.id}`} className="souk-card group"><img src={item.image} alt={item.nameAr} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /><div className="p-4"><h3 className="font-bold text-[#12253a]">{item.nameAr}</h3><p className="english-display mt-1 text-sm text-[#7d8179]">{item.nameEn}</p><div className="mt-3 font-bold text-[#0f6b52]">{item.price} {item.currency}</div></div></Link>)}</div></section>}
      </div>
    </main>
  );
}
