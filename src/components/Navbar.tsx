'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, UserCheck } from 'lucide-react';
import { EotcLogo } from '@/components/EotcLogo';
import { supabase } from '@/lib/supabase-browser';

export function AksumiteBorder() {
    return (
        <div
            className="w-full h-3 overflow-hidden bg-[#EFE6D5] border-y border-amber-800/25"
            aria-hidden="true"
        >
            <svg className="w-full h-full" preserveAspectRatio="none">
                <defs>
                    <pattern id="aksum-weave-global" width="36" height="12" patternUnits="userSpaceOnUse">
                        <path
                            d="M0 6 L9 1 L18 6 L27 11 L36 6 M0 6 L9 11 L18 6 L27 1 L36 6"
                            fill="none"
                            stroke="#78350F"
                            strokeWidth="1.5"
                            strokeOpacity="0.65"
                        />
                        <circle cx="9" cy="6" r="1.5" fill="#2E5A44" />
                        <circle cx="27" cy="6" r="1.5" fill="#B45309" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#aksum-weave-global)" />
            </svg>
        </div>
    );
}

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [userLabel, setUserLabel] = useState<string | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            const user = data.session?.user;
            if (user) {
                const name = user.user_metadata?.full_name || user.email?.split('@')[0];
                const role = user.user_metadata?.role || 'MEMBER';
                setUserLabel(`${name} (${role})`);
            }
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            const user = session?.user;
            if (user) {
                const name = user.user_metadata?.full_name || user.email?.split('@')[0];
                const role = user.user_metadata?.role || 'MEMBER';
                setUserLabel(`${name} (${role})`);
            } else {
                setUserLabel(null);
            }
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        setUserLabel(null);
        router.push('/login');
    };

    const navItems = [
        { href: '/', label: 'Home' },
    { href: '/governance', label: 'Charter & Bylaws' },
        { href: '/transparency', label: 'Audit Ledger' },
        { href: '/projects', label: 'Projects' },
        { href: '/portal/ceo', label: 'CEO Portal' },
        { href: '/portal/clergy', label: 'Clergy Portal' },
    ];

    return (
        <header className="sticky top-0 z-30 bg-[#2A1E17] text-[#F7F3EB] border-b border-amber-700/40 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-3 font-bold text-lg text-amber-300">
                    <EotcLogo className="w-10 h-10 shrink-0" />
                    <span>EOTC Institutional & Development Trust</span>
                </Link>

                <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`transition ${isActive
                                        ? 'text-amber-300 underline decoration-amber-400 decoration-2 underline-offset-8'
                                        : 'text-stone-200 hover:text-amber-300'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}

                    {userLabel ? (
                        <div className="flex items-center gap-3">
                            <Link
                                href="/portal/member"
                                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#2E5A44] text-amber-100"
                            >
                                <UserCheck className="w-3.5 h-3.5" />
                                {userLabel}
                            </Link>
                            <button
                                type="button"
                                onClick={handleSignOut}
                                className="inline-flex items-center gap-1 text-xs text-stone-300 hover:text-amber-300 transition"
                            >
                                <LogOut className="w-3.5 h-3.5" />
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="text-amber-300 hover:underline transition">
                            Parish Login
                        </Link>
                    )}

                    <Link
                        href="/give"
                        className="px-4 py-2 rounded-lg bg-amber-600 text-white hover:bg-amber-500 shadow-sm transition"
                    >
                        Give / Support
                    </Link>
                </nav>
            </div>
            <AksumiteBorder />
        </header>
    );
}
