// src/app/transparency/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calculator, CheckCircle2, Lock, PieChart, Database } from 'lucide-react';
import {
    calculateClergyMonthlyPay,
    SpiritualRank,
    ParishTier,
} from '@/lib/payroll-engine';

interface PoolRecord {
    code: string;
    name_en: string;
    rule?: string;
    current_balance: number;
    status?: string;
}

export default function TransparencyPage() {
    const [rank, setRank] = useState<SpiritualRank>('KESIS');
    const [parishTier, setParishTier] = useState<ParishTier>('RURAL_HARDSHIP');
    const [yearsOfService, setYearsOfService] = useState<number>(8);
    const [dependentsCount, setDependentsCount] = useState<number>(3);

    const [pools, setPools] = useState<PoolRecord[]>([]);
    const [dataSource, setDataSource] = useState<string>('LOADING');

    useEffect(() => {
        fetch('/api/pools')
            .then((res) => res.json())
            .then((data) => {
                setPools(data.pools || []);
                setDataSource(data.source || 'SEED_PREVIEW');
            })
            .catch(() => setDataSource('SEED_PREVIEW'));
    }, []);

    const payslip = calculateClergyMonthlyPay({
        digitalClergyId: 'EOTC-CLG-00842',
        fullName: 'Kesis Gebremedhin Tadesse',
        rank,
        parishTier,
        yearsOfService,
        dependentsCount,
        isActiveVerified: true,
    });

    return (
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
                        <Database className="w-3.5 h-3.5" />
                        {dataSource === 'LIVE_POSTGRESQL'
                            ? 'Connected: Live PostgreSQL Ledger'
                            : 'Audit Ledger Ready • Zero Clergy Cash Handling'}
                    </span>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-extrabold text-stone-900 mb-2">
                    Financial Transparency & Clergy Equalization Ledger
                </h1>
                <p className="text-stone-600 mb-10 max-w-3xl">
                    Every birr and dollar is routed into segregated escrow pools. Rural priests and deacons
                    are paid automatically via bank transfer using an objective, bias-free pay matrix.
                </p>

                {/* Live Database Pool Balances */}
                <section className="grid md:grid-cols-3 gap-6 mb-14">
                    {pools.map((pool) => (
                        <div key={pool.code} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <PieChart className="w-5 h-5 text-amber-700" />
                                <Lock className="w-4 h-4 text-stone-400" />
                            </div>
                            <h2 className="font-bold text-lg text-stone-900">{pool.name_en}</h2>
                            <p className="text-2xl font-extrabold text-amber-900 my-2">
                                {Number(pool.current_balance).toLocaleString()} ETB
                            </p>
                            <p className="text-xs font-medium text-stone-500 mb-2">
                                {pool.rule || 'Restricted Digital Escrow'}
                            </p>
                            <p className="text-xs text-emerald-700 font-semibold">
                                {pool.status || 'Dual-Signature Audited'}
                            </p>
                        </div>
                    ))}
                </section>

                {/* Interactive Clergy Pay Matrix Simulator */}
                <section className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <Calculator className="w-6 h-6 text-amber-700" />
                        <div>
                            <h2 className="text-xl font-bold">Objective Clergy Pay Matrix Simulator</h2>
                            <p className="text-sm text-stone-500">
                                Test how the Payroll Engine calculates standardized monthly direct-deposit pay
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold mb-1">Spiritual Rank</label>
                                <select
                                    value={rank}
                                    onChange={(e) => setRank(e.target.value as SpiritualRank)}
                                    className="w-full rounded-lg border border-stone-300 p-2.5 bg-white"
                                >
                                    <option value="DIYAKON">Diyakon (Deacon)</option>
                                    <option value="KESIS">Kesis (Priest)</option>
                                    <option value="MEMHIR">Memhir (Scholar / Teacher)</option>
                                    <option value="ASTEDADARI">Astedadari (Head Priest)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">Parish Location Tier</label>
                                <select
                                    value={parishTier}
                                    onChange={(e) => setParishTier(e.target.value as ParishTier)}
                                    className="w-full rounded-lg border border-stone-300 p-2.5 bg-white"
                                >
                                    <option value="RURAL_HARDSHIP">Rural Hardship Parish (+25% Equalization Bonus)</option>
                                    <option value="SEMI_URBAN">Semi-Urban Parish (+10% Bonus)</option>
                                    <option value="URBAN_HUB">Urban Hub Parish (Standard Base)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">
                                    Years of Ordained Service: <span className="text-amber-800">{yearsOfService} yrs</span>
                                </label>
                                <input
                                    type="range"
                                    min={0}
                                    max={30}
                                    value={yearsOfService}
                                    onChange={(e) => setYearsOfService(Number(e.target.value))}
                                    className="w-full accent-amber-800"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">
                                    Family Dependents: <span className="text-amber-800">{dependentsCount}</span>
                                </label>
                                <input
                                    type="range"
                                    min={0}
                                    max={6}
                                    value={dependentsCount}
                                    onChange={(e) => setDependentsCount(Number(e.target.value))}
                                    className="w-full accent-amber-800"
                                />
                            </div>
                        </div>

                        <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-4">
                                    <div>
                                        <p className="text-xs text-stone-500">Digital Payslip Preview</p>
                                        <p className="font-bold text-stone-900">{payslip.digitalClergyId}</p>
                                    </div>
                                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        Direct Bank Transfer
                                    </span>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-stone-600">Base Rank Stipend</span>
                                        <span className="font-semibold">{payslip.basePay.toLocaleString()} ETB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-stone-600">Service Tenure Increment (2%/yr)</span>
                                        <span className="font-semibold">+{payslip.tenureBonus.toLocaleString()} ETB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-stone-600">Family Support Allowance</span>
                                        <span className="font-semibold">+{payslip.familyAllowance.toLocaleString()} ETB</span>
                                    </div>
                                    <div className="flex justify-between text-emerald-800 font-medium">
                                        <span>Rural Hardship Equalization Bonus</span>
                                        <span>+{payslip.ruralHardshipBonus.toLocaleString()} ETB</span>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-stone-300 pt-4 mt-6 flex items-baseline justify-between">
                                <span className="font-bold text-stone-900">Guaranteed Monthly Net Pay</span>
                                <span className="text-2xl font-extrabold text-amber-900">
                                    {payslip.totalNetPay.toLocaleString()} ETB
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
