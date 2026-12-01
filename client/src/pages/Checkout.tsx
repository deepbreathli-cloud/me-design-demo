/**
 * Checkout Page - Spice Souk Aesthetic
 * Order form with shipping and payment details
 */

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingCost = totalPrice >= 200 ? 0 : 25;
  const finalTotal = totalPrice + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
    toast.success("تم تأكيد طلبك بنجاح!");
  };

  if (items.length === 0 && !orderPlaced) {
    setLocation("/cart");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen linen-bg flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="w-20 h-20 text-[#4A7C59] mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-[#2C1810] mb-3">تم تأكيد الطلب!</h2>
          <p className="text-[#8B6B4A] mb-2">شكراً لتسوقك معنا</p>
          <p className="text-sm text-[#8B6B4A] mb-8">
            سيتم إرسال تفاصيل الطلب إلى بريدك الإلكتروني. رقم الطلب: #KD-{Math.floor(Math.random() * 9000 + 1000)}
          </p>
          <Link href="/">
            <button className="souk-btn px-8 py-3">العودة للرئيسية</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen linen-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#8B6B4A] mb-8">
          <Link href="/cart" className="hover:text-[#7A4419] transition">السلة</Link>
          <ArrowRight className="w-3 h-3 rotate-180" />
          <span className="text-[#2C1810] font-medium">إتمام الشراء</span>
        </nav>

        <h1 className="text-3xl font-bold text-[#2C1810] mb-8">إتمام الشراء</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Fields */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Info */}
              <div className="bg-white rounded-lg border border-[#E8DDD0] p-6">
                <h3 className="text-xl font-bold text-[#2C1810] mb-6">معلومات الشحن</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">الاسم الأول</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="أدخل اسمك الأول"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">اسم العائلة</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="أدخل اسم العائلة"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">رقم الهاتف</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="+971 XX XXX XXXX"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">العنوان</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="الشارع، المبنى، الشقة"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">المدينة</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="دبي"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#7A4419] mb-2">الرمز البريدي</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
                      placeholder="00000"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-lg border border-[#E8DDD0] p-6">
                <h3 className="text-xl font-bold text-[#2C1810] mb-6">طريقة الدفع</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-[#E8DDD0] rounded-lg cursor-pointer hover:border-[#E8A838] transition">
                    <input type="radio" name="payment" value="cod" defaultChecked className="accent-[#E8A838]" />
                    <span className="font-medium text-[#2C1810]">الدفع عند الاستلام</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-[#E8DDD0] rounded-lg cursor-pointer hover:border-[#E8A838] transition">
                    <input type="radio" name="payment" value="card" className="accent-[#E8A838]" />
                    <span className="font-medium text-[#2C1810]">بطاقة ائتمان / خصم</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-[#E8DDD0] rounded-lg cursor-pointer hover:border-[#E8A838] transition">
                    <input type="radio" name="payment" value="apple" className="accent-[#E8A838]" />
                    <span className="font-medium text-[#2C1810]">Apple Pay</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-[#E8DDD0] p-6 sticky top-24">
                <h3 className="text-xl font-bold text-[#2C1810] mb-6">ملخص الطلب</h3>

                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.nameAr}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#2C1810] truncate">
                          {item.product.nameAr}
                        </p>
                        <p className="text-xs text-[#8B6B4A]">x{item.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#7A4419]">
                        {item.product.price * item.quantity} AED
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-[#E8DDD0] pt-4">
                  <div className="flex justify-between text-[#8B6B4A]">
                    <span>المجموع الفرعي</span>
                    <span>{totalPrice} AED</span>
                  </div>
                  <div className="flex justify-between text-[#8B6B4A]">
                    <span>الشحن</span>
                    <span className={shippingCost === 0 ? "text-[#4A7C59]" : ""}>
                      {shippingCost === 0 ? "مجاني" : `${shippingCost} AED`}
                    </span>
                  </div>
                  <div className="border-t border-[#E8DDD0] pt-3 flex justify-between">
                    <span className="font-bold text-[#2C1810] text-lg">الإجمالي</span>
                    <span className="font-bold text-[#7A4419] text-lg">{finalTotal} AED</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="souk-btn w-full py-4 text-lg mt-6 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  تأكيد الطلب
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
