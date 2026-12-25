import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
    try {
        const [poolsRes, donationsRes] = await Promise.all([
            supabaseAdmin
                .from('financial_pools')
                .select('pool_code, pool_name, restricted_purpose, current_balance_usd, last_audited_at')
                .order('pool_code', { ascending: true }),
            supabaseAdmin
                .from('donations')
                .select(
                    'id, donor_name, amount_usd, amount_etb, currency, gateway, pool_code, is_recurring, gateway_tx_ref, created_at'
                )
                .order('created_at', { ascending: false })
                .limit(15),
        ]);

        if (poolsRes.error) {
            return NextResponse.json(
                { pools: [], donations: [], source: 'fallback', error: poolsRes.error.message },
                { status: 200 }
            );
        }

        return NextResponse.json({
            pools: poolsRes.data || [],
            donations: donationsRes.data || [],
            source: 'live-postgres',
        });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Database connection error';
        return NextResponse.json({ pools: [], donations: [], source: 'fallback', error: message });
    }
}
