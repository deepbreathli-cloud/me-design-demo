/**
 * Home Page - Spice Souk Aesthetic
 * 
 * Design: Modern Souk (Spice Market) style
 * Colors: Deep Amber (#7A4419), Cream (#FFF8F0), Saffron Gold (#E8A838), Walnut (#2C1810), Mint (#4A7C59)
 * Typography: Reem Kufi (headings), IBM Plex Sans Arabic (body)
 * Layout: RTL, organic grid, warm textures
 */

import { Link } from "wouter";
import { products } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";
import { ShoppingBag, Star, Truck, Shield, Heart } from "lucide-react";
import { toast } from "sonner";

export default function Home() {
  const { addItem } = useCart();
  const featuredProducts = products.filter((p) => p.badge).slice(0, 4);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    toast.success(`تمت إضافة "${product.nameAr}" إلى السلة`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/souk-hero-3YsxySDwdNRyMQdWTVXHrC.webp"
          alt="حلويات الخليج"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/40 to-transparent" />
        
        <div className="absolute inset-0 flex items-end pb-20">
          <div className="max-w-6xl mx-auto px-4 w-full">
            <div className="max-w-2xl">
              <p className="text-[#E8A838] text-lg mb-3 font-medium tracking-wide">
                حلويات الخليج | Khaleej Delights
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                أصالة الطعم العربي
              </h1>
              <p className="text-xl text-[#F5EDE4] mb-8 leading-relaxed max-w-xl">
                اكتشف مجموعتنا الحصرية من الحلويات العربية التقليدية وأطقم الشاي الفاخرة المصنوعة يدوياً
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/products">
                  <button className="souk-btn text-lg px-8 py-4">
                    تسوق الآن
                  </button>
                </Link>
                <Link href="/products?category=tea-sets">
                  <button className="bg-transparent border-2 border-[#E8A838] text-[#E8A838] hover:bg-[#E8A838]/10 font-semibold px-8 py-4 rounded-lg transition">
                    أطقم الشاي
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-[#2C1810] py-6 border-b border-[#4A3020]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, text: "شحن مجاني فوق 200 درهم" },
              { icon: Shield, text: "ضمان الجودة 100%" },
              { icon: Heart, text: "صنع يدوي بحب" },
              { icon: Star, text: "تقييم 4.9 من 5" },
            ].map((badge, idx) => (
              <div key={idx} className="flex items-center gap-3 justify-center text-[#F5EDE4]">
                <badge.icon className="w-5 h-5 text-[#E8A838] flex-shrink-0" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 linen-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="souk-heading text-4xl mb-4 inline-block">منتجاتنا المميزة</h2>
            <p className="text-[#8B6B4A] mt-6 text-lg">
              مختارات فاخرة من أجود الحلويات العربية وأطقم الشاي التقليدية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="souk-card group">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.nameAr}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 right-3 bg-[#E8A838] text-[#2C1810] text-xs font-bold px-3 py-1.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#2C1810] text-lg mb-1 line-clamp-1">
                    {product.nameAr}
                  </h3>
                  <p className="text-sm text-[#8B6B4A] mb-3">{product.nameEn}</p>
                  
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-[#E8A838] text-[#E8A838]" />
                    <span className="text-sm font-medium text-[#7A4419]">{product.rating}</span>
                    <span className="text-xs text-[#8B6B4A]">({product.reviews})</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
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
                      className="w-10 h-10 bg-[#E8A838] hover:bg-[#D4952F] text-[#2C1810] rounded-full flex items-center justify-center transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <button className="souk-btn px-10 py-3 text-lg">
                عرض جميع المنتجات
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="souk-heading text-4xl mb-4 inline-block">تصفح حسب الفئة</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "الحلويات العربية",
                titleEn: "Arabic Sweets",
                desc: "بقلاوة، كنافة، راحة حلقوم، ومعمول",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/baklava-product-PfTMYpvSdCk8pt8vGESkTX.webp",
                link: "/products?category=sweets",
                color: "#7A4419",
              },
              {
                title: "أطقم الشاي",
                titleEn: "Tea Sets",
                desc: "أباريق نحاسية، أكواب مذهبة، وصواني مزخرفة",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/tea-set-product-JTsKw7Rx6qdNCN2VomJrsp.webp",
                link: "/products?category=tea-sets",
                color: "#4A7C59",
              },
              {
                title: "الشاي والتوابل",
                titleEn: "Tea & Spices",
                desc: "خلطات شاي فاخرة بالزعفران والهيل والورد",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/309924640430525166/UQrc83PG2cDd54FWRW782T/spice-tea-product-i34t6ut2678J7CVAkySSL6.webp",
                link: "/products?category=spice-tea",
                color: "#E8A838",
              },
            ].map((cat, idx) => (
              <Link key={idx} href={cat.link}>
                <div className="group relative h-80 rounded-lg overflow-hidden cursor-pointer">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-[#2C1810]/30 to-transparent" />
                  <div className="absolute bottom-0 right-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{cat.title}</h3>
                    <p className="text-sm text-[#E8A838] mb-2">{cat.titleEn}</p>
                    <p className="text-sm text-[#F5EDE4]">{cat.desc}</p>
                  </div>
                  <div 
                    className="absolute top-0 right-0 w-1 h-full opacity-0 group-hover:opacity-100 transition"
                    style={{ backgroundColor: cat.color }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-[#2C1810] text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#E8A838] mb-6">قصتنا</h2>
              <p className="text-[#F5EDE4] leading-relaxed mb-6 text-lg">
                بدأت رحلتنا في أسواق الخليج العريقة، حيث تنبعث روائح الهيل والزعفران 
                من كل زاوية. نحن نحافظ على وصفات أجدادنا ونقدمها بأسلوب عصري يليق بذوقكم الرفيع.
              </p>
              <p className="text-[#C4A882] leading-relaxed">
                كل منتج في مجموعتنا يُصنع يدوياً بعناية فائقة، باستخدام أجود المكونات 
                المستوردة من أفضل المصادر في الشرق الأوسط.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#4A3020] p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-[#E8A838] mb-2">+500</div>
                <div className="text-sm text-[#C4A882]">منتج فاخر</div>
              </div>
              <div className="bg-[#4A3020] p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-[#E8A838] mb-2">+10K</div>
                <div className="text-sm text-[#C4A882]">عميل سعيد</div>
              </div>
              <div className="bg-[#4A3020] p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-[#E8A838] mb-2">15</div>
                <div className="text-sm text-[#C4A882]">سنة خبرة</div>
              </div>
              <div className="bg-[#4A3020] p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-[#E8A838] mb-2">4.9</div>
                <div className="text-sm text-[#C4A882]">تقييم العملاء</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 linen-bg">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#2C1810] mb-4">اشترك في نشرتنا</h2>
          <p className="text-[#8B6B4A] mb-8">
            احصل على أحدث العروض والمنتجات الجديدة مباشرة في بريدك الإلكتروني
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white text-right focus:outline-none focus:border-[#E8A838] focus:ring-2 focus:ring-[#E8A838]/20"
            />
            <button className="souk-btn whitespace-nowrap">اشترك</button>
          </div>
        </div>
      </section>
    </div>
  );
}
