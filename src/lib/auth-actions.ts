import { supabase } from "@/integrations/supabase/client";

export async function createAccount(email: string, password: string, origin: string) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: origin } });
  if (error) throw error;
  return data.session ? "signed-in" : "confirm-email";
}

export async function signIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function requestPasswordReset(email: string, origin: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/reset-password` });
  if (error) throw error;
}

export async function resetPassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}