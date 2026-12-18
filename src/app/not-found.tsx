import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 px-4 bg-[#F7FBFD] text-center">
      <div className="mx-auto max-w-md space-y-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#E5F5F7] text-[#00A9B5] text-sm font-bold">
          404 — Sayfa Bulunamadı
        </span>
        <h1 className="font-serif font-bold text-4xl text-[#102D45]">Aradığınız sayfa bulunamadı.</h1>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-sm"
        >
          <span>Ana Sayfaya Dön</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
