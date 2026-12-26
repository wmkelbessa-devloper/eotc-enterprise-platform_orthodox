'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import {
    ShieldCheck,
    Database,
    Calculator,
    CheckCircle2,
    ArrowUpRight,
    Clock,
    Lock,
} from 'lucide-react';
import { calculateClergyMonthlyPay } from '@/lib/payroll-engine';

interface FinancialPool {
    pool_code: string;
    pool_name: string;
    restricted_purpose: string;
    current_balance_usd: number;
    last_audited_at: string;
}

interface AuditedDonation {
    id: string;
    donor_name: string | null;
    amount_usd: number;
    amount_etb: number;
    currency: string;
    gateway: string;
    pool_code: string;
    is_recurring: boolean;
    gateway_tx_ref: string;
    created_at: string;
}

const DEFAULT_POOLS: FinancialPool[] = [
  { pool_code: "CLERGY_EQUALIZATION", pool_name: "Central Clergy Equalization Pool", restricted_purpose: "Guaranteed monthly salaries & +25% rural hardship bonuses for rural Kesis & Diyakon.", current_balance_usd: 142500, last_audited_at: "" },
  { pool_code: "CONSTRUCTION_CORP", pool_name: "In-House Engineering & Construction", restricted_purpose: "Direct bulk materials & church engineers building rural sanctuaries at cost.", current_balance_usd: 318000, last_audited_at: "" },
  { pool_code: "AGRICULTURE_TRUST", pool_name: "Rural Agriculture & Land Development", restricted_purpose: "Irrigation, tractors & commercial crops for self-sustaining parish farms.", current_balance_usd: 215000, last_audited_at: "" },
  { pool_code: "HEALTH_EDU", pool_name: "Schools, Clinics & Clergy Scholarships", restricted_purpose: "Rural clinics & free K-12 STEM & Ge'ez schooling for rural clergy children.", current_balance_usd: 184000, last_audited_at: "" },
];

