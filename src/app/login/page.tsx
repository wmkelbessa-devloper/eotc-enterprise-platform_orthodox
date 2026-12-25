'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { EotcLogo } from '@/components/EotcLogo';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Landmark, Lock, Users, ShieldCheck } from 'lucide-react';

type UserRole = 'MEMBER' | 'CLERGY' | 'PARISH_ADMIN' | 'CEO';

export default function ParishLoginPage() {
    const router = useRouter();
    const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
    const [parishCode, setParishCode] = useState<string>('EOTC-PDX-001');
    const [role, setRole] = useState<UserRole>('MEMBER');
    const [fullName, setFullName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [selectedProgram, setSelectedProgram] = useState<string>('MEZMUR_CHOIR');

    const parishes = [
        { code: 'EOTC-PDX-001', name: 'St. Mary Ethiopian Orthodox Church (Portland, OR)' },
        { code: 'EOTC-ADD-004', name: 'Bole Medhanealem Cathedral (Addis Ababa)' },
        { code: 'EOTC-SHW-042', name: 'Debre Tsion Kidus Mikael Rural Parish (North Shewa)' },
        { code: 'EOTC-DC-009', name: 'Debre Selam Kidist Mariam (Washington, DC)' },
    ];

    const programs = [
        { code: 'MEZMUR_CHOIR', label: 'Mezmur Singing & Hymns Choir (መዘምራን)' },
        { code: 'YOUTH_SENBET', label: 'Youth Sunday School (ሰንበት ትምህርት ቤት)' },
        { code: 'ELDERS_FELLOWSHIP', label: 'Elders Prayer & Heritage Group (የአረጋውያን ማኅበር)' },
        { code: 'GENERAL_TITHE', label: 'General Parish Member & Monthly Tithe (አሥራት)' },
    ];

    const handleAuthSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (role === 'CEO') {
            router.push('/portal/ceo');
        } else if (role === 'CLERGY') {
            router.push('/portal/clergy');
        } else {
            router.push(`/portal/member?parish=${parishCode}&program=${selectedProgram}`);
        }
    };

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
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Multi-Parish Isolated Login
                    </span>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-6 py-12">
                <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
                    <div className="flex items-center gap-2.5 text-amber-900 font-bold text-lg mb-2">
                        <EotcLogo className="w-9 h-9 shrink-0" />
                        <span>Parish & Institutional Portal</span>
                    </div>
                    <p className="text-sm text-stone-600 mb-6">
                        Sign in to your local church to manage your monthly tithe (<em>Asrat</em>), join{' '}
                        <em>Mezmur</em> or youth fellowships, or access executive dashboards.
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => setMode('LOGIN')}
                            className={`py-2 text-xs font-bold rounded-lg transition ${mode === 'LOGIN' ? 'bg-white text-amber-900 shadow-sm' : 'text-stone-600'
                                }`}
                        >
                            Parish Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode('REGISTER')}
                            className={`py-2 text-xs font-bold rounded-lg transition ${mode === 'REGISTER' ? 'bg-white text-amber-900 shadow-sm' : 'text-stone-600'
                                }`}
                        >
                            New Member Registration
                        </button>
                    </div>

                    <form onSubmit={handleAuthSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1">
                                Select Your Home Church (Parish)
                            </label>
                            <select
                                value={parishCode}
                                onChange={(e) => setParishCode(e.target.value)}
                                className="w-full rounded-lg border border-stone-300 p-2.5 text-sm bg-white font-medium"
                            >
                                {parishes.map((p) => (
                                    <option key={p.code} value={p.code}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1">Account Role</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value as UserRole)}
                                className="w-full rounded-lg border border-stone-300 p-2.5 text-sm bg-white font-medium"
                            >
                                <option value="MEMBER">Parish Member (Tithe, Youth, Choir, Elders)</option>
                                <option value="CLERGY">Ordained Clergy (Kesis / Diyakon Payslip View)</option>
                                <option value="PARISH_ADMIN">Local Parish Lay Coordinator</option>
                                <option value="CEO">Central Executive / Lay Board Auditor</option>
                            </select>
                        </div>

                        {role === 'MEMBER' && (
                            <div>
                                <label className="block text-xs font-bold text-stone-700 mb-1">
                                    Primary Spiritual Program / Group
                                </label>
                                <select
                                    value={selectedProgram}
                                    onChange={(e) => setSelectedProgram(e.target.value)}
                                    className="w-full rounded-lg border border-stone-300 p-2.5 text-sm bg-white"
                                >
                                    {programs.map((prog) => (
                                        <option key={prog.code} value={prog.code}>
                                            {prog.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {mode === 'REGISTER' && (
                            <div>
                                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Dawit Bekele"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                placeholder="member@parish.org"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-stone-700 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-amber-800 text-white font-bold text-sm hover:bg-amber-900 transition flex items-center justify-center gap-2 mt-2"
                        >
                            <Lock className="w-4 h-4" />
                            {mode === 'LOGIN' ? 'Enter Parish Portal' : 'Create Parish Membership'}
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
                        <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-amber-700" />
                            70% Local Parish • 30% Rural Clergy Pool
                        </span>
                        <Link href="/give" className="font-bold text-amber-800 hover:underline">
                            Quick Give →
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
