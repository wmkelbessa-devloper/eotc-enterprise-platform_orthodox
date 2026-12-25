import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const parishCode = searchParams.get('parishCode');

    if (!userId || !parishCode) {
        return NextResponse.json({ enrollments: [] });
    }

    try {
        const { data, error } = await supabaseAdmin
            .from('member_enrollments')
            .select('program_code, monthly_tithe_pledge')
            .eq('user_id', userId)
            .eq('parish_code', parishCode);

        if (error) {
            return NextResponse.json({ enrollments: [], error: error.message }, { status: 400 });
        }

        return NextResponse.json({ enrollments: data || [] });
    } catch {
        return NextResponse.json({ enrollments: [] });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { userId, userEmail, parishCode, programCode, action, monthlyTithePledge } = body;

        if (!userId || !parishCode || !programCode) {
            return NextResponse.json({ error: 'Missing user or parish details' }, { status: 400 });
        }

        if (action === 'LEAVE') {
            const { error } = await supabaseAdmin
                .from('member_enrollments')
                .delete()
                .eq('user_id', userId)
                .eq('parish_code', parishCode)
                .eq('program_code', programCode);

            if (error) throw error;
            return NextResponse.json({ status: 'LEFT', programCode });
        }

        const { error } = await supabaseAdmin.from('member_enrollments').upsert(
            {
                user_id: userId,
                user_email: userEmail || '',
                parish_code: parishCode,
                program_code: programCode,
                monthly_tithe_pledge: Number(monthlyTithePledge || 0),
            },
            { onConflict: 'user_id,parish_code,program_code' }
        );

        if (error) throw error;
        return NextResponse.json({ status: 'ENROLLED', programCode });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to save enrollment';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
