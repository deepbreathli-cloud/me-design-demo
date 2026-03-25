/**
 * Demo 1: Luxury Gulf Real Estate Landing Page
 * 
 * Design Philosophy: Modern Gulf Luxury
 * - RTL Layout: Navigation mirrored, logo on right
 * - Color Palette: Gold (#D4AF37), Deep Navy (#2A2A3B), Sand (#DC9750), Ivory (#F3EAC0)
 * - Typography: Reem Kufi for headings (traditional elegance), IBM Plex Sans Arabic for body
 * - Signature Elements: Arabesque patterns, gold accents, minimalist layout
 * - Cultural Context: Targets Gulf market (UAE, Saudi Arabia, Qatar)
 */

import { Button } from "@/components/ui/button";
import { ChevronLeft, MapPin, Home, Users, Award } from "lucide-react";
import { Link } from "wouter";

export default function RealEstate() {
  const properties = [
    {
      id: 1,
      name: "فيلا الخليج الفاخرة",
      nameEn: "Gulf Luxury Villa",
      location: "دبي، الإمارات العربية المتحدة",
      locationEn: "Dubai, UAE",
      price: "15,000,000 AED",
      beds: 5,
      baths: 6,
      area: "8,500 sqm",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/luxury-real-estate-hero-cq7sAkzfG3zwXUZCZQRryR.webp",
    },
    {
      id: 2,
      name: "برج سكني فاخر",
      nameEn: "Premium Tower Residence",
      location: "أبو ظبي، الإمارات العربية المتحدة",
      locationEn: "Abu Dhabi, UAE",
      price: "8,500,000 AED",
      beds: 4,
      baths: 5,
      area: "5,200 sqm",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/luxury-real-estate-hero-cq7sAkzfG3zwXUZCZQRryR.webp",
    },
    {
      id: 3,
      name: "قصر خاص على الشاطئ",
      nameEn: "Beachfront Palace",
      location: "الدوحة، قطر",
      locationEn: "Doha, Qatar",
      price: "22,000,000 QAR",
      beds: 6,
      baths: 7,
      area: "12,000 sqm",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/luxury-real-estate-hero-cq7sAkzfG3zwXUZCZQRryR.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-right">
      {/* Navigation */}
      <nav className="border-b border-[#E0DDE1] bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <button className="flex items-center gap-2 text-[#D4AF37] hover:opacity-80 transition">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">العودة</span>
            </button>
          </Link>
          <div className="text-2xl font-bold text-[#D4AF37]" style={{ fontFamily: "'Reem Kufi', serif" }}>
            العقارات الفاخرة
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/luxury-real-estate-hero-cq7sAkzfG3zwXUZCZQRryR.webp"
          alt="Luxury Villa"
          className="w-full h-full object-cover"
        />
        {/* Overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-start pl-12">
          <div className="max-w-2xl">
            <h1 
              className="text-5xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "'Reem Kufi', serif" }}
            >
              العقارات الفاخرة في الخليج
            </h1>
            <p className="text-xl text-[#F3EAC0] mb-8 leading-relaxed">
              استكشف مجموعة حصرية من الفيلات والقصور الفاخرة في أرقى مناطق الإمارات وقطر والسعودية
            </p>
            <Button 
              className="bg-[#D4AF37] text-[#2A2A3B] hover:bg-[#E5C100] font-semibold px-8 py-3 text-lg"
            >
              استعرض العقارات
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-16 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            لماذا تختار عقاراتنا
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "خدمة فاخرة",
                desc: "فريق متخصص يوفر خدمة شخصية عالية الجودة",
              },
              {
                icon: Home,
                title: "عقارات حصرية",
                desc: "مجموعة مختارة بعناية من أفضل العقارات",
              },
              {
                icon: Users,
                title: "خبرة عميقة",
                desc: "أكثر من 20 سنة في سوق العقارات الفاخرة",
              },
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="p-8 border border-[#E0DDE1] rounded-lg hover:shadow-lg transition text-center"
              >
                <div className="flex justify-center mb-4">
                  <feature.icon className="w-12 h-12 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-bold text-[#2A2A3B] mb-3">{feature.title}</h3>
                <p className="text-[#666] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-[#F9F7F4]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold text-[#2A2A3B] mb-16 text-center"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            العقارات المميزة
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div 
                key={property.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#2A2A3B] px-4 py-2 rounded-lg font-bold">
                    {property.price}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2A2A3B] mb-2">{property.name}</h3>
                  <p className="text-sm text-[#666] mb-4 flex items-center justify-end gap-2">
                    <span>{property.location}</span>
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  </p>
                  
                  {/* Details */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-[#E0DDE1] mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#D4AF37]">{property.beds}</div>
                      <div className="text-xs text-[#999]">غرف نوم</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#D4AF37]">{property.baths}</div>
                      <div className="text-xs text-[#999]">حمامات</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#D4AF37]">{property.area}</div>
                      <div className="text-xs text-[#999]">المساحة</div>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-[#2A2A3B] text-[#F3EAC0] hover:bg-[#1E2640]">
                    اطلب معلومات
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#2A2A3B] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 
            className="text-4xl font-bold mb-6 text-[#D4AF37]"
            style={{ fontFamily: "'Reem Kufi', serif" }}
          >
            هل تبحث عن عقار فاخر؟
          </h2>
          <p className="text-lg text-[#F3EAC0] mb-8 leading-relaxed">
            تواصل معنا اليوم للحصول على استشارة مجانية من خبرائنا المتخصصين
          </p>
          <Button className="bg-[#D4AF37] text-[#2A2A3B] hover:bg-[#E5C100] font-semibold px-8 py-3 text-lg">
            تواصل معنا
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E2640] text-[#F3EAC0] py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-4">© 2026 العقارات الفاخرة - جميع الحقوق محفوظة</p>
          <p className="text-sm text-[#999]">تصميم متوافق مع معايير التصميم في الشرق الأوسط</p>
        </div>
      </footer>
    </div>
  );
}
