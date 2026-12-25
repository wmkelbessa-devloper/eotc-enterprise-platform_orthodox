'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase-browser';

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            if (!data.session) {
                router.replace('/login');
            } else {
                setAuthorized(true);
            }
        });
    }, [router]);

    if (!authorized) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center gap-2 text-stone-600 font-semibold">
                <Loader2 className="w-5 h-5 animate-spin text-amber-800" />
                Verifying Parish & Institutional Credentials...
            </div>
        );
    }

    return <>{children}</>;
}
