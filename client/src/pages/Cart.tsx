/**
 * Cart Page - Spice Souk Aesthetic
 * Shopping cart with quantity management and checkout link
 */

import { Link } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen linen-bg flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-[#E8DDD0] mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-[#2C1810] mb-3">سلة التسوق فارغة</h2>
          <p className="text-[#8B6B4A] mb-8">لم تقم بإضافة أي منتجات بعد</p>
          <Link href="/products">
            <button className="souk-btn px-8 py-3">تصفح المنتجات</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen linen-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#2C1810]">سلة التسوق</h1>
            <p className="text-[#8B6B4A] mt-1">{totalItems} منتج في السلة</p>
          </div>
          <button
            onClick={() => {
              clearCart();
              toast.info("تم إفراغ السلة");
            }}
            className="text-sm text-[#C0392B] hover:text-[#E74C3C] transition font-medium"
          >
            إفراغ السلة
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-lg border border-[#E8DDD0] p-4 flex gap-4"
              >
                <Link href={`/product/${item.product.id}`}>
                  <img
                    src={item.product.image}
                    alt={item.product.nameAr}
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg cursor-pointer"
                  />
                </Link>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link href={`/product/${item.product.id}`}>
                        <h3 className="font-bold text-[#2C1810] hover:text-[#7A4419] transition cursor-pointer">
                          {item.product.nameAr}
                        </h3>
                      </Link>
                      <p className="text-sm text-[#8B6B4A]">{item.product.nameEn}</p>
                      {item.product.weight && (
                        <p className="text-xs text-[#8B6B4A] mt-1">{item.product.weight}</p>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        removeItem(item.product.id);
                        toast.info(`تم حذف "${item.product.nameAr}" من السلة`);
                      }}
                      className="text-[#C0392B] hover:text-[#E74C3C] transition p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-[#F5EDE4] rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#E8DDD0] rounded-r-lg transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-semibold text-[#2C1810]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#E8DDD0] rounded-l-lg transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-left">
                      <span className="text-lg font-bold text-[#7A4419]">
                        {item.product.price * item.quantity}
                      </span>
                      <span className="text-sm text-[#8B6B4A] mr-1">{item.product.currency}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-[#E8DDD0] p-6 sticky top-24">
              <h3 className="text-xl font-bold text-[#2C1810] mb-6">ملخص الطلب</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-[#8B6B4A]">
                  <span>المجموع الفرعي</span>
                  <span>{totalPrice} AED</span>
                </div>
                <div className="flex justify-between text-[#8B6B4A]">
                  <span>الشحن</span>
                  <span className="text-[#4A7C59]">
                    {totalPrice >= 200 ? "مجاني" : "25 AED"}
                  </span>
                </div>
                <div className="border-t border-[#E8DDD0] pt-3 flex justify-between">
                  <span className="font-bold text-[#2C1810] text-lg">الإجمالي</span>
                  <span className="font-bold text-[#7A4419] text-lg">
                    {totalPrice >= 200 ? totalPrice : totalPrice + 25} AED
                  </span>
                </div>
              </div>

              {totalPrice < 200 && (
                <p className="text-xs text-[#4A7C59] bg-[#4A7C59]/10 p-3 rounded-lg mb-4">
                  أضف منتجات بقيمة {200 - totalPrice} درهم للحصول على شحن مجاني
                </p>
              )}

              <Link href="/checkout">
                <button className="souk-btn w-full py-4 text-lg flex items-center justify-center gap-2">
                  إتمام الشراء
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
              </Link>

              <Link href="/products">
                <p className="text-center text-sm text-[#7A4419] hover:text-[#E8A838] transition mt-4 cursor-pointer">
                  متابعة التسوق
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
