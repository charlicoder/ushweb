'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { USH_ADDRESS } from '@/lib/contact';

type ToneVariant = 'sand' | 'cocoa' | 'burgundy';

interface HubItem {
  id: string;
  labelEn: string;
  labelAr: string;
  subtitleEn: string;
  subtitleAr: string;
  href: string;
  external: boolean;
  tone: ToneVariant;
  icon: 'globe' | 'whatsapp' | 'instagram' | 'tiktok' | 'pin';
}

const HUB_ITEMS: HubItem[] = [
  {
    id: 'website',
    labelEn: 'Website',
    labelAr: 'الموقع الإلكتروني',
    subtitleEn: 'Gift vouchers & online spa experience',
    subtitleAr: 'قسائم الهدايا وتجربة السبا عبر الإنترنت',
    href: '/gift-voucher',
    external: false,
    tone: 'sand',
    icon: 'globe',
  },
  {
    id: 'whatsapp',
    labelEn: 'Whatsapp',
    labelAr: 'واتساب',
    subtitleEn: 'Chat directly with our reception team',
    subtitleAr: 'تواصلي مباشرة مع فريق الاستقبال',
    href: 'https://wa.me/96590010335',
    external: true,
    tone: 'cocoa',
    icon: 'whatsapp',
  },
  {
    id: 'instagram',
    labelEn: 'Instagram',
    labelAr: 'انستغرام',
    subtitleEn: '@ush_spa — Wellness & spa highlights',
    subtitleAr: '@ush_spa — أحدث لحظات العناية والسبا',
    href: 'https://www.instagram.com/ush_spa/?hl=en',
    external: true,
    tone: 'sand',
    icon: 'instagram',
  },
  {
    id: 'tiktok',
    labelEn: 'Tiktok',
    labelAr: 'تيك توك',
    subtitleEn: '@ush_spa — Spa tours & rituals',
    subtitleAr: '@ush_spa — جولات وطقوس الاسترخاء',
    href: 'https://www.tiktok.com/@ush_spa',
    external: true,
    tone: 'burgundy',
    icon: 'tiktok',
  },
  {
    id: 'manqaf',
    labelEn: 'Location Manqaf',
    labelAr: 'موقع فرع المنقف',
    subtitleEn: 'Al-Mangaf, Block 4 — Open in Google Maps',
    subtitleAr: 'المنقف، قطعة 4 — فتح في خرائط جوجل',
    href: USH_ADDRESS.mapsUrl,
    external: true,
    tone: 'sand',
    icon: 'pin',
  },
  {
    id: 'sharq',
    labelEn: 'Location Sharq',
    labelAr: 'موقع فرع شرق',
    subtitleEn: 'Sharq, Block 4, Opp. Al Hamra Tower',
    subtitleAr: 'شرق، قطعة 4، مقابل برج الحمراء',
    href: 'https://maps.google.com/?q=USH+Spa+Sharq+Martyrs+Street+Opposite+Al+Hamra+Tower+Kuwait',
    external: true,
    tone: 'cocoa',
    icon: 'pin',
  },
  {
    id: 'jaber-mall',
    labelEn: 'Location Jaber Mall',
    labelAr: 'موقع جابر مول',
    subtitleEn: 'Jaber Al Ahmad — Open in Google Maps',
    subtitleAr: 'جابر الأحمد — فتح في خرائط جوجل',
    href: 'https://maps.google.com/?q=USH+Spa+Jaber+Al+Ahmad+Kuwait',
    external: true,
    tone: 'burgundy',
    icon: 'pin',
  },
];

