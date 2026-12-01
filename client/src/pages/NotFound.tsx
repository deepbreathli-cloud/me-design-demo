import { Link } from "wouter";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return <main className="arabesque flex min-h-[65vh] items-center justify-center px-5 text-center"><div><Compass className="mx-auto h-14 w-14 text-[#e8c36b]" /><div className="english-display mt-5 text-7xl text-[#e8c36b]">404</div><h1 className="mt-3 text-2xl text-white">هذه الصفحة أخذت طريقاً آخر</h1><p className="mt-3 text-sm text-white/60">لنعد إلى المجلس ونبدأ من جديد.</p><Link href="/" className="souk-btn mt-7">العودة للرئيسية <ArrowLeft className="h-4 w-4" /></Link></div></main>;
}
