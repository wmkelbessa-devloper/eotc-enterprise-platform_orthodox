import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qinwgeanejcobxllzvdb.supabase.co";
const envKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabaseKey = envKey.startsWith("sb_secret_") || envKey.startsWith("eyJ") ? envKey : "sb_publishable_R003eLZS1XjclbftToSOGg_DIliFPDg";

export const supabaseAdmin = createClient(supabaseUrl, supabaseKey);
