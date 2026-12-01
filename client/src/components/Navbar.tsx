import { Link, useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/products", label: "المجموعة" },
    { href: "/products?category=sweets", label: "الحلويات" },
    { href: "/products?category=tea-sets", label: "أواني الشاي" },
    { href: "/about", label: "حكايتنا" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href.split("?")[0]);
  };

  return (
    <>
      <div className="bg-[#084b3b] px-4 py-2 text-center text-xs font-semibold text-[#f5e8c6]">
        شحن مجاني داخل الإمارات للطلبات فوق ٢٠٠ درهم · هدية ضيافة مع أول طلب
      </div>
      <header className="sticky top-0 z-50 border-b border-[#e7dece] bg-[#fffdf9]/95 shadow-[0_5px_24px_rgba(18,37,58,0.06)] backdrop-blur-md">
        <div className="container">
          <div className="flex h-[76px] items-center justify-between gap-4">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c99a3a] text-[#c99a3a]">
                  <span className="text-xl leading-none" aria-hidden="true">۞</span>
                </div>
                <div>
                  <div className="font-[Reem_Kufi] text-xl font-bold leading-none text-[#12253a]">دار الضيافة</div>
                  <div className="english-display mt-1 text-[10px] tracking-[0.18em] text-[#0f6b52]">DAR AL DIYAFA</div>
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className={`relative py-2 text-sm font-semibold transition-colors ${isActive(link.href) ? "text-[#0f6b52]" : "text-[#52606b] hover:text-[#0f6b52]"}`}>
                    {link.label}
                    {isActive(link.href) && <span className="absolute -bottom-2 right-0 h-0.5 w-5 bg-[#c99a3a]" />}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 text-[#12253a]">
              <Link href="/products" aria-label="البحث في المنتجات" className="hidden rounded-full p-2 transition hover:bg-[#f6f0e6] sm:block">
                <Search className="h-5 w-5" />
              </Link>
              <Link href="/cart" aria-label={`سلة التسوق، ${totalItems} منتجات`} className="relative rounded-full p-2 transition hover:bg-[#f6f0e6]">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c99a3a] px-1 text-[10px] font-bold text-[#12253a]">{totalItems}</span>}
              </Link>
              <button className="rounded-full p-2 hover:bg-[#f6f0e6] lg:hidden" onClick={() => setMobileOpen((open) => !open)} aria-label="فتح القائمة">
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          {mobileOpen && (
            <nav className="border-t border-[#e7dece] py-4 lg:hidden" aria-label="التنقل المحمول">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                    <span className={`block rounded-lg px-3 py-3 text-sm font-semibold ${isActive(link.href) ? "bg-[#eef5f1] text-[#0f6b52]" : "text-[#52606b]"}`}>{link.label}</span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
