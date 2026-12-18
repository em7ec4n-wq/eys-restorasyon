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
    <section className="relative bg-[#102D45] text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 54C320 82 680 12 1060 44C1240 60 1360 32 1440 20V80H0V54Z" fill="#00A9B5" fillOpacity="0.28" />
        </svg>
      </div>
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-11 lg:py-16">
        <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/70 mb-4">
          <Link href="/" className="hover:text-[#FFDD00] transition-colors">
            Ana Sayfa
          </Link>
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={`${bc.label}-${idx}`}>
              <ChevronRight className="w-3.5 h-3.5 text-[#00A9B5]" />
              {bc.href ? (
                <Link href={bc.href} className="hover:text-[#FFDD00] transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className="font-serif font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-tight text-white max-w-3xl">
          {title}
        </h1>
        <div className="mt-3 w-16 h-[3.5px] rounded-full bg-[#FFDD00]" />
        {subtitle && (
          <p className="mt-4 text-[15px] lg:text-[17px] text-white/85 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
