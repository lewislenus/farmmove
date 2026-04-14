import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Use a placeholder URL when env vars are missing so the app doesn't crash.
// Auth calls will simply fail, and the admin can still use the key-based login.
export const supabase: SupabaseClient = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder",
);

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);
