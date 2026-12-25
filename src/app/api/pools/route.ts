// src/app/api/pools/route.ts
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const FALLBACK_POOLS = [
    {
        code: 'CLERGY_EQUALIZATION',
        name_en: 'Central Clergy Equalization Pool',
        rule: '30% Urban Levy + Diaspora Direct Giving',
        current_balance: 14850000,
        status: '100% Restricted to Clergy Salaries & Healthcare',
    },
    {
        code: 'CONSTRUCTION_CORP',
        name_en: 'In-House Engineering & Construction',
        rule: 'Zero External Contractor Markup',
        current_balance: 12400000,
        status: 'Milestone Escrow • Audited by Civil Engineers',
    },
    {
        code: 'AGRICULTURE_TRUST',
        name_en: 'Rural Agriculture & Land Development',
        rule: '50% Local Parish • 30% Reinvested • 20% Clergy Pool',
        current_balance: 16000000,
        status: 'Self-Sustaining Commercial Farms & Land Trust',
    },
];

export async function GET() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    // Return seeded fallback data until real Supabase URL is added to .env.local
    if (!supabaseUrl || supabaseUrl.includes('your-project-id')) {
        return NextResponse.json({ source: 'SEED_PREVIEW', pools: FALLBACK_POOLS });
    }

    try {
        const { data, error } = await supabaseAdmin
            .from('financial_pools')
            .select('code, name_en, current_balance, updated_at')
            .order('code');

        if (error || !data || data.length === 0) {
            return NextResponse.json({ source: 'SEED_PREVIEW', pools: FALLBACK_POOLS });
        }

        return NextResponse.json({ source: 'LIVE_POSTGRESQL', pools: data });
    } catch {
        return NextResponse.json({ source: 'SEED_PREVIEW', pools: FALLBACK_POOLS });
    }
}
