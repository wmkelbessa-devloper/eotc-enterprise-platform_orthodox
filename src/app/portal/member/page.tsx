'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
    Music,
    Users,
    HeartHandshake,
    BookOpen,
    CheckCircle2,
    Landmark,
    ShieldCheck,
    Database,
    Loader2,
} from 'lucide-react';
import { AuthGuard } from '@/components/AuthGuard';
import { supabase } from '@/lib/supabase-browser';

function MemberPortalContent() {
    const searchParams = useSearchParams();
    const initialProgram = searchParams.get('program') || 'MEZMUR_CHOIR';

    const [userId, setUserId] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState<string>('');
    const [parishCode, setParishCode] = useState<string>(
        searchParams.get('parish') || 'EOTC-PDX-001'
    );
    const [enrolledIds, setEnrolledIds] = useState<string[]>([initialProgram]);
    const [tithePledge, setTithePledge] = useState<number>(100);
    const [savingId, setSavingId] = useState<string | null>(null);
    const [syncedWithDb, setSyncedWithDb] = useState<boolean>(false);

    const parishNames: Record<string, string> = {
        'EOTC-PDX-001': 'St. Mary Ethiopian Orthodox Church (Portland, OR)',
        'EOTC-ADD-004': 'Bole Medhanealem Cathedral (Addis Ababa)',
        'EOTC-SHW-042': 'Debre Tsion Kidus Mikael Rural Parish (North Shewa)',
        'EOTC-DC-009': 'Debre Selam Kidist Mariam (Washington, DC)',
    };

    useEffect(() => {
        supabase.auth.getSession().then(async ({ data }) => {
            const user = data.session?.user;
            if (!user) return;

            const resolvedParish =
                searchParams.get('parish') ||
                (user.user_metadata?.parish_code as string) ||
                'EOTC-PDX-001';

            setUserId(user.id);
            setUserEmail(user.email || '');
            setParishCode(resolvedParish);

            const res = await fetch(
                `/api/enrollments?userId=${user.id}&parishCode=${resolvedParish}`
            );
            const json = await res.json();
            if (json.enrollments && json.enrollments.length > 0) {
                setEnrolledIds(json.enrollments.map((e: { program_code: string }) => e.program_code));
                const titheRow = json.enrollments.find(
                    (e: { program_code: string; monthly_tithe_pledge: number }) =>
                        e.program_code === 'GENERAL_TITHE'
                );
                if (titheRow && titheRow.monthly_tithe_pledge > 0) {
                    setTithePledge(Number(titheRow.monthly_tithe_pledge));
                }
                setSyncedWithDb(true);
            }
        });
    }, [searchParams]);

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

    const handleToggleEnrollment = async (programId: string) => {
        const isCurrentlyEnrolled = enrolledIds.includes(programId);
        const action = isCurrentlyEnrolled ? 'LEAVE' : 'JOIN';

        setSavingId(programId);
        try {
            if (userId) {
                const res = await fetch('/api/enrollments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        userId,
                        userEmail,
                        parishCode,
                        programCode: programId,
                        action,
                        monthlyTithePledge: programId === 'GENERAL_TITHE' ? tithePledge : 0,
                    }),
                });
                if (res.ok) {
                    setSyncedWithDb(true);
                }
            }

            setEnrolledIds((prev) =>
                isCurrentlyEnrolled ? prev.filter((item) => item !== programId) : [...prev, programId]
            );
        } finally {
            setSavingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F3EB] text-[#2A1E17]">
            <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
                <div className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-7 shadow-sm flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                                <Landmark className="w-3.5 h-3.5" />
                                Active Home Parish • {parishCode}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                                <Database className="w-3 h-3" />
                                {syncedWithDb ? 'Saved in PostgreSQL' : 'Ready to Sync'}
                            </span>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-[#2A1E17]">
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

                <section>
                    <h2 className="text-xl font-bold text-[#2A1E17] mb-2">
                        Parish Programs, Fellowships & Membership Groups
                    </h2>
                    <p className="text-sm text-stone-600 mb-6">
                        Enroll in your parish’s spiritual education, choir, or community service groups below.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {parishPrograms.map((program) => {
                            const Icon = program.icon;
                            const isEnrolled = enrolledIds.includes(program.id);
                            const isSaving = savingId === program.id;

                            return (
                                <div
                                    key={program.id}
                                    className={`bg-[#FFFDF9] rounded-2xl border-2 p-6 shadow-sm flex flex-col justify-between transition ${isEnrolled ? 'border-[#2E5A44]' : 'border-[#D8CBB8]'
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

                                        <h3 className="font-bold text-lg text-[#2A1E17] mb-1">{program.title}</h3>
                                        <p className="text-xs font-semibold text-amber-800 mb-2">{program.schedule}</p>
                                        <p className="text-xs text-stone-600 mb-3">
                                            <strong>Spiritual Lead:</strong> {program.lead}
                                        </p>

                                        {program.id === 'GENERAL_TITHE' && (
                                            <div className="mb-4 p-3 rounded-xl bg-[#F7F3EB] border border-amber-800/20">
                                                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                                                    Monthly Asrat Tithe Pledge ($ USD)
                                                </label>
                                                <input
                                                    type="number"
                                                    min={5}
                                                    value={tithePledge}
                                                    onChange={(e) => setTithePledge(Number(e.target.value))}
                                                    className="w-full rounded-lg border border-stone-300 p-2 text-xs font-bold bg-white"
                                                />
                                            </div>
                                        )}

                                        <p className="text-xs text-stone-500 bg-[#F7F3EB] p-2.5 rounded-lg border border-stone-200/60 mb-5">
                                            {program.feeLabel}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            disabled={isSaving}
                                            onClick={() => handleToggleEnrollment(program.id)}
                                            className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${isEnrolled
                                                ? 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                                : 'bg-[#8C3B19] text-white hover:bg-[#702D11]'
                                                }`}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Saving...
                        </>
                      ) : isEnrolled ? (
                        'Leave Group'
                      ) : (
                        'Join & Save to Parish'
                      )}
                    </button>
                    <Link
                      href="/give"
                      className="px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-xs font-bold text-stone-800 hover:bg-stone-50 transition"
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
