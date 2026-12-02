import { supabase } from "@/lib/supabase";

// Best-effort: the request is already saved, so a failed email never blocks the success screen.
export async function sendConfirmation(payload) {
  if (!supabase) return;
  try {
    await supabase.functions.invoke("send-confirmation", { body: payload });
  } catch {
    /* ignore */
  }
}
