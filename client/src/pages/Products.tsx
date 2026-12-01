import { useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { Filter, Search, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { categories, products } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";

export default function Products() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const [activeCategory, setActiveCategory] = useState(params.get("category") || "all");
  const [query, setQuery] = useState(params.get("q") || "");
  const { addItem } = useCart();

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = activeCategory === "all" || product.category === activeCategory;
      const searchMatch = !normalized || [product.nameAr, product.nameEn, product.nameCn, product.descriptionAr].join(" ").toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, query]);

  return (
    <main className="paper-grid min-h-screen py-12 md:py-16">
      <div className="container">
        <div className="mb-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div><span className="eyebrow">دار الضيافة · المجموعة</span><h1 className="section-title mt-4">كل ما يجعل المجلس أدفأ</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#6e756f]">تسوق حلوياتنا، أواني الشاي، خلطات التوابل وهدايا الضيافة — بالعربية أو الإنجليزية أو الصينية.</p></div>
          <div className="relative w-full lg:max-w-sm"><Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7d8179]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث بالعربية أو English أو 中文" aria-label="بحث المنتجات" className="input-field pr-11" /></div>
        </div>

        <div className="mb-9 flex flex-wrap items-center gap-2 border-y border-[#e7dece] py-4"><Filter className="ml-2 h-4 w-4 text-[#0f6b52]" />{categories.map((category) => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeCategory === category.id ? "bg-[#12253a] text-[#e8c36b]" : "bg-[#fffdf9] text-[#52606b] hover:bg-[#e9f2ee] hover:text-[#0f6b52]"}`}>{category.nameAr}<span className="mr-2 text-[10px] opacity-60">{category.nameEn}</span></button>)}</div>

        <div className="mb-5 flex items-center justify-between"><p className="text-sm text-[#7d8179]">عرض <span className="font-bold text-[#12253a]">{filteredProducts.length}</span> منتجات</p>{query && <button className="text-sm font-semibold text-[#0f6b52]" onClick={() => setQuery("")}>مسح البحث</button>}</div>

        {filteredProducts.length > 0 ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filteredProducts.map((product) => <article key={product.id} className="souk-card group"><Link href={`/product/${product.id}`}><div className="relative aspect-[4/4.5] overflow-hidden bg-[#eee7dc]"><img src={product.image} alt={product.nameAr} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />{product.badge && <span className="absolute right-4 top-4 rounded-full bg-[#12253a] px-3 py-1.5 text-xs font-bold text-[#e8c36b]">{product.badge}</span>}</div></Link><div className="p-5"><Link href={`/product/${product.id}`}><h2 className="line-clamp-1 text-base font-bold text-[#12253a] hover:text-[#0f6b52]">{product.nameAr}</h2></Link><p className="english-display mt-1 text-sm text-[#7d8179]">{product.nameEn}</p><p className="mt-2 text-xs text-[#6e756f]">{product.nameCn}</p><div className="mt-3 flex items-center gap-1 text-xs text-[#7d8179]"><Star className="h-3.5 w-3.5 fill-[#c99a3a] text-[#c99a3a]" /><span className="font-semibold text-[#12253a]">{product.rating}</span><span>({product.reviews})</span></div><div className="mt-4 flex items-center justify-between border-t border-[#e7dece] pt-4"><div><span className="text-lg font-bold text-[#0f6b52]">{product.price}</span><span className="mr-1 text-xs text-[#7d8179]">{product.currency}</span>{product.originalPrice && <span className="mr-2 text-xs text-[#a8a39b] line-through">{product.originalPrice}</span>}</div><button onClick={() => { addItem(product); toast.success("تمت إضافة المنتج إلى السلة"); }} className="flex items-center gap-2 rounded-lg bg-[#e9f2ee] px-3 py-2 text-xs font-bold text-[#0f6b52] transition hover:bg-[#c99a3a] hover:text-[#12253a]"><ShoppingBag className="h-3.5 w-3.5" /> أضف</button></div></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-[#cfc4b4] bg-[#fffdf9] py-20 text-center"><Search className="mx-auto h-10 w-10 text-[#c99a3a]" /><h2 className="mt-5 text-xl font-bold text-[#12253a]">لم نجد ما تبحث عنه</h2><p className="mt-2 text-sm text-[#7d8179]">جرّب كلمة أخرى أو تصفح كل المجموعة.</p><button onClick={() => { setQuery(""); setActiveCategory("all"); }} className="souk-btn mt-6">عرض كل المنتجات</button></div>}
      </div>
    </main>
  );
}
