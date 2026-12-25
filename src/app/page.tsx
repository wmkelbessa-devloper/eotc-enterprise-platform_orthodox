'use client';
import { EotcLogo } from '@/components/EotcLogo';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Landmark, HardHat, Globe, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [lang, setLang] = useState<'en' | 'am'>('en');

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
      ctaTertiary: 'View Enterprise Projects',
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
      ctaTertiary: 'የልማት ፕሮጀክቶችን ይመልከቱ',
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

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-amber-900">
            <EotcLogo className="w-9 h-9 shrink-0" />
            <span>EOTC Institutional & Development Trust</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-stone-700">
            <Link href="/transparency" className="hover:text-amber-800 transition">
              {t.navTransparency}
            </Link>
            <Link href="/projects" className="hover:text-amber-800 transition">
              {t.navProjects}
            </Link>
            <Link href="/portal/ceo" className="hover:text-amber-800 transition">
              {t.navCeo}
            </Link>
            <Link href="/portal/clergy" className="hover:text-amber-800 transition">
              {t.navClergy}
            </Link>
            <Link href="/login" className="text-amber-800 font-bold hover:underline transition">
              {t.navLogin}
            </Link>
            <Link
              href="/give"
              className="px-3.5 py-1.5 rounded-lg bg-amber-800 text-white hover:bg-amber-900 transition"
            >
              {t.navGive}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-amber-700 text-amber-900 font-medium hover:bg-amber-50 transition"
            >
              <Globe className="w-4 h-4" />
              {t.toggle}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold tracking-wide mb-4">
            {t.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight mb-6">
            {t.heroTitle}
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed mb-8">{t.heroSub}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/give"
              className="px-6 py-3 rounded-lg bg-amber-800 text-white font-semibold hover:bg-amber-900 transition"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              href="/transparency"
              className="px-6 py-3 rounded-lg border border-stone-300 bg-white text-stone-800 font-semibold hover:bg-stone-100 transition"
            >
              {t.ctaSecondary}
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3 rounded-lg border border-stone-300 bg-white text-stone-800 font-semibold hover:bg-stone-100 transition"
            >
              {t.ctaTertiary}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-16">
          {t.stats.map((stat, idx) => (
            <Link
              key={idx}
              href={stat.href}
              className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:border-amber-700 hover:shadow-md transition block"
            >
              <p className="text-sm font-medium text-stone-500">{stat.label}</p>
              <p className="text-3xl font-bold text-amber-900 my-2">{stat.value}</p>
              <p className="text-xs text-emerald-700 font-medium">{stat.sub} →</p>
            </Link>
          ))}
        </div>

        <section className="my-16">
          <h2 className="text-2xl font-bold text-stone-900 mb-8">{t.wingsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border-l-4 border-amber-700 shadow-sm flex flex-col justify-between">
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

            <div className="bg-white p-8 rounded-2xl border-l-4 border-emerald-700 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <HardHat className="w-7 h-7 text-emerald-700" />
                  <h3 className="text-xl font-bold">{t.adminTitle}</h3>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6">{t.adminDesc}</p>
              </div>
              <Link
                href="/portal/ceo"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:underline"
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
