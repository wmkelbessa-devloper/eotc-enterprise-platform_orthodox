import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      poolCode,
      serviceType = "GENERAL_POOL",
      percentageRate = null,
      region,
      frequency,
      amount,
      donorName,
      donorEmail,
    } = body;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vercel.app";
    const txRef = `${region === "DIASPORA_USD" ? "STRP" : "CHPA"}-${poolCode}-${Date.now()}`;

    // Diaspora USD via Stripe
    if (region === "DIASPORA_USD") {
      const stripeKey = process.env.STRIPE_SECRET_KEY;
      if (!stripeKey || stripeKey.includes("your_stripe_secret_key")) {
        return NextResponse.json({ simulated: true, txRef });
      }

      const stripe = new Stripe(stripeKey);
      const session = await stripe.checkout.sessions.create({
        customer_email: donorEmail,
        mode: frequency === "MONTHLY" ? "subscription" : "payment",
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `EOTC ${serviceType.replace(/_/g, " ")} → ${poolCode}`,
                description: percentageRate
                  ? `${percentageRate}% Income Pledge • 100% Digital Escrow`
                  : "100% Digital Escrow • Zero Cash Leakage",
              },
              unit_amount: Math.round(Number(amount) * 100),
              ...(frequency === "MONTHLY" && { recurring: { interval: "month" } }),
            },
            quantity: 1,
          },
        ],
        metadata: {
          poolCode,
          serviceType,
          percentageRate: percentageRate ? String(percentageRate) : "",
          donorName: donorName || "Anonymous",
          txRef,
        },
        success_url: `${siteUrl}/give?success=true&ref=${txRef}`,
        cancel_url: `${siteUrl}/give?canceled=true`,
      });

      return NextResponse.json({ checkoutUrl: session.url, txRef });
    }

    // Ethiopia ETB via Built-in Telebirr/Chapa Sandbox (or live Chapa when CHAPA_SECRET_KEY is added)
    const chapaKey = process.env.CHAPA_SECRET_KEY;
    if (!chapaKey || chapaKey.includes("your_chapa_secret_key")) {
      const etbAmount = Number(amount || 0);
      const usdEquivalent = Math.round((etbAmount / 125) * 100) / 100;

      await supabaseAdmin.from("donations").insert({
        donor_name: donorName || "Addis Ababa Supporter",
        donor_email: donorEmail || "supporter@eotc.et",
        amount: etbAmount,
        currency: "ETB",
        frequency: frequency === "MONTHLY" ? "MONTHLY" : "ONCE",
        gateway: "CHAPA_TELEBIRR",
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
          .update({ current_balance: Number(pool.current_balance || 0) + usdEquivalent })
          .eq("code", poolCode);
      }

      return NextResponse.json({ simulated: true, txRef });
    }

    const chapaResponse = await fetch("https://chapa.co", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${chapaKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: String(amount),
        currency: "ETB",
        email: donorEmail,
        first_name: donorName || "EOTC",
        last_name: "Supporter",
        tx_ref: txRef,
        callback_url: `${siteUrl}/api/webhooks/chapa`,
        return_url: `${siteUrl}/give?success=true&ref=${txRef}`,
        customization: {
          title: "EOTC Institutional Trust",
          description: `${serviceType} (${poolCode})`,
        },
      }),
    });

    const chapaData = await chapaResponse.json();
    if (chapaData.status === "success") {
      return NextResponse.json({ checkoutUrl: chapaData.data.checkout_url, txRef });
    }

    return NextResponse.json(
      { error: chapaData.message || "Chapa initialization failed" },
      { status: 400 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Checkout server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
