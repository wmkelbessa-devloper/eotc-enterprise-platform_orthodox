'use client';
import { AuthGuard } from '@/components/AuthGuard';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
    ArrowLeft,
    Music,
    Users,
    HeartHandshake,
    BookOpen,
    CheckCircle2,
    Landmark,
    ShieldCheck,
} from 'lucide-react';

function MemberPortalContent() {
    const searchParams = useSearchParams();
    const parishCode = searchParams.get('parish') || 'EOTC-PDX-001';
    const initialProgram = searchParams.get('program') || 'MEZMUR_CHOIR';

    const [enrolledIds, setEnrolledIds] = useState<string[]>([initialProgram]);

    const parishNames: Record<string, string> = {
        'EOTC-PDX-001': 'St. Mary Ethiopian Orthodox Church (Portland, OR)',
        'EOTC-ADD-004': 'Bole Medhanealem Cathedral (Addis Ababa)',
        'EOTC-SHW-042': 'Debre Tsion Kidus Mikael Rural Parish (North Shewa)',
        'EOTC-DC-009': 'Debre Selam Kidist Mariam (Washington, DC)',
    };

    const parishPrograms = [
        {
            id: 'MEZMUR_CHOIR',
            title: 'Mezmur Singing & Liturgical Choir (መዘምራን)',
            schedule: 'Saturdays 4:00 PM & Sundays 9:30 AM • Sanctuary Hall',
            lead: 'Memhir Tesfaye Alemu (Certified Zema & Begena Instructor)',
            feeLabel: 'Free for Active Tithe Members ($20/mo optional uniform & instrument fund)',
            icon: Music,
        },
        {
            id: 'YOUTH_SENBET',
            title: 'Youth Sunday School (ሰንበት ትምህርት ቤት)',
            schedule: 'Sundays 10:30 AM • Youth Education Wing',
            lead: 'Diyakon Dawit Girma',
            feeLabel: 'Included in Parish Membership',
            icon: Users,
        },
        {
            id: 'ELDERS_FELLOWSHIP',
            title: 'Elders Prayer & Heritage Fellowship (የአረጋውያን ማኅበር)',
            schedule: 'Wednesdays & Fridays 8:00 AM • Parish Community Hall',
            lead: 'Kesis Berhanu Mekonnen',
            feeLabel: 'Included in Parish Membership',
            icon: BookOpen,
        },
        {
            id: 'GENERAL_TITHE',
            title: 'Monthly Membership & Tithe (አሥራት) Steward',
            schedule: '1st of Every Month • Automated 70% Local / 30% Rural Clergy Split',
            lead: 'Administered by Lay Parish Treasury (Zero Clergy Cash Handling)',
            feeLabel: 'Custom Fixed Amount or % of Monthly Income',
            icon: HeartHandshake,
        },
    ];

    const toggleEnrollment = (id: string) => {
        setEnrolledIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-semibold text-amber-900 hover:underline"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <div className="flex items-center gap-4 text-sm font-semibold">
                        <Link href="/login" className="text-stone-600 hover:text-amber-900">
                            Switch Parish / Log Out
                        </Link>
                        <Link
                            href="/give"
                            className="px-3.5 py-1.5 rounded-lg bg-amber-800 text-white hover:bg-amber-900 transition"
                        >
                            Pay Tithe / Program Fee
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
                {/* Home Parish Banner */}
                <div className="bg-white rounded-2xl border border-stone-200 p-7 shadow-sm flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                            <Landmark className="w-3.5 h-3.5" />
                            Active Home Parish • {parishCode}
                        </span>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-stone-900">
                            {parishNames[parishCode] || parishCode}
                        </h1>
                        <p className="text-sm text-stone-600 mt-1">
                            Manage your spiritual group enrollments and monthly <em>Asrat</em> (tithe)
                            contributions.
                        </p>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs max-w-xs">
                        <p className="font-bold text-emerald-900 flex items-center gap-1.5 mb-1">
                            <ShieldCheck className="w-4 h-4 text-emerald-700" />
                            Automatic 70/30 Equalization
                        </p>
                        <p className="text-emerald-800">
                            70% of your tithe supports your local parish; 30% transfers automatically to pay rural
                            priests and deacons.
                        </p>
                    </div>
                </div>

                {/* Parish Spiritual Programs & Fellowships */}
                <section>
                    <h2 className="text-xl font-bold text-stone-900 mb-2">
                        Parish Programs, Fellowships & Membership Groups
                    </h2>
                    <p className="text-sm text-stone-600 mb-6">
                        Enroll in your parish’s spiritual education, choir, or community service groups below.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {parishPrograms.map((program) => {
                            const Icon = program.icon;
                            const isEnrolled = enrolledIds.includes(program.id);

                            return (
                                <div
                                    key={program.id}
                                    className={`bg-white rounded-2xl border-2 p-6 shadow-sm flex flex-col justify-between transition ${isEnrolled ? 'border-emerald-700' : 'border-stone-200'
                                        }`}
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-4">
                                            <div className="p-3 rounded-xl bg-amber-50 text-amber-800">
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            {isEnrolled && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    Enrolled
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="font-bold text-lg text-stone-900 mb-1">{program.title}</h3>
                                        <p className="text-xs font-semibold text-amber-800 mb-2">{program.schedule}</p>
                                        <p className="text-xs text-stone-600 mb-3">
                                            <strong>Spiritual Lead:</strong> {program.lead}
                                        </p>
                                        <p className="text-xs text-stone-500 bg-stone-50 p-2.5 rounded-lg border border-stone-100 mb-5">
                                            {program.feeLabel}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => toggleEnrollment(program.id)}
                                            className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition ${isEnrolled
                                                    ? 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                                    : 'bg-amber-800 text-white hover:bg-amber-900'
                                                }`}
                                        >
                                            {isEnrolled ? 'Leave Group' : 'Join Program'}
                                        </button>
                                        <Link
                                            href="/give"
                                            className="px-4 py-2.5 rounded-lg border border-stone-300 text-xs font-bold text-stone-800 hover:bg-stone-50 transition"
                                        >
                                            Contribute
                                        </Link>
                                    </div>
                                </div>
  );
})}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default function MemberPortalPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<div className="p-12 text-center text-stone-500">Loading Parish Portal...</div>}>
        <MemberPortalContent />
      </Suspense>
    </AuthGuard>
  );
}
