// src/app/page.tsx
'use client';

import React, { useState } from 'react';
import { ShieldCheck, Landmark, HardHat, Globe } from 'lucide-react';

export default function HomePage() {
  const [lang, setLang] = useState<'en' | 'am'>('en');

  const content = {
    en: {
      toggle: 'አማርኛ',
      badge: 'Constitutional Two-Wing Governance • 100% Digital Transparency',
      heroTitle: 'Uniting Sacred Tradition with Modern Institutional Excellence',
      heroSub:
        'Our Church Fathers lead spiritually as honored heads, while an independent board of lay professionals manages finance, equalized rural clergy payroll, in-house construction, and agricultural enterprises.',
      ctaPrimary: 'Support Rural Clergy Pool',
      ctaSecondary: 'Explore Live Audit Ledger',
      stats: [
        { label: 'Rural Clergy Equalized', value: '1,240', sub: '100% Direct Deposit' },
        { label: 'Active Farm & Land Projects', value: '38', sub: 'Self-Sustaining Trusts' },
        { label: 'In-House Construction Sites', value: '14', sub: 'Zero Contractor Markup' },
        { label: 'Cash Leakage', value: '0.00%', sub: 'Dual-Signature Audited' },
      ],
      wingsTitle: 'The Constitutional Firewall: Two Wings, Zero Conflict',
      spiritualTitle: '1. Spiritual Wing (Menfesawi Agelglot)',
      spiritualDesc:
        'Led by the Patriarch, Bishops, and Head Priests. Holds supreme authority over liturgy, sacraments, ordination, and spiritual education—with zero cash handling or administrative burden.',
      adminTitle: '2. Administrative & Economic Wing (Astedadar ena Limat)',
      adminDesc:
        'Led by a credentialed Lay Board and CEO (CPAs, Engineers, Agronomists). Manages the 70/30 Equalization Treasury, automated clergy payroll, construction corp, farms, schools, and hospitals.',
    },
    am: {
      toggle: 'English',
      badge: 'ሕገ-መንግሥታዊ የሁለት ክንፍ አስተዳደር • 100% ዲጂታል ግልጽነት',
      heroTitle: 'መንፈሳዊ ትውፊትን ከዘመናዊ የተቋም አስተዳደር ጋር ማዋሃድ',
      heroSub:
        'የቤተክርስቲያን አባቶች በመንፈሳዊ መሪነት ሲያገለግሉ፤ በሙያቸው የተመሰከረላቸው ምእመናን ቦርድ ደግሞ ፋይናንስን፣ የገጠር ካህናት እኩል ደመወዝን፣ የግንባታ ድርጅትንና የእርሻ ልማትን በግልጽነት ያስተዳድራል።',
      ctaPrimary: 'የገጠር ካህናት ፈንድን ይደግፉ',
      ctaSecondary: 'የቀጥታ የሂሳብ መዝገብ ይመልከቱ',
      stats: [
        { label: 'ደመወዝ የተስተካከለላቸው የገጠር ካህናት', value: '1,240', sub: '100% በባንክ የሚከፈል' },
        { label: 'የእርሻና መሬት ልማት ፕሮጀክቶች', value: '38', sub: 'ራሳቸውን የቻሉ ተቋማት' },
        { label: 'በራስ አቅም የሚገነቡ ሕንፃዎች', value: '14', sub: 'ያለ ውጭ ተቋራጭ ወጪ' },
        { label: 'የገንዘብ ብክነት', value: '0.00%', sub: 'በሁለት ፊርማ የተረጋገጠ' },
      ],
      wingsTitle: 'ሕገ-መንግሥታዊ ክፍፍል፡ ሁለት ክንፎች፣ ዜሮ የጥቅም ግጭት',
      spiritualTitle: '1. መንፈሳዊ አገልግሎት ክንፍ',
      spiritualDesc:
        'በፓትርያርኩ፣ በጳጳሳትና በአስተዳዳሪ ካህናት ይመራል። ቅዳሴን፣ ምሥጢራትን፣ ክህነትንና ትምህርተ ሃይማኖትን ብቻ ይመራል፤ ምንም ዓይነት ገንዘብ አይይዝም።',
      adminTitle: '2. አስተዳደርና ኢኮኖሚ ልማት ክንፍ',
      adminDesc:
        'በባለሙያዎች ቦርድና ዋና ሥራ አስፈጻሚ (ኦዲተሮች፣ መሐንዲሶች፣ የግብርና ባለሙያዎች) ይመራል። የካህናት ደመወዝን፣ ግንባታን፣ እርሻን፣ ትምህርት ቤቶችንና ሆስፒታሎችን ያስተዳድራል።',
    },
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg text-amber-900">
            <Landmark className="w-6 h-6 text-amber-700" />
            <span>EOTC Institutional & Development Trust</span>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-700 text-amber-900 font-medium hover:bg-amber-50 transition"
          >
            <Globe className="w-4 h-4" />
            {t.toggle}
          </button>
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
            <button className="px-6 py-3 rounded-lg bg-amber-800 text-white font-semibold hover:bg-amber-900 transition">
              {t.ctaPrimary}
            </button>
            <button className="px-6 py-3 rounded-lg border border-stone-300 bg-white text-stone-800 font-semibold hover:bg-stone-100 transition">
              {t.ctaSecondary}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-16">
          {t.stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <p className="text-sm font-medium text-stone-500">{stat.label}</p>
              <p className="text-3xl font-bold text-amber-900 my-2">{stat.value}</p>
              <p className="text-xs text-emerald-700 font-medium">{stat.sub}</p>
            </div>
          ))}
        </div>

        <section className="my-16">
          <h2 className="text-2xl font-bold text-stone-900 mb-8">{t.wingsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border-l-4 border-amber-700 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-7 h-7 text-amber-700" />
                <h3 className="text-xl font-bold">{t.spiritualTitle}</h3>
              </div>
              <p className="text-stone-600 leading-relaxed">{t.spiritualDesc}</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border-l-4 border-emerald-700 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <HardHat className="w-7 h-7 text-emerald-700" />
                <h3 className="text-xl font-bold">{t.adminTitle}</h3>
              </div>
              <p className="text-stone-600 leading-relaxed">{t.adminDesc}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
