import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: "Stripe keys missing" }, { status: 500 });
  }

  const stripe = new Stripe(stripeKey);
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature") || "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const poolCode = session.metadata?.poolCode || "CLERGY_EQUALIZATION";
    const donorName = session.metadata?.donorName || session.customer_details?.name || "Anonymous";
    const donorEmail = session.customer_details?.email || session.customer_email || "";
    const txRef = session.metadata?.txRef || session.id;
    const amount = (session.amount_total || 0) / 100;
    const frequency = session.mode === "subscription" ? "MONTHLY" : "ONCE";

    await supabaseAdmin.from("donations").insert({
      donor_name: donorName,
      donor_email: donorEmail,
      amount,
      currency: "USD",
      frequency,
      gateway: "STRIPE",
      gateway_tx_ref: txRef,
      pool_code: poolCode,
      status: "COMPLETED",
    });

    const { data: pool } = await supabaseAdmin
      .from("financial_pools")
      .select("current_balance")
      .eq("code", poolCode)
      .single();

    if (pool) {
      await supabaseAdmin
        .from("financial_pools")
        .update({ current_balance: Number(pool.current_balance || 0) + amount })
        .eq("code", poolCode);
    }
  }

  return NextResponse.json({ received: true });
}
