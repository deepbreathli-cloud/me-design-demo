/**
 * Product Detail Page - Spice Souk Aesthetic
 * Full product view with add to cart functionality
 */

import { useParams, Link } from "wouter";
import { products } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag, Star, ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen linen-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#2C1810] mb-4">المنتج غير موجود</h2>
          <Link href="/products">
            <button className="souk-btn">العودة للمنتجات</button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`تمت إضافة "${product.nameAr}" إلى السلة`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen linen-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#8B6B4A] mb-8">
          <Link href="/" className="hover:text-[#7A4419] transition">الرئيسية</Link>
          <ArrowRight className="w-3 h-3 rotate-180" />
          <Link href="/products" className="hover:text-[#7A4419] transition">المنتجات</Link>
          <ArrowRight className="w-3 h-3 rotate-180" />
          <span className="text-[#2C1810] font-medium">{product.nameAr}</span>
        </nav>

        {/* Product Content */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden bg-white shadow-sm">
            <img
              src={product.image}
              alt={product.nameAr}
              className="w-full h-[500px] object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 right-4 bg-[#E8A838] text-[#2C1810] text-sm font-bold px-4 py-2 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-[#2C1810] mb-2">
              {product.nameAr}
            </h1>
            <p className="text-lg text-[#8B6B4A] mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
              {product.nameEn}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-[#E8A838] text-[#E8A838]"
                        : "text-[#E8DDD0]"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-[#7A4419]">{product.rating}</span>
              <span className="text-sm text-[#8B6B4A]">({product.reviews} تقييم)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-[#7A4419]">{product.price}</span>
              <span className="text-lg text-[#8B6B4A]">{product.currency}</span>
              {product.originalPrice && (
                <span className="text-xl text-[#999] line-through">
                  {product.originalPrice} {product.currency}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-[#4A3020] leading-relaxed mb-6 text-lg">
              {product.descriptionAr}
            </p>

            {/* Meta */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {product.weight && (
                <div className="bg-white p-3 rounded-lg border border-[#E8DDD0]">
                  <span className="text-xs text-[#8B6B4A]">الوزن</span>
                  <p className="font-semibold text-[#2C1810]">{product.weight}</p>
                </div>
              )}
              {product.origin && (
                <div className="bg-white p-3 rounded-lg border border-[#E8DDD0]">
                  <span className="text-xs text-[#8B6B4A]">المنشأ</span>
                  <p className="font-semibold text-[#2C1810]">{product.origin}</p>
                </div>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="souk-btn w-full py-4 text-lg flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-5 h-5" />
              أضف إلى السلة
            </button>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#E8DDD0]">
              <div className="text-center">
                <Truck className="w-6 h-6 text-[#4A7C59] mx-auto mb-2" />
                <span className="text-xs text-[#8B6B4A]">شحن سريع</span>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 text-[#4A7C59] mx-auto mb-2" />
                <span className="text-xs text-[#8B6B4A]">ضمان الجودة</span>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 text-[#4A7C59] mx-auto mb-2" />
                <span className="text-xs text-[#8B6B4A]">إرجاع مجاني</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-[#2C1810] mb-6">منتجات مشابهة</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <Link key={rp.id} href={`/product/${rp.id}`}>
                  <div className="souk-card group cursor-pointer">
                    <div className="relative overflow-hidden">
                      <img
                        src={rp.image}
                        alt={rp.nameAr}
                        className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[#2C1810] mb-1 line-clamp-1">{rp.nameAr}</h3>
                      <p className="text-sm text-[#8B6B4A] mb-2">{rp.nameEn}</p>
                      <span className="text-lg font-bold text-[#7A4419]">
                        {rp.price} {rp.currency}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
