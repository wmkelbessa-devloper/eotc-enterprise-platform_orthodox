import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const txRef = payload.tx_ref || payload.trx_ref;
    if (!txRef) return NextResponse.json({ error: "Missing tx_ref" }, { status: 400 });

    const chapaKey = process.env.CHAPA_SECRET_KEY;
    if (chapaKey) {
      const verifyRes = await fetch(`https://chapa.co{txRef}`, {
        headers: { Authorization: `Bearer ${chapaKey}` },
      });
      const verifyData = await verifyRes.json();
      if (verifyData.status !== "success") {
        return NextResponse.json({ error: "Verification failed" }, { status: 400 });
      }

      const d = verifyData.data;
      const poolCode = String(txRef).split("-")[1] || "CLERGY_EQUALIZATION";
      const etbAmount = Number(d.amount || 0);
      const usdEquivalent = Math.round((etbAmount / 125) * 100) / 100;

      await supabaseAdmin.from("donations").insert({
        donor_name: `${d.first_name || "Ethiopia"} ${d.last_name || "Supporter"}`.trim(),
        donor_email: d.email || "",
        amount: etbAmount,
        currency: "ETB",
        frequency: "ONCE",
        gateway: "CHAPA",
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
    }

    return NextResponse.json({ received: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
