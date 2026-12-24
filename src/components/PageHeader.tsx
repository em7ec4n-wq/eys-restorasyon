import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative bg-[#161514] text-[#FAF8F4] border-b border-[#B88B4A]/25">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#FAF8F4]/60 mb-4">
          <Link href="/" className="hover:text-[#D4B07A] transition-colors">
            Ana Sayfa
          </Link>
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={`${bc.label}-${idx}`}>
              <ChevronRight className="w-3.5 h-3.5 text-[#B88B4A]" />
              {bc.href ? (
                <Link href={bc.href} className="hover:text-[#D4B07A] transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-[#FAF8F4] font-medium">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className="font-serif font-semibold text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] text-[#FAF8F4] max-w-3xl">
          {title}
        </h1>
        <div className="mt-4 w-16 h-[2px] bg-[#B88B4A]" />
        {subtitle && (
          <p className="mt-4 text-[15px] lg:text-[16.5px] text-[#FAF8F4]/78 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
