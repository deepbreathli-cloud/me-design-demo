import { Link } from "wouter";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="arabesque mt-0 text-white">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c99a3a] text-[#c99a3a] text-xl">۞</div>
              <div>
                <div className="font-[Reem_Kufi] text-xl font-bold">دار الضيافة</div>
                <div className="english-display text-[10px] tracking-[0.18em] text-[#e8c36b]">DAR AL DIYAFA</div>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-8 text-white/65">نختار من ذاكرة الخليج أطيب ما فيها: حلوى تُهدى، وشاي يُصب، وتفاصيل صغيرة تقول «أهلاً وسهلاً».</p>
            <div className="mt-6 flex gap-3">
              <a aria-label="إنستغرام" href="#instagram" className="rounded-full border border-white/20 p-2 text-white/70 transition hover:border-[#c99a3a] hover:text-[#e8c36b]"><Instagram className="h-4 w-4" /></a>
              <a aria-label="البريد الإلكتروني" href="mailto:hello@dardiyafa.ae" className="rounded-full border border-white/20 p-2 text-white/70 transition hover:border-[#c99a3a] hover:text-[#e8c36b]"><Mail className="h-4 w-4" /></a>
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-base text-[#e8c36b]">استكشف</h3>
            <div className="space-y-3 text-sm text-white/65">
              <Link href="/products" className="block transition hover:text-white">كل المجموعة</Link>
              <Link href="/products?category=sweets" className="block transition hover:text-white">حلويات شرقية</Link>
              <Link href="/products?category=tea-sets" className="block transition hover:text-white">أواني الشاي</Link>
              <Link href="/about" className="block transition hover:text-white">حكايتنا</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-base text-[#e8c36b]">خدمة الضيافة</h3>
            <div className="space-y-3 text-sm text-white/65">
              <p>هدايا الشركات</p>
              <p>تنسيق المناسبات</p>
              <p>دليل تقديم الشاي</p>
              <p>سياسة الاستبدال</p>
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-base text-[#e8c36b]">نحن قريبون</h3>
            <div className="space-y-4 text-sm text-white/65">
              <p className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#c99a3a]" />حي الفهيدي، دبي، الإمارات</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-[#c99a3a]" /><span dir="ltr">+971 4 555 0188</span></p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-[#c99a3a]" /><span dir="ltr">hello@dardiyafa.ae</span></p>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 دار الضيافة. جميع الحقوق محفوظة.</p>
          <p>صُنع بحب في الإمارات · Crafted for generous moments</p>
        </div>
      </div>
    </footer>
  );
}