function BrandIcon({ type, className }: { type: HubItem['icon']; className?: string }) {
  if (type === 'globe') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z" />
      </svg>
    );
  }
  if (type === 'pin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    );
  }
  if (type === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c-.1.2-.2.4 0 .6.4.8 1.1 1.5 1.9 1.9.2.1.4.1.6 0l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.3-1.4.4-2.2.1-1.9-.6-3.7-2.4-4.3-4.3-.3-.8-.2-1.6.1-2.2z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  // TikTok
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const MOBILE_PILL_STYLES: Record<ToneVariant, { bg: string; text: string; icon: string }> = {
  sand: {
    bg: 'bg-[#B4A08B]/78 hover:bg-[#C2AE98]/88 border-[#E4D5C5]/30',
    text: '!text-[#3B261A]',
    icon: 'text-[#3B261A]',
  },
  cocoa: {
    bg: 'bg-[#5A3F2B]/78 hover:bg-[#6B4B34]/88 border-[#C4A68D]/25',
    text: '!text-[#F7EFE8]',
    icon: 'text-[#F7EFE8]',
  },
  burgundy: {
    bg: 'bg-[#4D2530]/82 hover:bg-[#5E2E3B]/90 border-[#C78F9D]/25',
    text: '!text-[#F7EFE8]',
    icon: 'text-[#F7EFE8]',
  },
};

const DESKTOP_CARD_STYLES: Record<ToneVariant, { card: string; iconBox: string; title: string; subtitle: string; arrow: string }> = {
  sand: {
    card: 'bg-[#B4A08B]/80 hover:bg-[#C2AE98]/90 border-[#E8D8C6]/35',
    iconBox: 'bg-[#3B261A]/12 text-[#3B261A]',
    title: '!text-[#2E1C12]',
    subtitle: 'text-[#3B261A]/80',
    arrow: 'text-[#3B261A]/75 group-hover:text-[#2E1C12]',
  },
  cocoa: {
    card: 'bg-[#5A3F2B]/80 hover:bg-[#6A4A33]/90 border-[#D8BFA8]/25',
    iconBox: 'bg-white/12 text-[#F7EFE8]',
    title: '!text-[#FAF4EE]',
    subtitle: 'text-[#E7D8CB]/85',
    arrow: 'text-[#E7D8CB]/75 group-hover:text-white',
  },
  burgundy: {
    card: 'bg-[#4D2530]/82 hover:bg-[#5F2E3C]/92 border-[#D89EAE]/25',
    iconBox: 'bg-white/12 text-[#F7EFE8]',
    title: '!text-[#FAF4EE]',
    subtitle: 'text-[#EBD6DC]/85',
    arrow: 'text-[#EBD6DC]/75 group-hover:text-white',
  },
};

export default function HomeLinkHub() {
  const { isAr, setLang } = useApp();

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#140C08] text-[#EFE3D5] flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
      {/* Full-bleed luxury spa massage background photo */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/images/home-bg.jpg')" }}
        aria-hidden="true"
      />
      {/* Warm moody dark espresso vignette overlay matching the luxury reference */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 38%, rgba(44, 24, 16, 0.42) 0%, rgba(18, 10, 7, 0.78) 62%, rgba(12, 7, 5, 0.92) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Inner framed container */}
      <div className="relative z-10 w-full max-w-[430px] md:max-w-5xl rounded-[28px] border border-[#E6D6C3]/55 bg-black/15 backdrop-blur-[2px] px-5 pt-7 pb-8 sm:px-8 sm:py-10 md:px-12 md:py-12 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
        {/* Subtle Language Switcher (top-right) */}
        <button
          type="button"
          onClick={() => setLang(isAr ? 'en' : 'ar')}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 rounded-full border border-[#E6D6C3]/35 bg-black/30 px-3 py-1 text-[11px] font-semibold text-[#EFE3D5] hover:bg-[#E6D6C3]/20 transition cursor-pointer"
        >
          {isAr ? 'EN' : 'عربي'}
        </button>

        {/* Brand Emblem + Title + Lotus Divider + Hours */}
        <div className="flex flex-col items-center text-center">
          {/* Circular Sand Brand Emblem */}
          <div className="h-[104px] w-[104px] sm:h-[112px] sm:w-[112px] rounded-full bg-[#D9C7B4] shadow-lg flex flex-col items-center justify-center px-2 select-none">
            {/* Stacked Spa Stones SVG */}
            <svg viewBox="0 0 64 38" className="w-11 h-7 text-[#4A2E20]" fill="currentColor" aria-hidden="true">
              <ellipse cx="32" cy="8" rx="6.5" ry="4.5" />
              <ellipse cx="32" cy="18.5" rx="12.5" ry="5.5" />
              <path d="M12 28.5C12 24.5 21 23 32 23c11 0 20 1.5 20 5.5 0 4.2-9 7.5-20 7.5s-20-3.3-20-7.5z" />
            </svg>
            <span className="mt-0.5 text-[19px] font-black tracking-[0.14em] leading-none text-[#4A2E20]">
              USH
            </span>
            <span className="mt-0.5 text-[6.5px] font-bold tracking-[0.18em] uppercase text-[#4A2E20]/90">
              HOME OF WELLNESS
            </span>
          </div>

          {/* USH Heading */}
          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-[0.12em] text-[#E9DAC8]">
            USH
          </h1>

          {/* Lotus Ornamental Divider */}
          <div className="mt-3 flex items-center justify-center gap-3 w-full max-w-[260px]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E6D6C3]/75" />
            <svg
              viewBox="0 0 48 24"
              fill="none"
              stroke="#E6D6C3"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-9 h-5 shrink-0"
              aria-hidden="true"
            >
              <path d="M24 3c-3 5-3 12 0 17 3-5 3-12 0-17z" />
              <path d="M24 20c-6-2-10-7-10-13 5 2 8 6 10 13z" />
              <path d="M24 20c6-2 10-7 10-13-5 2-8 6-10 13z" />
              <path d="M24 20c-9-1-15-4-18-9 6 0 12 3 18 9z" />
              <path d="M24 20c9-1 15-4 18-9-6 0-12 3-18 9z" />
            </svg>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E6D6C3]/75" />
          </div>

          {/* Phone | Working Hours */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#EFE3D5]/95">
            <a
              href="tel:+96590010335"
              className="inline-flex items-center gap-1.5 !text-[#EFE3D5] hover:!text-[#EFA697] transition-colors font-medium"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
              </svg>
              <span dir="ltr">90010335</span>
            </a>
            <span className="text-[#E6D6C3]/50" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-[#E6D6C3]" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>{isAr ? 'ساعات العمل : 10 صباحاً – 11 مساءً' : 'Working hours : 10AM – 11PM'}</span>
            </span>
          </div>
        </div>

        {/* ── MOBILE VIEW (< md): Exact pill stack matching the attached image ── */}
        <div className="mt-7 flex flex-col gap-3 md:hidden">
          {HUB_ITEMS.map((item) => {
            const style = MOBILE_PILL_STYLES[item.tone];
            const label = isAr ? item.labelAr : item.labelEn;
            const inner = (
              <>
                <span className={`absolute left-5 rtl:left-auto rtl:right-5 flex items-center justify-center ${style.icon}`}>
                  <BrandIcon type={item.icon} className="h-5 w-5" />
                </span>
                <span className={`text-[15px] font-bold tracking-wide ${style.text}`}>
                  {label}
                </span>
              </>
            );
            const cls = `relative flex items-center justify-center h-[52px] w-full rounded-full border backdrop-blur-md shadow-sm transition-all duration-200 active:scale-[0.98] ${style.bg}`;

            return item.external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cls}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>

        {/* ── WEB / DESKTOP VIEW (md+): Luxury card grid for each item ── */}
        <div className="mt-9 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HUB_ITEMS.map((item, idx) => {
            const style = DESKTOP_CARD_STYLES[item.tone];
            const label = isAr ? item.labelAr : item.labelEn;
            const subtitle = isAr ? item.subtitleAr : item.subtitleEn;
            // Make the first item (Website) span neatly on 3-col if desired, or keep clean uniform cards (last card centered/full)
            const spanClass = idx === 0 ? 'lg:col-span-3 md:col-span-2' : '';

            const cardContent = (
              <div className={`flex items-center gap-4 ${idx === 0 ? 'justify-between' : 'justify-between'} w-full`}>
                <div className="flex items-center gap-4 min-w-0">
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${style.iconBox}`}>
                    <BrandIcon type={item.icon} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 text-left rtl:text-right">
                    <h2 className={`text-base font-bold tracking-wide truncate ${style.title}`}>
                      {label}
                    </h2>
                    <p className={`text-xs mt-0.5 truncate ${style.subtitle}`}>
                      {subtitle}
                    </p>
                  </div>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${style.arrow}`} aria-hidden="true">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </div>
            );

            const cls = `group flex items-center rounded-2xl border p-5 backdrop-blur-md shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${style.card} ${spanClass}`;

            return item.external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cls}
              >
                {cardContent}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className={cls}>
                {cardContent}
              </Link>
            );
          })}
        </div>

        {/* Minimal Footer Links */}
        <div className="mt-7 pt-4 border-t border-[#E6D6C3]/15 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#E6D6C3]/75">
          <Link href="/contact-us" className="!text-[#E6D6C3]/80 hover:!text-[#EFA697] transition-colors">
            {isAr ? 'اتصل بنا' : 'Contact Us'}
          </Link>
          <span className="text-[#E6D6C3]/35">•</span>
          <Link href="/privacy-policy" className="!text-[#E6D6C3]/80 hover:!text-[#EFA697] transition-colors">
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </Link>
        </div>
      </div>
    </main>
  );
}
