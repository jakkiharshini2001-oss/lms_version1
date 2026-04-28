import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://fdwypcjgjgqlfesvvncw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_3wEUF_266-a9P8meauJMjg_yImdMFeN";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});
