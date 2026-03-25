/**
 * Demo 2: Arabic Restaurant / Food Brand Homepage
 * 
 * Design Philosophy: Traditional Elegance with Modern Touch
 * - RTL Layout: Mirrored navigation, right-aligned content
 * - Color Palette: Royal Blue (#1E2640), Gold (#D4AF37), Emerald Green (#008751), Ivory (#F3EAC0)
 * - Typography: Reem Kufi for headings (calligraphic style), IBM Plex Sans Arabic for body
 * - Signature Elements: Arabesque patterns, ornate frames, warm lighting
 * - Cultural Context: Authentic Arabic dining experience
 */

import { Button } from "@/components/ui/button";
import { ChevronLeft, Clock, Users, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Restaurant() {
  const menu = [
    {
      category: "المقبلات",
      categoryEn: "Appetizers",
      items: [
        { name: "الحمص بالطحينة", nameEn: "Hummus Tahini", price: "35 AED" },
        { name: "الباذنجان المتبل", nameEn: "Baba Ghanoush", price: "40 AED" },
        { name: "الكبة النيئة", nameEn: "Kibbeh Nayye", price: "45 AED" },
      ],
    },
    {
      category: "الأطباق الرئيسية",
      categoryEn: "Main Courses",
      items: [
        { name: "الشاورما اللحم", nameEn: "Meat Shawarma", price: "65 AED" },
        { name: "الكبسة الخليجية", nameEn: "Gulf Kabsa", price: "75 AED" },
        { name: "الفراخ المشوية", nameEn: "Grilled Chicken", price: "70 AED" },
      ],
    },
    {
      category: "الحلويات",
      categoryEn: "Desserts",
      items: [
        { name: "أم علي", nameEn: "Om Ali", price: "25 AED" },
        { name: "الكنافة بالقشطة", nameEn: "Kunafa with Cream", price: "30 AED" },
        { name: "البقلاوة الذهبية", nameEn: "Golden Baklava", price: "28 AED" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-right" style={{ direction: "rtl" }}>
      {/* Navigation */}
      <nav className="border-b-2 border-[#D4AF37] bg-[#2A2A3B] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <button className="flex items-center gap-2 text-[#D4AF37] hover:opacity-80 transition">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">العودة</span>
            </button>
          </Link>
          <div 
            className="text-3xl font-bold text-[#D4AF37]"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            مطعم الخليج الفاخر
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[650px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/restaurant-hero-JNrWcGxKhkiwG8DNvrSwbP.webp"
          alt="Restaurant"
          className="w-full h-full object-cover"
        />
        
        {/* Ornate overlay frame */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/50 to-transparent" />
        
        {/* Decorative border */}
        <div className="absolute top-12 right-12 w-32 h-32 border-4 border-[#D4AF37] opacity-40" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <div className="max-w-3xl px-8">
            <h1 
              className="text-6xl md:text-7xl font-bold mb-6 text-[#D4AF37]"
              style={{ fontFamily: "'Reem Kufi', serif" }}
            >
              مطعم الخليج
            </h1>
            <p className="text-2xl text-[#F3EAC0] mb-4 leading-relaxed">
              تجربة طعام أصيلة في أجواء فاخرة
            </p>
            <p className="text-lg text-[#D4AF37] mb-8">
              الطعم الحقيقي للمطبخ العربي التقليدي
            </p>
            <Button 
              className="bg-[#D4AF37] text-[#2A2A3B] hover:bg-[#E5C100] font-bold px-10 py-4 text-lg"
            >
              احجز طاولتك
            </Button>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 bg-gradient-to-b from-white to-[#F9F7F4]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "ساعات العمل",
                desc: "من 12 ظهراً إلى 12 منتصف الليل",
              },
              {
                icon: MapPin,
                title: "الموقع",
                desc: "دبي مارينا، الإمارات العربية المتحدة",
              },
              {
                icon: Phone,
                title: "اتصل بنا",
                desc: "+971 4 XXX XXXX",
              },
            ].map((info, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-lg border-r-4 border-[#D4AF37] shadow-md hover:shadow-lg transition text-center"
              >
                <div className="flex justify-center mb-4">
                  <info.icon className="w-12 h-12 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-bold text-[#2A2A3B] mb-3">{info.title}</h3>
                <p className="text-[#666]">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-8 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            عن مطعمنا
          </h2>
          <div className="bg-[#F9F7F4] p-12 rounded-lg border-l-4 border-[#D4AF37]">
            <p className="text-lg text-[#333] leading-relaxed mb-6">
              يرحب بكم مطعم الخليج الفاخر، حيث نجمع بين أصالة المطبخ العربي التقليدي وفخامة التقديم الحديث. 
              كل طبق يُحضّر بعناية فائقة باستخدام أفضل المكونات المختارة من أسواق الخليج.
            </p>
            <p className="text-lg text-[#333] leading-relaxed">
              تتمتع مطاعمنا بأجواء فاخرة تعكس الفن الإسلامي التقليدي، مع تفاصيل معمارية دقيقة تحكي قصة الثقافة الخليجية العريقة.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-[#F9F7F4]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-16 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            القائمة
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {menu.map((section, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md">
                <h3 
                  className="text-2xl font-bold text-[#D4AF37] mb-8 text-center pb-4 border-b-2 border-[#D4AF37]"
                  style={{ fontFamily: "'Reem Kufi', serif" }}
                >
                  {section.category}
                </h3>
                
                <div className="space-y-6">
                  {section.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="pb-4 border-b border-[#E0DDE1]">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-[#D4AF37]">{item.price}</span>
                        <div>
                          <h4 className="font-bold text-[#2A2A3B]">{item.name}</h4>
                          <p className="text-sm text-[#999]">{item.nameEn}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-12 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            الأجواء الفاخرة
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#F9F7F4] p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-[#1E2640] mb-4">التصميم الداخلي</h3>
              <p className="text-[#333] leading-relaxed">
                تم تصميم المطعم بعناية فائقة ليعكس الفن الإسلامي الأصيل. الشاشات المخرومة (المشربية)، 
                والأرضيات الرخامية، والإضاءة الدافئة تخلق أجواءً تاريخية فاخرة.
              </p>
            </div>
            
            <div className="bg-[#F9F7F4] p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-[#1E2640] mb-4">الخدمة المميزة</h3>
              <p className="text-[#333] leading-relaxed">
                فريقنا المدرب بعناية يقدم خدمة شخصية استثنائية. كل ضيف يُعامل كأنه ملك، 
                مع اهتمام كامل بكل التفاصيل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-20 bg-[#1E2640] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold mb-6 text-[#D4AF37]"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            احجز تجربة فريدة
          </h2>
          <p className="text-lg text-[#F3EAC0] mb-8 leading-relaxed">
            اختبر طعم الخليج الأصيل في أجواء فاخرة لا تُنسى
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button className="bg-[#D4AF37] text-[#2A2A3B] hover:bg-[#E5C100] font-bold px-8 py-3">
              احجز الآن
            </Button>
            <Button 
              variant="outline"
              className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 font-bold px-8 py-3"
            >
              اتصل بنا
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2A2A3B] text-[#F3EAC0] py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <h4 className="font-bold text-[#D4AF37] mb-3">الموقع</h4>
              <p>دبي مارينا</p>
              <p>الإمارات العربية المتحدة</p>
            </div>
            <div className="text-center">
              <h4 className="font-bold text-[#D4AF37] mb-3">ساعات العمل</h4>
              <p>12:00 ظهراً - 12:00 منتصف الليل</p>
              <p>مفتوح 7 أيام في الأسبوع</p>
            </div>
            <div className="text-center">
              <h4 className="font-bold text-[#D4AF37] mb-3">تواصل معنا</h4>
              <p>+971 4 XXX XXXX</p>
              <p>info@khaleejtaste.ae</p>
            </div>
          </div>
          <div className="border-t border-[#1E2640] pt-8 text-center">
            <p>© 2026 مطعم الخليج - جميع الحقوق محفوظة</p>
            <p className="text-sm text-[#999] mt-2">تصميم يعكس أصالة المطبخ العربي</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
