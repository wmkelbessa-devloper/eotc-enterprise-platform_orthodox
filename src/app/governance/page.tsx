'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ShieldCheck,
    Scale,
    Lock,
    Landmark,
    FileText,
    Printer,
    Globe,
    CheckCircle2,
    ArrowRight,
} from 'lucide-react';
import { EotcLogo } from '@/components/EotcLogo';

export default function GovernanceCharterPage() {
    const [lang, setLang] = useState<'en' | 'am'>('en');

    const content = {
        en: {
            toggle: 'አማርኛ',
            printBtn: 'Print / Save Charter PDF',
            badge: 'Constitutional Bylaws & Fiduciary Charter • Ratified Governance Framework',
            title: 'Constitutional Charter & Two-Wing Bylaws',
            subtitle:
                'A binding institutional framework honoring the sacred spiritual headship of our Church Fathers while establishing an independent, CPA-audited lay administration for finance, rural clergy equalization, and economic enterprises.',
            articles: [
                {
                    num: 'Article I',
                    title: 'Sacred Headship & Spiritual Sovereignty',
                    summary:
                        'The Patriarch, Archbishops, and Head Priests hold supreme, inviolable authority over liturgical worship, sacraments, ordination, theological education, and pastoral care. Clergy are honored as spiritual fathers and are permanently relieved of administrative, procurement, and cash-handling burdens.',
                    clause: 'Canon Protection Clause: No lay board member may ever intervene in liturgical, doctrinal, or ordination decisions.',
                },
                {
                    num: 'Article II',
                    title: 'The Constitutional Firewall (Two-Wing Separation)',
                    summary:
                        'All financial, engineering, agricultural, healthcare, and payroll operations are legally ring-fenced inside the Administrative & Economic Wing (Astedadar ena Limat), governed by a credentialed Board of Lay Professionals (CPAs, Civil Engineers, Agronomists, and Legal Counsel).',
                    clause: 'Zero-Cash-Handling Rule: Ordained clergy hold zero signatory authority over bank accounts, escrow pools, or vendor contracts.',
                },
                {
                    num: 'Article III',
                    title: 'The 70/30 Clergy Equalization Mandate',
                    summary:
                        'To end rural priest poverty, 70% of local parish tithes (Asrat) and offerings remain in the local parish operating pool, while 30%—together with 100% of Diaspora Equalization gifts—flows automatically into the Central Clergy Equalization Pool to pay standardized salaries and a +25% Rural Hardship Bonus.',
                    clause: 'Direct Deposit Guarantee: Monthly stipends transfer directly to verified clergy bank or mobile-money accounts on the 1st of every month.',
                },
                {
                    num: 'Article IV',
                    title: 'Dual-Signature Escrow & External CPA Audits',
                    summary:
                        'Every outgoing disbursement requires independent two-factor cryptographic sign-off from both the Chief Executive Officer (CEO) and the Lay CPA Treasurer. All restricted pools are audited quarterly by an independent external accounting firm with results published on the live Audit Ledger.',
                    clause: 'Donor Restriction Lock: Funds tagged to Construction, Agriculture, or Clergy Salaries cannot be diverted to any other purpose.',
                },
                {
                    num: 'Article V',
                    title: 'In-House Enterprise & Land Trust Stewardship',
                    summary:
                        'Church-owned land and development capital are managed through dedicated professional divisions—In-House Construction (eliminating external contractor markups), Commercial Agriculture Trusts, Schools, and Clinics—reinvesting 50% of net surpluses into endowment growth and 20% into rural clergy support.',
                    clause: 'Milestone Escrow Release: Construction and farm equipment funds release only upon verified engineering or agronomist inspection.',
                },
            ],
            ctaTitle: 'Verify Governance in Action',
            ctaLedger: 'Inspect Live Audit Ledger',
            ctaGive: 'Contribute to a Restricted Pool',
        },
        am: {
            toggle: 'English',
            printBtn: 'ቻርተሩን ያትሙ / PDF ያስቀምጡ',
            badge: 'ሕገ-መንግሥታዊ መተዳደሪያ ደንብ • የተረጋገጠ የአስተዳደር ማዕቀፍ',
            title: 'ሕገ-መንግሥታዊ ቻርተርና የሁለት ክንፍ መተዳደሪያ ደንብ',
            subtitle:
                'የቤተክርስቲያን አባቶችን መንፈሳዊ መሪነት እያከበረ፤ ፋይናንስን፣ የገጠር ካህናት እኩል ደመወዝንና የልማት ተቋማትን በባለሙያ ምእመናን ቦርድና በውጭ ኦዲተር ቁጥጥር ሥር የሚያደርግ ሕጋዊ ማዕቀፍ።',
            articles: [
                {
                    num: 'አንቀጽ 1',
                    title: 'መንፈሳዊ መሪነትና ቀኖናዊ ልዕልና',
                    summary:
                        'ፓትርያርኩ፣ ሊቃነ ጳጳሳትና አስተዳዳሪ ካህናት በቅዳሴ፣ በምሥጢራት፣ በክህነትና በትምህርተ ሃይማኖት ላይ ሙሉ መንፈሳዊ ሥልጣን አላቸው። ካህናት ከገንዘብ አያያዝና ከአስተዳደር ጫና ሙሉ በሙሉ ነፃ ሆነው መንፈሳዊ አገልግሎታቸውን ብቻ ይፈጽማሉ።',
                    clause: 'የቀኖና ጥበቃ ድንጋጌ፡ ማንኛውም የአስተዳደር ቦርድ አባል በመንፈሳዊና ቀኖናዊ ጉዳዮች ላይ ጣልቃ መግባት አይችልም።',
                },
                {
                    num: 'አንቀጽ 2',
                    title: 'ሕገ-መንግሥታዊ ክፍፍል (የሁለት ክንፍ መርሕ)',
                    summary:
                        'የፋይናንስ፣ የግንባታ፣ የእርሻ፣ የጤናና የደመወዝ ክፍያ ሥራዎች በሙሉ በሙያቸው በተመሰከረላቸው ምእመናን ቦርድ (ኦዲተሮች፣ መሐንዲሶች፣ የግብርናና የሕግ ባለሙያዎች) በሚመራው የአስተዳደርና ልማት ክንፍ ሥር ይከናወናሉ።',
                    clause: 'ገንዘብ ያለመያዝ ሕግ፡ ካህናት በባንክ ሂሳቦች ወይም በግዢ ውሎች ላይ ፈራሚ አይሆኑም።',
                },
                {
                    num: 'አንቀጽ 3',
                    title: 'የ70/30 የገጠር ካህናት ደመወዝ ማስተካከያ',
                    summary:
                        'የገጠር ካህናትን ችግር ለመቅረፍ 70% የአጥቢያ አሥራትና ሙዳየ ምጽዋት ለአጥቢያው ሥራ ማስኬጃ ሲውል፤ 30% እንዲሁም 100% የዲያስፖራ ድጋፍ በቀጥታ ወደ ማዕከላዊ የካህናት ፈንድ ገብቶ ለገጠር ካህናት የ25% ተጨማሪ አበል ጋር በባንክ ይከፈላል።',
                    clause: 'ቀጥታ የባንክ ክፍያ፡ ወርሃዊ ደመወዝ በየወሩ መጀመሪያ ቀን በቀጥታ ወደ ካህናቱ የባንክ ሂሳብ ይገባል።',
                },
                {
                    num: 'አንቀጽ 4',
                    title: 'የሁለት ፊርማ ቁጥጥርና የውጭ ኦዲት',
                    summary:
                        'ማንኛውም ወጪ የሚፈጸመው በዋና ሥራ አስፈጻሚውና በዋና ኦዲተር/ገንዘብ ያዥ (CPA) ጥምር ዲጂታል ፊርማ ብቻ ነው። ሁሉም ሂሳቦች በየሩብ ዓመቱ በነፃ የውጭ ኦዲተር ተመርምረው በቀጥታ የሂሳብ መዝገብ ላይ ይፋ ይሆናሉ።',
                    clause: 'የለጋሾች ፈንድ ጥበቃ፡ ለግንባታ፣ ለእርሻ ወይም ለካህናት ደመወዝ የተሰጠ ገንዘብ ለሌላ ዓላማ ሊውል አይችልም።',
                },
                {
                    num: 'አንቀጽ 5',
                    title: 'የራስ አቅም ግንባታና የእርሻ ልማት አስተዳደር',
                    summary:
                        'የቤተክርስቲያን መሬቶችና የልማት ካፒታል በራስ መሐንዲሶች ግንባታ ድርጅት (ያለ ውጭ ተቋራጭ ትርፍ)፣ በዘመናዊ እርሻ፣ በትምህርት ቤቶችና በሆስፒታሎች ለምተው 50% ትርፋቸው ለተቋሙ ማስፋፊያ 20% ደግሞ ለገጠር ካህናት ይውላል።',
                    clause: 'በምዕራፍ የተረጋገጠ ክፍያ፡ የግንባታና የእርሻ ገንዘብ የሚለቀቀው ሥራው በባለሙያ ሲረጋገጥ ብቻ ነው።',
                },
            ],
            ctaTitle: 'ግልጽ አስተዳደሩን በተግባር ይመልከቱ',
            ctaLedger: 'የቀጥታ የሂሳብ መዝገብ ይመልከቱ',
            ctaGive: 'ለተመረጠ ፈንድ ድጋፍ ያድርጉ',
        },
    };

    const t = content[lang];

    return (
        <div className="min-h-screen bg-[#F7F3EB] text-[#2A1E17]">
            {/* Charter Header Banner */}
            <div className="bg-gradient-to-br from-[#EFE6D5] via-[#F7F3EB] to-[#E8DEC8] border-b border-amber-900/15 py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2E5A44] text-amber-100 text-xs font-bold">
                            <Scale className="w-3.5 h-3.5" />
                            {t.badge}
                        </span>

                        <div className="flex items-center gap-3 print:hidden">
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#8C3B19] bg-white/90 text-[#8C3B19] text-xs font-bold hover:bg-[#8C3B19] hover:text-white transition"
                            >
                                <Printer className="w-3.5 h-3.5" />
                                {t.printBtn}
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#2A1E17] bg-white/90 text-[#2A1E17] text-xs font-bold hover:bg-[#2A1E17] hover:text-amber-200 transition"
                            >
                                <Globe className="w-3.5 h-3.5" />
                                {t.toggle}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <EotcLogo className="w-14 h-14 shrink-0 hidden sm:block" />
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#2A1E17] mb-3">
                                {t.title}
                            </h1>
                            <p className="text-base md:text-lg text-[#524035] leading-relaxed max-w-3xl">
                                {t.subtitle}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Articles & Fiduciary Bylaws */}
            <main className="max-w-5xl mx-auto px-6 py-12 space-y-6">
                {t.articles.map((art, idx) => (
                    <article
                        key={idx}
                        className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-7 shadow-sm"
                    >
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className="px-3 py-1 rounded-lg bg-[#2A1E17] text-amber-300 text-xs font-extrabold tracking-wider uppercase">
                                {art.num}
                            </span>
                            <h2 className="text-xl font-bold text-[#2A1E17]">{art.title}</h2>
                        </div>

                        <p className="text-[#4A3B32] leading-relaxed mb-4">{art.summary}</p>

                        <div className="p-3.5 rounded-xl bg-[#F7F3EB] border border-amber-800/20 flex items-start gap-2.5 text-xs font-semibold text-[#2E5A44]">
                            <Lock className="w-4 h-4 text-[#8C3B19] shrink-0 mt-0.5" />
                            <span>{art.clause}</span>
                        </div>
                    </article>
                ))}

                {/* Institutional Donor & Synod Verification Box */}
                <section className="bg-[#2A1E17] text-[#F7F3EB] rounded-2xl p-8 border border-amber-700/40 shadow-md flex flex-wrap items-center justify-between gap-6 print:hidden">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-2">
                            <FileText className="w-4 h-4" />
                            <span>{t.ctaTitle}</span>
                        </div>
                        <p className="text-sm text-stone-300">
              Every bylaw above is enforced directly in software—through restricted database pools,
              automated rural pay matrices, and dual-signature approval locks.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/transparency"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 text-white text-sm font-bold hover:bg-amber-500 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              {t.ctaLedger}
            </Link>
            <Link
              href="/give"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-amber-400/50 text-amber-200 text-sm font-bold hover:bg-amber-950 transition"
            >
              {t.ctaGive}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
