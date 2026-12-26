import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const PURPOSES: Record<string, string> = {
  CLERGY_EQUALIZATION: "Guaranteed monthly salaries & +25% rural hardship bonuses for rural Kesis & Diyakon.",
  CONSTRUCTION_CORP: "Direct bulk materials & church engineers building rural sanctuaries at cost.",
  AGRICULTURE_TRUST: "Irrigation, tractors & commercial crops for self-sustaining parish farms.",
  HEALTH_EDU: "Rural clinics & free K-12 STEM & Ge'ez schooling for rural clergy children.",
};

export async function GET() {
  try {
    const sb = createClient("https://qinwgeanejcobxllzvdb.supabase.co", "sb_publishable_R003eLZS1XjclbftToSOGg_DIliFPDg");
    const [poolsRes, donationsRes] = await Promise.all([
      sb.from("financial_pools").select("*").order("code", { ascending: true }),
      sb.from("donations").select("*").order("created_at", { ascending: false }).limit(15),
    ]);

    if (poolsRes.error) {
      return NextResponse.json({ pools: [], donations: [], source: "fallback", error: poolsRes.error.message });
    }

    const normalizedPools = (poolsRes.data || []).map((p: Record<string, unknown>) => {
      const code = String(p.code || "");
      return {
        pool_code: code,
        pool_name: String(p.name_en || code),
        restricted_purpose: PURPOSES[code] || "Restricted Digital Escrow Pool",
        current_balance_usd: Number(p.current_balance ?? 0),
      };
    });

    const normalizedDonations = (donationsRes.data || []).map((d: Record<string, unknown>) => ({
      id: d.id,
      donor_name: d.donor_name || "Anonymous",
      amount_usd: Number(d.amount ?? 0),
      amount_etb: Number(d.amount ?? 0),
      currency: d.currency || "USD",
      gateway: d.gateway || "STRIPE",
      pool_code: d.pool_code || "CLERGY_EQUALIZATION",
      is_recurring: d.frequency === "MONTHLY",
      gateway_tx_ref: d.gateway_tx_ref || "VERIFIED-TX",
      created_at: d.created_at,
    }));

    return NextResponse.json({
      pools: normalizedPools,
      donations: normalizedDonations,
      source: "live-postgres",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ pools: [], donations: [], source: "fallback", error: msg });
  }
}
