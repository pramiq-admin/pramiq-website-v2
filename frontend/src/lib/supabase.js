import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const INQUIRIES_TABLE = process.env.NEXT_PUBLIC_SUPABASE_INQUIRIES_TABLE || "sales_enquiries";

export const supabase = url && anonKey
  ? createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

export async function insertInquiry(row) {
  if (!supabase) throw new Error("Lead capture is not configured yet.");
  const { error } = await supabase.from(INQUIRIES_TABLE).insert([row]);
  if (error) throw error;
}
