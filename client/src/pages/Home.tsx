/**
 * Middle East Web Design Skill Demo - Home Page
 * 
 * This page showcases two complete examples of Middle Eastern web design:
 * 1. Luxury Gulf Real Estate - Modern luxury palette with minimalist design
 * 2. Arabic Restaurant - Traditional elegance with ornate cultural elements
 * 
 * Both examples demonstrate:
 * - RTL (Right-to-Left) layout implementation
 * - Arabic typography with Reem Kufi (headings) and IBM Plex Sans Arabic (body)
 * - Culturally appropriate color palettes
 * - Arabesque patterns and Islamic design elements
 * - Proper text alignment and directional icons
 */

import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-right" style={{ direction: "rtl" }}>
      {/* Header */}
      <header className="border-b-4 border-[#D4AF37] bg-gradient-to-l from-[#2A2A3B] to-[#1E2640] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 
            className="text-5xl md:text-6xl font-bold mb-4 text-[#D4AF37]"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            مهارة تصميم الشرق الأوسط
          </h1>
          <p className="text-xl text-[#F3EAC0] mb-2">
            Middle East Web Design Skill Demonstration
          </p>
          <p className="text-lg text-[#D4AF37]">
            استكشف أمثلة حقيقية لتصميم ويب احترافي موجه للسوق الخليجي
          </p>
        </div>
      </header>

      {/* Introduction */}
      <section className="py-16 bg-[#F9F7F4]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 
            className="text-3xl font-bold text-[#2A2A3B] mb-8 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            ما الذي يميز التصميم في الشرق الأوسط؟
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg border-r-4 border-[#D4AF37] shadow-md">
              <h3 className="text-xl font-bold text-[#D4AF37] mb-4">التخطيط من اليمين إلى اليسار (RTL)</h3>
              <p className="text-[#333] leading-relaxed">
                جميع العناصر معكوسة: الشعار على اليمين، النص محاذى لليمين، والأيقونات الاتجاهية معكوسة. 
                هذا يخلق تجربة طبيعية للمستخدمين الناطقين بالعربية.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg border-r-4 border-[#008751] shadow-md">
              <h3 className="text-xl font-bold text-[#008751] mb-4">الخطوط العربية المتخصصة</h3>
              <p className="text-[#333] leading-relaxed">
                استخدام Reem Kufi للعناوين (أسلوب تقليدي أنيق) و IBM Plex Sans Arabic للنصوص (وضوح عالي). 
                حجم الخط أكبر بـ 2-4 بكسل من النصوص اللاتينية للقراءة الأفضل.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg border-r-4 border-[#1E2640] shadow-md">
              <h3 className="text-xl font-bold text-[#1E2640] mb-4">الألوان الثقافية</h3>
              <p className="text-[#333] leading-relaxed">
                الذهب (#D4AF37) يرمز للثروة والفخامة، الأزرق الملكي (#1E2640) للحماية والروحانية، 
                الأخضر الزمردي (#008751) للجنة والطبيعة. كل لون له معنى عميق.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg border-r-4 border-[#E2725B] shadow-md">
              <h3 className="text-xl font-bold text-[#E2725B] mb-4">الأنماط الزخرفية</h3>
              <p className="text-[#333] leading-relaxed">
                استخدام الأنماط الهندسية الإسلامية (الأرابيسك) والشاشات المخرومة (المشربية) 
                تضيف عمقاً ثقافياً وتعكس الفن الإسلامي التقليدي.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Sites */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-16 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            الأمثلة العملية
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Demo 1: Real Estate */}
            <div className="bg-gradient-to-b from-[#F9F7F4] to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="h-64 bg-gradient-to-l from-[#D4AF37] to-[#2A2A3B] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏛️</div>
                  <h3 
                    className="text-3xl font-bold text-[#F3EAC0]"
                    style={{ fontFamily: "'Reem Kufi', serif" }}
                  >
                    العقارات الفاخرة
                  </h3>
                </div>
              </div>
              
              <div className="p-8">
                <h4 className="text-2xl font-bold text-[#2A2A3B] mb-4">
                  موقع عقارات فاخرة - الخليج
                </h4>
                
                <div className="space-y-3 mb-6 text-[#333]">
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold">✓</span>
                    <span>تخطيط RTL كامل مع شعار على اليمين</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold">✓</span>
                    <span>لوحة ألوان الفخامة الحديثة: ذهب وأزرق عميق</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold">✓</span>
                    <span>خطوط Reem Kufi و IBM Plex Sans Arabic</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold">✓</span>
                    <span>شبكة عقارات مع تفاصيل ثنائية اللغة</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold">✓</span>
                    <span>صور بطولة عالية الجودة وتصميم حديث</span>
                  </div>
                </div>
                
                <Link href="/real-estate">
                  <Button className="w-full bg-[#D4AF37] text-[#2A2A3B] hover:bg-[#E5C100] font-bold py-3 text-lg">
                    عرض الموقع
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Demo 2: Restaurant */}
            <div className="bg-gradient-to-b from-[#F9F7F4] to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="h-64 bg-gradient-to-l from-[#1E2640] to-[#008751] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🍽️</div>
                  <h3 
                    className="text-3xl font-bold text-[#D4AF37]"
                    style={{ fontFamily: "'Reem Kufi', serif" }}
                  >
                    مطعم الخليج
                  </h3>
                </div>
              </div>
              
              <div className="p-8">
                <h4 className="text-2xl font-bold text-[#2A2A3B] mb-4">
                  موقع مطعم عربي فاخر
                </h4>
                
                <div className="space-y-3 mb-6 text-[#333]">
                  <div className="flex items-start gap-3">
                    <span className="text-[#008751] font-bold">✓</span>
                    <span>تخطيط RTL مع نص محاذى لليمين</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#008751] font-bold">✓</span>
                    <span>لوحة ألوان تقليدية: أزرق ملكي وذهب وأخضر</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#008751] font-bold">✓</span>
                    <span>خطوط عربية أنيقة مع تأثير تقليدي</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#008751] font-bold">✓</span>
                    <span>قائمة طعام ثنائية اللغة مع أسعار</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[#008751] font-bold">✓</span>
                    <span>أجواء فاخرة مع عناصر ديكور إسلامية</span>
                  </div>
                </div>
                
                <Link href="/restaurant">
                  <Button className="w-full bg-[#008751] text-white hover:bg-[#006b42] font-bold py-3 text-lg">
                    عرض الموقع
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-[#F9F7F4]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-12 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            المميزات الرئيسية للمهارة
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "تخطيط RTL كامل",
                desc: "جميع العناصر معكوسة بشكل صحيح: الشعار على اليمين، النص محاذى لليمين، والأيقونات الاتجاهية معكوسة",
                color: "#D4AF37",
              },
              {
                title: "خطوط عربية متخصصة",
                desc: "Reem Kufi للعناوين (أسلوب تقليدي)، IBM Plex Sans Arabic للنصوص (وضوح عالي)، مع حجم خط محسّن",
                color: "#008751",
              },
              {
                title: "ألوان ثقافية",
                desc: "استخدام الألوان ذات المعنى الثقافي: ذهب (فخامة)، أزرق (روحانية)، أخضر (جنة)، بيج (صحراء)",
                color: "#1E2640",
              },
              {
                title: "تصميم ثنائي اللغة",
                desc: "دعم كامل للعربية والإنجليزية مع محاذاة صحيحة لكل لغة",
                color: "#E2725B",
              },
              {
                title: "عناصر ديكور إسلامية",
                desc: "أنماط هندسية (أرابيسك)، شاشات مخرومة (مشربية)، وتفاصيل معمارية تقليدية",
                color: "#9DB7DD",
              },
              {
                title: "صور عالية الجودة",
                desc: "صور مولدة بذكاء تعكس الفخامة والثقافة المحلية، مع إضاءة دافئة وألوان غنية",
                color: "#DC9750",
              },
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition border-t-4"
                style={{ borderTopColor: feature.color }}
              >
                <h3 
                  className="text-xl font-bold mb-3"
                  style={{ color: feature.color }}
                >
                  {feature.title}
                </h3>
                <p className="text-[#333] leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-12 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            التفاصيل التقنية
          </h2>
          
          <div className="bg-[#F9F7F4] p-8 rounded-lg">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#D4AF37] mb-3">CSS RTL</h3>
                <p className="text-[#333] leading-relaxed">
                  تم استخدام <code className="bg-white px-2 py-1 rounded">direction: rtl;</code> و 
                  <code className="bg-white px-2 py-1 rounded">text-align: right;</code> على عنصر HTML 
                  لضمان انعكاس كامل التخطيط.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#008751] mb-3">الخطوط من Google Fonts</h3>
                <p className="text-[#333] leading-relaxed">
                  تم تحميل الخطوط العربية مباشرة من Google Fonts:
                  <br />• IBM Plex Sans Arabic (نصوص منتظمة)
                  <br />• Reem Kufi (عناوين تقليدية)
                  <br />• Playfair Display (عناوين إنجليزية فاخرة)
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#1E2640] mb-3">لوحة الألوان</h3>
                <p className="text-[#333] leading-relaxed">
                  تم تطبيق لوحات ألوان مختلفة لكل موقع:
                  <br />• العقارات: ذهب + أزرق عميق + بيج (فخامة حديثة)
                  <br />• المطعم: أزرق ملكي + ذهب + أخضر زمردي (تقليد أنيق)
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#E2725B] mb-3">الصور المولدة</h3>
                <p className="text-[#333] leading-relaxed">
                  تم استخدام أداة توليد الصور بالذكاء الاصطناعي لإنشاء صور بطولة عالية الجودة 
                  تعكس الفخامة والثقافة المحلية بدقة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2A2A3B] text-[#F3EAC0] py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 
            className="text-2xl font-bold text-[#D4AF37] mb-4"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            مهارة تصميم الشرق الأوسط
          </h3>
          <p className="mb-4">
            مهارة متخصصة لتصميم مواقع ويب احترافية موجهة للسوق الخليجي والعربي
          </p>
          <p className="text-sm text-[#999]">
            © 2026 - جميع الحقوق محفوظة | تم التطوير باستخدام React + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
