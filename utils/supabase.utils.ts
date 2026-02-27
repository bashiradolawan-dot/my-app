import { createClient } from "@supabase/supabase-js";

// --- INITIALIZE SUPABASE ---
const SUPER_URL = 'https://ynrxnxjgkkhwofjggtvs.supabase.co'
const ANON_KEY = 'sb_publishable_cVxIn8iENYSujre_4_-N2w_I5vSO87R'
export const supabase = createClient(SUPER_URL, ANON_KEY);