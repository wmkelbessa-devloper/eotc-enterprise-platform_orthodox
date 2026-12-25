'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, HardHat, Globe, ArrowRight, Palette } from 'lucide-react';
import { EotcLogo } from '@/components/EotcLogo';

type ThemeDemo = 'FRESCO' | 'SANCTUARY' | 'HIGHLAND';

function AksumiteBorder({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`w-full h-3 overflow-hidden ${dark ? 'bg-[#1F1611]' : 'bg-[#EFE6D5]'
        } border-y ${dark ? 'border-amber-700/40' : 'border-amber-800/20'}`}
      aria-hidden="true"
    >
      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern id="aksum-weave" width="36" height="12" patternUnits="userSpaceOnUse">
            <path
              d="M0 6 L9 1 L18 6 L27 11 L36 6 M0 6 L9 11 L18 6 L27 1 L36 6"
              fill="none"
              stroke={dark ? '#D97706' : '#78350F'}
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="9" cy="6" r="1.5" fill="#2E5A44" />
            <circle cx="27" cy="6" r="1.5" fill="#B45309" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#aksum-weave)" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<'en' | 'am'>('en');
  const [demo, setDemo] = useState<ThemeDemo>('FRESCO');

  const content = {
    en: {
      toggle: 'አማርኛ',
      navTransparency: 'Audit Ledger',
      navProjects: 'Projects',
      navCeo: 'CEO Portal',
      navClergy: 'Clergy Portal',
      navLogin: 'Parish Login',
      navGive: 'Give / Support',
      badge: 'Constitutional Two-Wing Governance • 100% Digital Transparency',
      heroTitle: 'Uniting Sacred Tradition with Modern Institutional Excellence',
      heroSub:
        'Our Church Fathers lead spiritually as honored heads, while an independent board of lay professionals manages finance, equalized rural clergy payroll, in-house construction, and agricultural enterprises.',
      ctaPrimary: 'Support Rural Clergy Pool',
      ctaSecondary: 'Explore Live Audit Ledger',
      ctaTertiary: 'Parish Member Sign In',
      stats: [
        { label: 'Rural Clergy Equalized', value: '1,240', sub: '100% Direct Deposit', href: '/portal/clergy' },
        { label: 'Active Farm & Land Projects', value: '38', sub: 'Self-Sustaining Trusts', href: '/projects' },
        { label: 'In-House Construction Sites', value: '14', sub: 'Zero Contractor Markup', href: '/projects' },
        { label: 'Cash Leakage', value: '0.00%', sub: 'Dual-Signature Audited', href: '/transparency' },
      ],
      wingsTitle: 'The Constitutional Firewall: Two Wings, Zero Conflict',
      spiritualTitle: '1. Spiritual Wing (Menfesawi Agelglot)',
      spiritualDesc:
        'Led by the Patriarch, Bishops, and Head Priests. Holds supreme authority over liturgy, sacraments, ordination, and spiritual education—with zero cash handling or administrative burden.',
      spiritualCta: 'Open Clergy Payslip Portal',
      adminTitle: '2. Administrative & Economic Wing (Astedadar ena Limat)',
      adminDesc:
        'Led by a credentialed Lay Board and CEO (CPAs, Engineers, Agronomists). Manages the 70/30 Equalization Treasury, automated clergy payroll, construction corp, farms, schools, and hospitals.',
      adminCta: 'Open CEO Governance Portal',
    },
    am: {
      toggle: 'English',
      navTransparency: 'የሂሳብ መዝገብ',
      navProjects: 'ፕሮጀክቶች',
      navCeo: 'የሥራ አስፈጻሚ ፖርታል',
      navClergy: 'የካህናት ፖርታል',
      navLogin: 'የሰበካ መግቢያ',
      navGive: 'ድጋፍ ያድርጉ',
      badge: 'ሕገ-መንግሥታዊ የሁለት ክንፍ አስተዳደር • 100% ዲጂታል ግልጽነት',
      heroTitle: 'መንፈሳዊ ትውፊትን ከዘመናዊ የተቋም አስተዳደር ጋር ማዋሃድ',
      heroSub:
        'የቤተክርስቲያን አባቶች በመንፈሳዊ መሪነት ሲያገለግሉ፤ በሙያቸው የተመሰከረላቸው ምእመናን ቦርድ ደግሞ ፋይናንስን፣ የገጠር ካህናት እኩል ደመወዝን፣ የግንባታ ድርጅትንና የእርሻ ልማትን በግልጽነት ያስተዳድራል።',
      ctaPrimary: 'የገጠር ካህናት ፈንድን ይደግፉ',
      ctaSecondary: 'የቀጥታ የሂሳብ መዝገብ ይመልከቱ',
      ctaTertiary: 'የደብር አባላት መግቢያ',
      stats: [
        { label: 'ደመወዝ የተስተካከለላቸው የገጠር ካህናት', value: '1,240', sub: '100% በባንክ የሚከፈል', href: '/portal/clergy' },
        { label: 'የእርሻና መሬት ልማት ፕሮጀክቶች', value: '38', sub: 'ራሳቸውን የቻሉ ተቋማት', href: '/projects' },
        { label: 'በራስ አቅም የሚገነቡ ሕንፃዎች', value: '14', sub: 'ያለ ውጭ ተቋራጭ ወጪ', href: '/projects' },
        { label: 'የገንዘብ ብክነት', value: '0.00%', sub: 'በሁለት ፊርማ የተረጋገጠ', href: '/transparency' },
      ],
      wingsTitle: 'ሕገ-መንግሥታዊ ክፍፍል፡ ሁለት ክንፎች፣ ዜሮ የጥቅም ግጭት',
      spiritualTitle: '1. መንፈሳዊ አገልግሎት ክንፍ',
      spiritualDesc:
        'በፓትርያርኩ፣ በጳጳሳትና በአስተዳዳሪ ካህናት ይመራል። ቅዳሴን፣ ምሥጢራትን፣ ክህነትንና ትምህርተ ሃይማኖትን ብቻ ይመራል፤ ምንም ዓይነት ገንዘብ አይይዝም።',
      spiritualCta: 'የካህናት ደመወዝ መመልከቻ',
      adminTitle: '2. አስተዳደርና ኢኮኖሚ ልማት ክንፍ',
      adminDesc:
        'በባለሙያዎች ቦርድና ዋና ሥራ አስፈጻሚ (ኦዲተሮች፣ መሐንዲሶች፣ የግብርና ባለሙያዎች) ይመራል። የካህናት ደመወዝን፣ ግንባታን፣ እርሻን፣ ትምህርት ቤቶችንና ሆስፒታሎችን ያስተዳድራል።',
      adminCta: 'የዋና ሥራ አስፈጻሚ ፖርታል',
    },
  };

  const t = content[lang];

  // Theme Styles for the 3 Live Demos
  const themes = {
    FRESCO: {
      pageBg: 'bg-[#F7F3EB] text-[#2A1E17]',
      headerBg: 'bg-[#2A1E17] text-[#F7F3EB] border-b border-amber-700/40',
      brandText: 'text-amber-300',
      navLink: 'text-stone-200 hover:text-amber-300',
      giveBtn: 'bg-amber-600 text-white hover:bg-amber-500 shadow-sm',
      langBtn: 'border-amber-400/60 text-amber-200 hover:bg-amber-950',
      heroWrap: 'bg-gradient-to-br from-[#EFE6D5] via-[#F7F3EB] to-[#E8DEC8] border-b border-amber-900/15',
      badge: 'bg-[#2E5A44] text-amber-100',
      heroTitle: 'text-[#2A1E17]',
      heroSub: 'text-[#524035]',
      primaryBtn: 'bg-[#8C3B19] text-white hover:bg-[#702D11] shadow-md',
      secondaryBtn: 'border-[#2E5A44] bg-white/80 text-[#2E5A44] hover:bg-[#2E5A44] hover:text-white',
      cardBg: 'bg-[#FFFDF9] border-[#D8CBB8]',
      statVal: 'text-[#8C3B19]',
    },
    SANCTUARY: {
      pageBg: 'bg-stone-100 text-stone-900',
      headerBg: 'bg-[#14110F] text-stone-100 border-b border-amber-500/30',
      brandText: 'text-amber-400',
      navLink: 'text-stone-300 hover:text-amber-400',
      giveBtn: 'bg-amber-500 text-stone-950 font-extrabold hover:bg-amber-400',
      langBtn: 'border-amber-500/50 text-amber-300 hover:bg-stone-900',
      heroWrap: 'bg-gradient-to-r from-[#181412] via-[#261D17] to-[#1C2822] text-stone-100',
      badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
      heroTitle: 'text-white',
      heroSub: 'text-stone-300',
      primaryBtn: 'bg-amber-500 text-stone-950 font-bold hover:bg-amber-400 shadow-lg',
      secondaryBtn: 'border-stone-500 bg-white/10 text-white hover:bg-white/20',
      cardBg: 'bg-white border-stone-200',
      statVal: 'text-amber-800',
    },
    HIGHLAND: {
      pageBg: 'bg-[#FAF9F5] text-stone-900',
      headerBg: 'bg-white text-stone-900 border-b border-stone-200 shadow-xs',
      brandText: 'text-[#1F4E3D]',
      navLink: 'text-stone-700 hover:text-[#1F4E3D]',
      giveBtn: 'bg-[#1F4E3D] text-white hover:bg-[#16382C]',
      langBtn: 'border-[#1F4E3D] text-[#1F4E3D] hover:bg-emerald-50',
      heroWrap: 'bg-gradient-to-b from-emerald-50/70 via-[#FAF9F5] to-[#FAF9F5]',
      badge: 'bg-amber-100 text-amber-900 border border-amber-300',
      heroTitle: 'text-[#16382C]',
      heroSub: 'text-stone-600',
      primaryBtn: 'bg-[#1F4E3D] text-white hover:bg-[#16382C] shadow-sm',
      secondaryBtn: 'border-amber-700 bg-amber-50/70 text-amber-950 hover:bg-amber-100',
      cardBg: 'bg-white border-stone-200',
      statVal: 'text-[#1F4E3D]',
    },
  };

  const s = themes[demo];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${s.pageBg}`}>
      {/* Live 3-Demo Design Preview Bar */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 border-b border-stone-700">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
            <Palette className="w-3.5 h-3.5" />
            Compare 3 Header & Palette Demos:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDemo('FRESCO')}
              className={`px-3 py-1 rounded-full font-bold transition ${demo === 'FRESCO'
                  ? 'bg-amber-500 text-stone-950'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
            >
              Demo 1: Tigray Fresco & Parchment
            </button>
            <button
              type="button"
              onClick={() => setDemo('SANCTUARY')}
              className={`px-3 py-1 rounded-full font-bold transition ${demo === 'SANCTUARY'
                  ? 'bg-amber-500 text-stone-950'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
            >
              Demo 2: Royal Gold & Dark Sanctuary
            </button>
            <button
              type="button"
              onClick={() => setDemo('HIGHLAND')}
              className={`px-3 py-1 rounded-full font-bold transition ${demo === 'HIGHLAND'
                  ? 'bg-amber-500 text-stone-950'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
            >
              Demo 3: Highland Malachite & Ivory
            </button>
          </div>
        </div>
      </div>

      {/* Ethiopian Liturgical Tricolor Accent Strip (Demo 3) */}
      {demo === 'HIGHLAND' && (
        <div className="h-1.5 w-full grid grid-cols-3">
          <div className="bg-[#15803D]" />
          <div className="bg-[#EAB308]" />
          <div className="bg-[#B91C1C]" />
        </div>
      )}

      {/* Main Header */}
      <header className={`sticky top-0 z-20 transition-colors duration-300 ${s.headerBg}`}>
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className={`flex items-center gap-3 font-bold text-lg ${s.brandText}`}>
            <EotcLogo className="w-10 h-10 shrink-0" />
            <span>EOTC Institutional & Development Trust</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <Link href="/transparency" className={`transition ${s.navLink}`}>
              {t.navTransparency}
            </Link>
            <Link href="/projects" className={`transition ${s.navLink}`}>
              {t.navProjects}
            </Link>
            <Link href="/portal/ceo" className={`transition ${s.navLink}`}>
              {t.navCeo}
            </Link>
            <Link href="/portal/clergy" className={`transition ${s.navLink}`}>
              {t.navClergy}
            </Link>
            <Link href="/login" className={`font-bold underline-offset-4 hover:underline transition ${s.brandText}`}>
              {t.navLogin}
            </Link>
            <Link href="/give" className={`px-4 py-2 rounded-lg transition ${s.giveBtn}`}>
              {t.navGive}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-medium transition ${s.langBtn}`}
            >
              <Globe className="w-4 h-4" />
              {t.toggle}
            </button>
          </div>
        </div>
        {demo !== 'HIGHLAND' && <AksumiteBorder dark={demo === 'SANCTUARY'} />}
      </header>

      {/* Hero Section */}
      <div className={`py-16 px-6 transition-colors duration-300 ${s.heroWrap}`}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wide mb-5 ${s.badge}`}>
              {t.badge}
            </span>
            <h1 className={`text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6 ${s.heroTitle}`}>
              {t.heroTitle}
            </h1>
            <p className={`text-lg leading-relaxed mb-8 ${s.heroSub}`}>{t.heroSub}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/give" className={`px-6 py-3.5 rounded-xl font-semibold transition ${s.primaryBtn}`}>
                {t.ctaPrimary}
              </Link>
              <Link href="/transparency" className={`px-6 py-3.5 rounded-xl border font-semibold transition ${s.secondaryBtn}`}>
                {t.ctaSecondary}
              </Link>
              <Link href="/login" className={`px-6 py-3.5 rounded-xl border font-semibold transition ${s.secondaryBtn}`}>
                {t.ctaTertiary}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.stats.map((stat, idx) => (
            <Link
              key={idx}
              href={stat.href}
              className={`p-6 rounded-2xl border shadow-sm hover:border-amber-700 hover:shadow-md transition block ${s.cardBg}`}
            >
              <p className="text-sm font-medium text-stone-500">{stat.label}</p>
              <p className={`text-3xl font-extrabold my-2 ${s.statVal}`}>{stat.value}</p>
              <p className="text-xs text-[#2E5A44] font-semibold">{stat.sub} →</p>
            </Link>
          ))}
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-8">{t.wingsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`p-8 rounded-2xl border border-l-4 border-l-amber-700 shadow-sm flex flex-col justify-between ${s.cardBg}`}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="w-7 h-7 text-amber-700" />
                  <h3 className="text-xl font-bold">{t.spiritualTitle}</h3>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6">{t.spiritualDesc}</p>
              </div>
              <Link
                href="/portal/clergy"
                className="inline-flex items-center gap-2 text-sm font-bold text-amber-800 hover:underline"
              >
                {t.spiritualCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className={`p-8 rounded-2xl border border-l-4 border-l-[#2E5A44] shadow-sm flex flex-col justify-between ${s.cardBg}`}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <HardHat className="w-7 h-7 text-[#2E5A44]" />
                  <h3 className="text-xl font-bold">{t.adminTitle}</h3>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6">{t.adminDesc}</p>
              </div>
              <Link
                href="/portal/ceo"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#2E5A44] hover:underline"
              >
                {t.adminCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
