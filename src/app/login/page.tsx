'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Users, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';
import { EotcLogo } from '@/components/EotcLogo';
import { supabase } from '@/lib/supabase-browser';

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

    const [loading, setLoading] = useState<boolean>(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [infoMsg, setInfoMsg] = useState<string | null>(null);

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

    const routeByRole = (userRole: string, userParish: string, userProgram: string) => {
        if (userRole === 'CEO') {
            router.push('/portal/ceo');
        } else if (userRole === 'CLERGY') {
            router.push('/portal/clergy');
        } else {
            router.push(`/portal/member?parish=${userParish}&program=${userProgram}`);
        }
    };

    const handleAuthSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg(null);
        setInfoMsg(null);

        try {
            if (mode === 'REGISTER') {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                            parish_code: parishCode,
                            role,
                            primary_program: selectedProgram,
                        },
                    },
                });

                if (error) throw error;

                if (data.session) {
                    routeByRole(role, parishCode, selectedProgram);
                } else {
                    setInfoMsg(
                        'Account created! Check your email inbox to confirm your address, then sign in.'
                    );
                    setMode('LOGIN');
                }
            } else {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (error) throw error;

                const meta = data.user?.user_metadata || {};
                const resolvedRole = (meta.role as string) || role;
                const resolvedParish = (meta.parish_code as string) || parishCode;
                const resolvedProgram = (meta.primary_program as string) || selectedProgram;

                routeByRole(resolvedRole, resolvedParish, resolvedProgram);
            }
        } catch (err: unknown) {
            setErrorMsg(err instanceof Error ? err.message : 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F3EB] text-[#2A1E17]">
            <main className="max-w-lg mx-auto px-6 py-12">
                <div className="bg-[#FFFDF9] rounded-2xl border border-[#D8CBB8] p-8 shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5 text-amber-900 font-bold text-lg">
                            <EotcLogo className="w-9 h-9 shrink-0" />
                            <span>Parish & Institutional Portal</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Supabase Auth
                        </span>
                    </div>

                    <p className="text-sm text-stone-600 mb-6">
                        Sign in to your local church to manage your monthly tithe (<em>Asrat</em>), join{' '}
                        <em>Mezmur</em> or youth fellowships, or access executive dashboards.
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => {
                                setMode('LOGIN');
                                setErrorMsg(null);
                            }}
                            className={`py-2 text-xs font-bold rounded-lg transition ${mode === 'LOGIN' ? 'bg-white text-amber-900 shadow-sm' : 'text-stone-600'
                                }`}
                        >
                            Parish Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode('REGISTER');
                                setErrorMsg(null);
                            }}
                            className={`py-2 text-xs font-bold rounded-lg transition ${mode === 'REGISTER' ? 'bg-white text-amber-900 shadow-sm' : 'text-stone-600'
                                }`}
                        >
                            New Member Registration
                        </button>
                    </div>

                    {infoMsg && (
                        <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{infoMsg}</span>
                        </div>
                    )}

                    {errorMsg && (
                        <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                            {errorMsg}
                        </div>
                    )}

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
                            <label className="block text-xs font-bold text-stone-700 mb-1">
                                Password (min 6 characters)
                            </label>
                            <input
                                type="password"
                                minLength={6}
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg border border-stone-300 p-2.5 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
              className="w-full py-3 rounded-xl bg-[#8C3B19] text-white font-bold text-sm hover:bg-[#702D11] transition flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  {mode === 'LOGIN' ? 'Enter Parish Portal' : 'Create Parish Membership'}
                </>
              )}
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
