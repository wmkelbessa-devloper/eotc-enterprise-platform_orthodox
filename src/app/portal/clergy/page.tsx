// src/app/portal/clergy/page.tsx
'use client';
import { AuthGuard } from '@/components/AuthGuard';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, Landmark, CheckCircle2, Calendar } from 'lucide-react';
import { calculateClergyMonthlyPay } from '@/lib/payroll-engine';

export default function ClergyPortalPage() {
    const [verifiedThisMonth, setVerifiedThisMonth] = useState<boolean>(true);

    const clergyProfile = {
        digitalClergyId: 'EOTC-CLG-00842',
        fullName: 'Kesis Gebremedhin Tadesse',
        parishName: 'Debre Tsion Kidus Mikael Rural Parish (North Shewa)',
        rank: 'KESIS' as const,
        parishTier: 'RURAL_HARDSHIP' as const,
        yearsOfService: 12,
        dependentsCount: 4,
        isActiveVerified: verifiedThisMonth,
        bankAccountMasked: 'CBE •••• 8941',
    };

    const payslip = calculateClergyMonthlyPay(clergyProfile);

    return (
    <AuthGuard>
    <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-semibold text-amber-900 hover:underline"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <Link href="/portal/ceo" className="text-xs font-semibold text-stone-500 hover:text-stone-800">
                        CEO Governance Portal →
                    </Link>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
                {/* Clergy Digital ID Card */}
                <div className="bg-white rounded-2xl border border-stone-200 p-7 shadow-sm flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                            <BadgeCheck className="w-4 h-4" />
                            Spiritual Wing Registry • {clergyProfile.digitalClergyId}
                        </span>
                        <h1 className="text-2xl font-extrabold text-stone-900">{clergyProfile.fullName}</h1>
                        <p className="text-sm text-stone-600 mt-1">{clergyProfile.parishName}</p>
                        <p className="text-xs text-stone-500 mt-1">
                            Rank: <strong>{clergyProfile.rank}</strong> • Service:{' '}
                            <strong>{clergyProfile.yearsOfService} Years</strong> • Tier:{' '}
                            <strong className="text-emerald-700">Rural Hardship (+25%)</strong>
                        </p>
                    </div>

                    <div className="bg-stone-50 border border-stone-200 p-4 rounded-xl text-sm space-y-2">
                        <p className="text-xs font-semibold text-stone-500">Monthly Service Verification</p>
                        <button
                            type="button"
                            onClick={() => setVerifiedThisMonth(!verifiedThisMonth)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${verifiedThisMonth
                                    ? 'bg-emerald-700 text-white'
                                    : 'bg-amber-100 text-amber-900'
                                }`}
                        >
                            {verifiedThisMonth ? '✓ Verified Active for Current Month' : 'Pending Verification'}
                        </button>
                    </div>
                </div>

                {/* Guaranteed Monthly Payslip */}
                <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 mb-6">
                        <div className="flex items-center gap-2">
                            <Landmark className="w-5 h-5 text-amber-700" />
                            <h2 className="text-lg font-bold text-stone-900">
                                Guaranteed Direct-Deposit Payslip
                            </h2>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                            <Calendar className="w-4 h-4 text-amber-700" />
                            Auto-Deposited 1st of Month to {clergyProfile.bankAccountMasked}
                        </span>
                    </div>

                    {payslip.status === 'HOLD_PENDING_VERIFICATION' ? (
                        <div className="p-6 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
                            <strong>Payout On Hold:</strong> Awaiting 1-click monthly service confirmation from
                            your local parish coordinator. Click the verification button above to simulate active
                            status.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-stone-600">Standardized Rank Base Pay (Kesis)</span>
                                <span className="font-bold">{payslip.basePay.toLocaleString()} ETB</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-stone-600">
                                    Tenure Increment ({clergyProfile.yearsOfService} yrs × 2%)
                                </span>
                                <span className="font-bold">+{payslip.tenureBonus.toLocaleString()} ETB</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-stone-600">
                                    Family Support Allowance ({clergyProfile.dependentsCount} dependents)
                                </span>
                                <span className="font-bold">+{payslip.familyAllowance.toLocaleString()} ETB</span>
                            </div>
                            <div className="flex justify-between text-sm text-emerald-800 font-semibold">
                                <span>Rural Hardship Equalization Bonus (+25%)</span>
                                <span>+{payslip.ruralHardshipBonus.toLocaleString()} ETB</span>
                            </div>

                            <div className="border-t border-stone-300 pt-4 mt-4 flex items-center justify-between">
                                <span className="font-extrabold text-stone-900">Net Direct Bank Deposit</span>
                                <span className="text-3xl font-extrabold text-amber-900">
                                    {payslip.totalNetPay.toLocaleString()} ETB
                                </span>
                            </div>

                            <p className="text-xs text-stone-500 pt-2 flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                                Paid directly from Central Clergy Equalization Pool—zero parish middlemen.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    </AuthGuard>
  );
}
