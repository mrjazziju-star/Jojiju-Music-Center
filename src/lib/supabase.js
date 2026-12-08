import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Stays null until the keys are set in .env, so the site still runs with sample data.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
