/**
 * Footer - Spice Souk Aesthetic
 * RTL footer with brand info and links
 */

import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#F5EDE4] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-[#E8A838] mb-4" style={{ fontFamily: 'Reem Kufi, serif' }}>
              حلويات الخليج
            </h3>
            <p className="text-[#C4A882] leading-relaxed mb-4 max-w-sm">
              نقدم أفخر الحلويات العربية التقليدية وأطقم الشاي الفاخرة المصنوعة يدوياً. 
              جودة استثنائية وأصالة في كل منتج.
            </p>
            <p className="text-sm text-[#8B6B4A]" style={{ fontFamily: 'DM Serif Display, serif' }}>
              Khaleej Delights - Premium Arabic Sweets & Tea
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-[#E8A838] mb-4">روابط سريعة</h4>
            <div className="space-y-3">
              <Link href="/products" className="block text-[#C4A882] hover:text-[#E8A838] transition text-sm">
                جميع المنتجات
              </Link>
              <Link href="/products?category=sweets" className="block text-[#C4A882] hover:text-[#E8A838] transition text-sm">
                الحلويات
              </Link>
              <Link href="/products?category=tea-sets" className="block text-[#C4A882] hover:text-[#E8A838] transition text-sm">
                أطقم الشاي
              </Link>
              <Link href="/products?category=spice-tea" className="block text-[#C4A882] hover:text-[#E8A838] transition text-sm">
                الشاي والتوابل
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-[#E8A838] mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-sm text-[#C4A882]">
              <p>دبي، الإمارات العربية المتحدة</p>
              <p dir="ltr" className="text-left">+971 4 XXX XXXX</p>
              <p dir="ltr" className="text-left">info@khaleej-delights.ae</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#4A3020] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#8B6B4A]">
            © 2024 حلويات الخليج. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-6 text-sm text-[#8B6B4A]">
            <span className="hover:text-[#E8A838] transition cursor-pointer">سياسة الخصوصية</span>
            <span className="hover:text-[#E8A838] transition cursor-pointer">الشروط والأحكام</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