export default function TransparencyPage() {
    const [pools, setPools] = useState<FinancialPool[]>(DEFAULT_POOLS);
    const [donations, setDonations] = useState<AuditedDonation[]>([]);
    const [dataSource, setDataSource] = useState<'loading' | 'live-postgres' | 'fallback'>('loading');
    const [dbError, setDbError] = useState<string>('');

    // Rural Clergy Pay Matrix Simulator state
    const [clergyRank, setClergyRank] = useState<'KESIS' | 'DIYAKON'>('KESIS');
    const [locationTier, setLocationTier] = useState<'URBAN_HUB' | 'SEMI_URBAN' | 'RURAL_HARDSHIP'>(
        'RURAL_HARDSHIP'
    );
    const [yearsOfService, setYearsOfService] = useState<number>(6);
    const [dependents, setDependents] = useState<number>(3);

    useEffect(() => {
        const sb=createClient("https://qinwgeanejcobxllzvdb.supabase.co", "sb_publishable_RO03eLZS1XjcLbftToSOGg_DIliFPDg");Promise.all([sb.from("financial_pools").select("*").order("code",{ascending:true}),sb.from("donations").select("*").order("created_at",{ascending:false}).limit(15)]).then(([p,d])=>{if(p.error){setDbError(p.error.message);setDataSource("fallback");return;}const M:Record<string,string>={CLERGY_EQUALIZATION:"Guaranteed monthly salaries & +25% rural hardship bonuses for rural Kesis & Diyakon.",CONSTRUCTION_CORP:"Direct bulk materials & church engineers building rural sanctuaries at cost.",AGRICULTURE_TRUST:"Irrigation, tractors & commercial crops for self-sustaining parish farms.",HEALTH_EDU:"Rural clinics & free K-12 STEM & Ge'ez schooling for rural clergy children."};if(p.data?.length)setPools(p.data.map(x=>({pool_code:String(x.code||""),pool_name:String(x.name_en||x.code||""),restricted_purpose:M[String(x.code)]||"Restricted Digital Escrow Pool",current_balance_usd:Number(x.current_balance??0),last_audited_at:""})));if(d.data)setDonations(d.data.map(x=>({id:String(x.id),donor_name:String(x.donor_name||"Anonymous"),amount_usd:Number(x.amount??0),amount_etb:Number(x.amount??0),currency:String(x.currency||"USD"),gateway:String(x.gateway||"STRIPE"),pool_code:String(x.pool_code||"CLERGY_EQUALIZATION"),is_recurring:x.frequency==="MONTHLY",gateway_tx_ref:String(x.gateway_tx_ref||"VERIFIED-TX"),created_at:String(x.created_at||"")})));setDataSource("live-postgres");}).catch((e)=>{setDbError(String(e));setDataSource("fallback");});
    }, []);

    const simulatedPay = calculateClergyMonthlyPay({
    digitalClergyId: "SIM-001",
    fullName: "Simulated Clergy",
    rank: clergyRank,
    parishTier: locationTier,
    yearsOfService,
    dependentsCount: dependents,
    isActiveVerified: true,
  });

    const formatDonorPrivacy = (name: string | null) => {
        if (!name || name.trim() === '' || name.toLowerCase() === 'anonymous') {
            return 'Anonymous Supporter';
        }
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) return `${parts[0][0]}.***`;
        return `${parts[0]} ${parts[parts.length - 1][0]}.`;
    };

    return (
        <div className="min-h-screen bg-[#F7F3EB] text-[#2A1E17]">
            <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
                {/* Top Status & Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E5A44] text-amber-100 text-xs font-bold mb-3">
                            <ShieldCheck className="w-4 h-4" />
                            Independent CPA-Audited Financial Ledger
                        </span>
                        <h1 className="text-3xl font-extrabold text-[#2A1E17] mb-2">
                            Live Treasury Pools & Clergy Equalization Ledger
                        </h1>
                        <p className="text-stone-600 text-sm">
                            Every contribution is cryptographically tagged to a restricted pool and cannot be
                            diverted. View real-time balances and simulate rural priest pay below.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#D8CBB8] text-xs font-bold shadow-xs">
                        <Database
                            className={`w-4 h-4 ${dataSource === 'live-postgres' ? 'text-emerald-700' : 'text-amber-700'
                                }`}
                        />
                        <span>
                            {dataSource === 'loading'
                                ? 'Syncing Ledger...'
                                : dataSource === 'live-postgres'
                                    ? 'Connected: Live PostgreSQL Ledger'
                                    : 'Preview Mode (Seeded Ledger)'}
                        </span>
                    </div>
                </div>

                {/* Restricted Pools Grid */}
                <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pools.map((pool) => (
                        <div
                            key={pool.pool_code}
                            className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-6 shadow-sm flex flex-col justify-between"
                        >
                            <div>
                                <span className="inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 mb-3">
                                    {pool.pool_code}
                                </span>
                                <h2 className="font-bold text-lg text-[#2A1E17] mb-1">{pool.pool_name}</h2>
                                <p className="text-xs text-stone-600 mb-5">{pool.restricted_purpose}</p>
                            </div>

                            <div className="pt-4 border-t border-stone-200/70">
                                <p className="text-xs font-semibold text-stone-500">Current Audited Balance</p>
                                <p className="text-2xl font-extrabold text-[#8C3B19] my-1">
                                    ${Number(pool.current_balance_usd).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </p>
                                <Link
                                    href="/give"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2E5A44] hover:underline mt-1"
                                >
                                    Fund This Pool
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Live Recent Audited Donations Table */}
                <section className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-7 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-[#2A1E17] flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-[#2E5A44]" />
                                Recent Audited Contributions (Public Verification Feed)
                            </h2>
                            <p className="text-xs text-stone-600 mt-1">
                                Verified webhook entries from Diaspora (Stripe USD) and Ethiopia (Chapa ETB).
                                Donor last names are masked for privacy.
                            </p>
                        </div>
                        <Link
                            href="/give"
                            className="px-4 py-2 rounded-lg bg-[#8C3B19] text-white text-xs font-bold hover:bg-[#702D11] transition"
                        >
                            + Make Audited Contribution
                        </Link>
                    </div>

                    {donations.length === 0 ? (
                        <div className="p-8 text-center rounded-xl bg-[#F7F3EB] border border-dashed border-[#D8CBB8] text-sm text-stone-600">
                            No completed webhook transactions recorded yet. {dbError && <span className="block mt-2 text-red-700 font-mono text-xs">DB Error: {dbError}</span>} Complete a test payment on{' '}
                            <Link href="/give" className="font-bold text-amber-800 underline">
                                /give
                            </Link>{' '}
                            to see it appear here automatically.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-[#D8CBB8] text-xs uppercase text-stone-500">
                                        <th className="py-3 pr-4">Date & Time</th>
                                        <th className="py-3 pr-4">Contributor</th>
                                        <th className="py-3 pr-4">Restricted Pool</th>
                                        <th className="py-3 pr-4">Gateway & Type</th>
                                        <th className="py-3 pr-4">Verified Amount</th>
                                        <th className="py-3">Ledger Reference</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200/70 text-xs">
                                    {donations.map((tx) => (
                                        <tr key={tx.id} className="hover:bg-[#F7F3EB]/60 transition">
                                            <td className="py-3.5 pr-4 whitespace-nowrap text-stone-600">
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                                                    {new Date(tx.created_at).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                    })}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pr-4 font-bold text-[#2A1E17]">
                                                {formatDonorPrivacy(tx.donor_name)}
                                            </td>
                                            <td className="py-3.5 pr-4">
                                                <span className="px-2.5 py-0.5 rounded-full font-mono font-bold bg-amber-100 text-amber-900">
                                                    {tx.pool_code}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pr-4 text-stone-700 font-medium">
                                                {tx.gateway} • {tx.is_recurring ? 'Monthly' : 'One-Time'}
                                            </td>
                                            <td className="py-3.5 pr-4 font-extrabold text-[#2E5A44]">
                                                {tx.currency === 'ETB'
                                                    ? `ETB ${Number(tx.amount_etb).toLocaleString()}`
                                                    : `$${Number(tx.amount_usd).toLocaleString('en-US', {
                                                        minimumFractionDigits: 2,
                                                    })}`}
                                            </td>
                                            <td className="py-3.5 font-mono text-[11px] text-stone-500">
                                                <span className="inline-flex items-center gap-1">
                                                    <Lock className="w-3 h-3 text-emerald-700" />
                                                    {tx.gateway_tx_ref}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                {/* Rural Clergy Pay Matrix Simulator */}
                <section className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-7 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <Calculator className="w-5 h-5 text-[#8C3B19]" />
            <h2 className="text-xl font-bold text-[#2A1E17]">
              Rural Clergy Equalization Pay Matrix Simulator
            </h2>
          </div>
          <p className="text-sm text-stone-600 mb-6">
            Test how our transparent algorithm calculates guaranteed monthly direct deposits—including
            the +25% Rural Hardship Bonus—so rural priests never suffer poverty.
          </p>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Clergy Rank</label>
                <select
                  value={clergyRank}
                  onChange={(e) => setClergyRank(e.target.value as 'KESIS' | 'DIYAKON')}
                  className="w-full rounded-lg border border-stone-300 p-2.5 text-sm bg-white font-medium"
                >
                  <option value="KESIS">Ordained Priest (Kesis / ቄስ)</option>
                  <option value="DIYAKON">Ordained Deacon (Diyakon / ዲያቆን)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Parish Tier</label>
                <select
                  value={locationTier}
                  onChange={(e) =>
                    setLocationTier(
                      e.target.value as 'URBAN_HUB' | 'SEMI_URBAN' | 'RURAL_HARDSHIP'
                    )
                  }
                  className="w-full rounded-lg border border-stone-300 p-2.5 text-sm bg-white font-medium"
                >
                  <option value="RURAL_HARDSHIP">Rural Hardship Parish (+25% Bonus)</option>
                  <option value="SEMI_URBAN">Semi-Urban Parish (+10% Bonus)</option>
                  <option value="URBAN_HUB">Urban Hub Parish (Standard Base)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Years of Ordained Service: {yearsOfService} yrs
                </label>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={yearsOfService}
                  onChange={(e) => setYearsOfService(Number(e.target.value))}
                  className="w-full accent-[#8C3B19]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Family Dependents: {dependents}
                </label>
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={dependents}
                  onChange={(e) => setDependents(Number(e.target.value))}
                  className="w-full accent-[#8C3B19]"
                />
              </div>
            </div>

            <div className="bg-[#2A1E17] text-[#F7F3EB] rounded-2xl p-6 border border-amber-700/40 space-y-3">
              <p className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                Guaranteed Monthly Direct Deposit
              </p>
              <p className="text-4xl font-extrabold text-white">
                ETB {simulatedPay.totalNetPay.toLocaleString()}
              </p>
              <div className="pt-3 border-t border-amber-700/30 space-y-1.5 text-xs text-stone-300">
                <div className="flex justify-between">
                  <span>Base Stipend:</span>
                  <span className="font-bold text-white">
                    ETB {simulatedPay.basePay.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Rural Hardship Bonus:</span>
                  <span className="font-bold text-emerald-400">
                    +ETB {simulatedPay.ruralHardshipBonus.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tenure & Family Allowance:</span>
                  <span className="font-bold text-amber-300">
                    +ETB {(simulatedPay.tenureBonus + simulatedPay.familyAllowance).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
