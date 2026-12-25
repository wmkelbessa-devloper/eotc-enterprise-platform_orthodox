import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
    const payload = await req.text();
    const signature = req.headers.get('stripe-signature') || '';
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

    try {
        const event = stripe.webhooks.constructEvent(
            payload,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET || ''
        );

        if (event.type === 'checkout.session.completed') {
            const session = event.data.object as Stripe.Checkout.Session;
            const amountUsd = (session.amount_total || 0) / 100;

            await supabaseAdmin.from('donations').insert({
                donor_name: session.metadata?.donorName || 'Anonymous',
                donor_email: session.customer_details?.email || 'donor@eotc.org',
                amount: amountUsd,
                currency: 'USD',
                frequency: session.mode === 'subscription' ? 'MONTHLY' : 'ONCE',
                gateway: 'STRIPE',
                gateway_tx_ref: session.metadata?.txRef || session.id,
                pool_code: session.metadata?.poolCode || 'CLERGY_EQUALIZATION',
                status: 'COMPLETED',
            });
        }

        return NextResponse.json({ received: true });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Webhook error';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
