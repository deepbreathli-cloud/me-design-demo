import { Link } from "wouter";
import { ArrowLeft, HandHeart, Leaf, Sparkles } from "lucide-react";
import { imagePaths } from "@/lib/products";

export default function About() {
  return (
    <main className="site-shell">
      <section className="arabesque">
        <div className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28" dir="ltr">
          <div className="overflow-hidden rounded-2xl" dir="rtl"><img src={imagePaths.giftbox} alt="صندوق ضيافة خليجي" className="h-[440px] w-full object-cover" /></div>
          <div className="text-right" dir="rtl"><span className="eyebrow">عن دار الضيافة</span><h1 className="mt-5 text-4xl leading-tight text-white sm:text-5xl">نحفظ معنى<br /><span className="text-[#e8c36b]">«أهلاً وسهلاً»</span></h1><p className="mt-6 max-w-xl text-base leading-8 text-white/70">بدأت الحكاية من مجلس صغير في دبي، حيث كانت الدلة تدور قبل أن يبدأ الحديث. اليوم نرسل نفس الدفء إلى بيوتكم، عبر وصفات عائلية وأدوات صنعتها أيدٍ نعرفها.</p></div>
        </div>
      </section>

      <section className="container py-20 md:py-28"><div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"><div><span className="eyebrow">ثلاثة مبادئ</span><h2 className="section-title mt-4">كل تفصيل له سبب</h2></div><div className="grid gap-6 sm:grid-cols-3">{[{ icon: Leaf, title: "من المصدر", text: "نختار التمر، الفستق والبهارات من موردين نعرفهم ونزورهم." }, { icon: HandHeart, title: "من اليد", text: "نتعاون مع صناع محليين يحفظون النقش، التلميع والوصفة." }, { icon: Sparkles, title: "من القلب", text: "نغلف كل طلب كأنه ذاهب إلى ضيف عزيز على مائدتنا." }].map(({ icon: Icon, title, text }) => <div key={title} className="border-t-2 border-[#c99a3a] pt-5"><Icon className="h-6 w-6 text-[#0f6b52]" /><h3 className="mt-4 text-lg text-[#12253a]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#6e756f]">{text}</p></div>)}</div></div></section>

      <section className="paper-grid border-y border-[#e7dece] py-20"><div className="container grid items-center gap-10 md:grid-cols-2"><div><span className="eyebrow">رحلة المنتج</span><h2 className="section-title mt-4">من سوق التوابل<br />إلى بابك</h2><p className="mt-5 text-sm leading-8 text-[#6e756f]">نحن نؤمن أن المنتج الجيد لا يحتاج إلى مبالغة. يحتاج إلى مكونات واضحة، وقت كافٍ، ويد تعرف متى تتوقف.</p><Link href="/products" className="souk-btn mt-7">تسوق من الدار <ArrowLeft className="h-4 w-4" /></Link></div><div className="space-y-5">{[{ n: "٠١", title: "نبحث", text: "نزور الأسواق والمزارع ونختار ما نريد أن نضع أسماءنا عليه." }, { n: "٠٢", title: "نصنع", text: "تُجهز الحلويات على دفعات صغيرة، وتُفحص أواني الشاي قطعةً قطعة." }, { n: "٠٣", title: "نهدي", text: "نرتب الصندوق ونحميه ونرسله ليصل كما غادر الدار." }].map((step) => <div key={step.n} className="flex gap-5 border-b border-[#e7dece] pb-5"><div className="english-display text-2xl text-[#c99a3a]">{step.n}</div><div><h3 className="text-lg text-[#12253a]">{step.title}</h3><p className="mt-1 text-sm leading-7 text-[#6e756f]">{step.text}</p></div></div>)}</div></div></section>
    </main>
  );
}
