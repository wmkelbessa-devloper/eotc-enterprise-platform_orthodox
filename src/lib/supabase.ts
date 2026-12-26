import { createClient } from "@supabase/supabase-js";

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseUrl = rawUrl.includes("qinwgeanejcobxllzvdb") ? rawUrl : "https://qinwgeanejcobxllzvdb.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_R003eLZS1XjclbftToSOGg_DIliFPDg";

export const supabaseAdmin = createClient(supabaseUrl, supabaseKey);
