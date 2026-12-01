/**
 * Products Page - Spice Souk Aesthetic
 * Masonry-style grid with category filtering
 */

import { useState, useMemo } from "react";
import { Link, useSearch } from "wouter";
import { products, categories } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag, Star, Filter } from "lucide-react";
import { toast } from "sonner";

export default function Products() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const initialCategory = params.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const { addItem } = useCart();

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    toast.success(`تمت إضافة "${product.nameAr}" إلى السلة`);
  };

  return (
    <div className="min-h-screen linen-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#2C1810] mb-3">جميع المنتجات</h1>
          <p className="text-[#8B6B4A] text-lg">
            اكتشف مجموعتنا الكاملة من الحلويات والشاي وأطقم الشاي الفاخرة
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-10 flex items-center gap-3 flex-wrap">
          <Filter className="w-5 h-5 text-[#7A4419]" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                activeCategory === cat.id
                  ? "bg-[#E8A838] text-[#2C1810] shadow-md"
                  : "bg-white text-[#7A4419] border border-[#E8DDD0] hover:border-[#E8A838]"
              }`}
            >
              {cat.nameAr}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="souk-card group">
              <Link href={`/product/${product.id}`}>
                <div className="relative overflow-hidden cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.nameAr}
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 right-3 bg-[#E8A838] text-[#2C1810] text-xs font-bold px-3 py-1.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="absolute top-3 left-3 bg-[#C0392B] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      خصم {Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-5">
                <Link href={`/product/${product.id}`}>
                  <h3 className="font-bold text-[#2C1810] text-lg mb-1 hover:text-[#7A4419] transition cursor-pointer line-clamp-1">
                    {product.nameAr}
                  </h3>
                </Link>
                <p className="text-sm text-[#8B6B4A] mb-2">{product.nameEn}</p>

                {product.origin && (
                  <p className="text-xs text-[#4A7C59] mb-3">المنشأ: {product.origin}</p>
                )}

                <div className="flex items-center gap-1 mb-4">
                  <Star className="w-4 h-4 fill-[#E8A838] text-[#E8A838]" />
                  <span className="text-sm font-medium text-[#7A4419]">{product.rating}</span>
                  <span className="text-xs text-[#8B6B4A]">({product.reviews} تقييم)</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E8DDD0]">
                  <div>
                    <span className="text-xl font-bold text-[#7A4419]">{product.price}</span>
                    <span className="text-sm text-[#8B6B4A] mr-1">{product.currency}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#999] line-through mr-2">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex items-center gap-2 bg-[#E8A838] hover:bg-[#D4952F] text-[#2C1810] font-medium px-4 py-2 rounded-lg transition text-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    أضف للسلة
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-[#8B6B4A]">لا توجد منتجات في هذه الفئة حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
}
