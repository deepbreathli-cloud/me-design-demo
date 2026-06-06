/**
 * Navbar - Spice Souk Aesthetic
 * RTL navigation with cart indicator
 */

import { Link, useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/products", label: "المنتجات" },
    { href: "/products?category=sweets", label: "الحلويات" },
    { href: "/products?category=tea-sets", label: "أطقم الشاي" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href.split("?")[0]);
  };

  return (
    <nav className="bg-[#2C1810] sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <span className="text-2xl font-bold text-[#E8A838]" style={{ fontFamily: 'Reem Kufi, serif' }}>
                حلويات الخليج
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-sm font-medium transition ${
                    isActive(link.href)
                      ? "text-[#E8A838]"
                      : "text-[#F5EDE4] hover:text-[#E8A838]"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Cart + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <div className="relative cursor-pointer">
                <ShoppingBag className="w-6 h-6 text-[#F5EDE4] hover:text-[#E8A838] transition" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -left-2 w-5 h-5 bg-[#E8A838] text-[#2C1810] text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-[#F5EDE4]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-[#4A3020]">
            <div className="flex flex-col gap-3 pt-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2 text-sm font-medium transition ${
                      isActive(link.href)
                        ? "text-[#E8A838]"
                        : "text-[#F5EDE4] hover:text-[#E8A838]"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
