// src/app/portal/ceo/page.tsx
'use client';
import { AuthGuard } from '@/components/AuthGuard';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    ShieldAlert,
    CheckCircle2,
    Lock,
    Unlock,
    FileCheck2,
    Building2,
} from 'lucide-react';

export default function CeoPortalPage() {
    const [ceoSigned, setCeoSigned] = useState<boolean>(false);
    const [treasurerSigned, setTreasurerSigned] = useState<boolean>(false);
    const [disbursed, setDisbursed] = useState<boolean>(false);

    const pendingMilestones = [
        {
            id: 'PO-CON-409',
            division: 'In-House Construction',
            item: 'Debre Tsion Sanctuary — Structural Steel & Roof Trusses',
            amount: '1,450,000 ETB',
            verifiedBy: 'Lead Civil Engineer (Site Photo + Lab Test Verified)',
            approved: true,
        },
        {
            id: 'PO-AGR-118',
            division: 'Rural Agriculture Trust',
            item: 'Arsi Highland Estate — Drip Irrigation & Grain Silo Equipment',
            amount: '820,000 ETB',
            verifiedBy: 'Regional Agronomist (Delivery Scan Verified)',
            approved: false,
        },
    ];

    const [milestones, setMilestones] = useState(pendingMilestones);

    const toggleMilestone = (id: string) => {
        setMilestones((prev) =>
            prev.map((m) => (m.id === id ? { ...m, approved: !m.approved } : m))
        );
    };

    const canDisburse = ceoSigned && treasurerSigned && !disbursed;

    return (
    <AuthGuard>
    <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-semibold text-amber-900 hover:underline"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <div className="flex items-center gap-4 text-sm font-semibold">
                        <Link href="/portal/clergy" className="text-amber-800 hover:underline">
                            Switch to Clergy Portal →
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                            <Building2 className="w-3.5 h-3.5" />
                            Administrative & Economic Wing • Lay Executive Access Only
                        </span>
                        <h1 className="text-3xl font-extrabold text-stone-900">
                            CEO & Lay Board Governance Portal
                        </h1>
                    </div>
                    <div className="bg-white border border-stone-200 px-4 py-2.5 rounded-xl text-xs">
                        <span className="text-stone-500 block">Constitutional Lock</span>
                        <span className="font-bold text-emerald-800">
                            Zero Clergy Signatory Access Enforced
                        </span>
                    </div>
                </div>

                {/* Dual-Signature Monthly Clergy Payroll Release */}
                <section className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5 mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-stone-900">
                                Monthly Clergy Equalization Payroll Batch (1,240 Clergy)
                            </h2>
                            <p className="text-sm text-stone-500">
                                Requires independent biometric/2FA sign-off from both the CEO and Lay CPA Treasurer.
                            </p>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-stone-500 block">Total Batch Payout</span>
                            <span className="text-2xl font-extrabold text-amber-900">14,850,000 ETB</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Signature 1: CEO */}
                        <div className="p-5 rounded-xl border border-stone-200 bg-stone-50 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase text-stone-500">Signatory 1: CEO</p>
                                <p className="font-bold text-stone-900">Executive Operations Approval</p>
                                <p className="text-xs text-stone-500 mt-1">
                                    Verifies active service logs across all 1,240 parishes
                                </p>
                            </div>
                            <button
                                type="button"
                                disabled={disbursed}
                                onClick={() => setCeoSigned(!ceoSigned)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${ceoSigned
                                        ? 'bg-emerald-700 text-white'
                                        : 'bg-white border border-stone-300 text-stone-800 hover:bg-stone-100'
                                    }`}
                            >
                                {ceoSigned ? '✓ CEO Signed' : 'Sign as CEO'}
                            </button>
                        </div>

                        {/* Signature 2: Lay CPA Treasurer */}
                        <div className="p-5 rounded-xl border border-stone-200 bg-stone-50 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase text-stone-500">
                                    Signatory 2: Lay CPA Treasurer
                                </p>
                                <p className="font-bold text-stone-900">Independent Financial Audit Approval</p>
                                <p className="text-xs text-stone-500 mt-1">
                                    Verifies Equalization Pool balance & Pay Matrix rules
                                </p>
                            </div>
                            <button
                                type="button"
                                disabled={disbursed}
                                onClick={() => setTreasurerSigned(!treasurerSigned)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${treasurerSigned
                                        ? 'bg-emerald-700 text-white'
                                        : 'bg-white border border-stone-300 text-stone-800 hover:bg-stone-100'
                                    }`}
                            >
                                {treasurerSigned ? '✓ Treasurer Signed' : 'Sign as Treasurer'}
                            </button>
                        </div>
                    </div>

                    {/* Release Action */}
                    {disbursed ? (
                        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900 text-sm font-semibold">
                            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                            Batch Disbursed! 14,850,000 ETB transferred directly to 1,240 clergy bank/mobile
                            accounts. Public ledger updated.
                        </div>
                    ) : (
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <p className="text-xs text-stone-500 flex items-center gap-1.5">
                                <ShieldAlert className="w-4 h-4 text-amber-700" />
                                {canDisburse
                                    ? 'Both signatures verified. Bank API unlocked.'
                                    : 'Bank API locked until both CEO and Treasurer sign.'}
                            </p>
                            <button
                                type="button"
                                disabled={!canDisburse}
                                onClick={() => setDisbursed(true)}
                                className={`px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition ${canDisburse
                                        ? 'bg-amber-800 text-white hover:bg-amber-900'
                                        : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                                    }`}
                            >
                                {canDisburse ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                Execute Direct-Deposit Payroll Run
                            </button>
                        </div>
                    )}
                </section>

                {/* Enterprise Milestone Escrow Releases */}
                <section className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                    <div className="flex items-center gap-2 mb-6">
                        <FileCheck2 className="w-6 h-6 text-amber-700" />
                        <h2 className="text-xl font-bold text-stone-900">
                            Enterprise Division Purchase Orders & Milestone Releases
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {milestones.map((m) => (
                            <div
                                key={m.id}
                                className="p-5 rounded-xl border border-stone-200 flex flex-wrap items-center justify-between gap-4"
                            >
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-mono text-stone-400">{m.id}</span>
                                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700">
                                            {m.division}
                                        </span>
                                    </div>
                                    <p className="font-bold text-stone-900">{m.item}</p>
                                    <p className="text-xs text-emerald-700 mt-1">{m.verifiedBy}</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="font-extrabold text-stone-900">{m.amount}</span>
                                    <button
                                        type="button"
                                        onClick={() => toggleMilestone(m.id)}
                                        className={`px-4 py-2 rounded-lg text-xs font-bold transition ${m.approved
                                                ? 'bg-emerald-100 text-emerald-900'
                                                : 'bg-amber-800 text-white hover:bg-amber-900'
                                            }`}
                                    >
                                        {m.approved ? '✓ Escrow Released' : 'Approve & Release'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    </AuthGuard>
  );
}
