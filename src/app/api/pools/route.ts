import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    const [poolsRes, donationsRes] = await Promise.all([
      supabaseAdmin
        .from("financial_pools")
        .select("*")
        .order("pool_code", { ascending: true }),
      supabaseAdmin
        .from("donations")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(15),
    ]);

    const normalizedPools = (poolsRes.data || []).map((p: Record<string, unknown>) => ({
      pool_code: p.pool_code,
      pool_name: p.pool_name || p.name || p.pool_code,
      restricted_purpose: p.restricted_purpose || p.description || "Restricted Escrow Pool",
      current_balance_usd: Number(p.balance_usd ?? p.current_balance_usd ?? 0),
    }));

    const normalizedDonations = (donationsRes.data || []).map((d: Record<string, unknown>) => ({
      id: d.id,
      donor_name: d.donor_name || "Anonymous",
      amount_usd: Number(d.amount_usd ?? d.amount ?? 0),
      amount_etb: Number(d.amount_etb ?? d.amount ?? 0),
      currency: d.currency || "USD",
      gateway: d.gateway || "STRIPE",
      pool_code: d.pool_code || "CLERGY_EQUALIZATION",
      is_recurring: Boolean(d.is_recurring),
      gateway_tx_ref: d.gateway_tx_ref || d.tx_reference || "VERIFIED-TX",
      created_at: d.created_at,
    }));

    return NextResponse.json({
      pools: normalizedPools,
      donations: normalizedDonations,
      source: poolsRes.error ? "fallback" : "live-postgres",
    });
  } catch {
    return NextResponse.json({ pools: [], donations: [], source: "fallback" });
  }
}
