import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/Layout";
import { metaFor } from "@/components/InfoPage";
import { useAuth } from "@/lib/auth";
import { resetPassword } from "@/lib/auth-actions";

export const Route = createFileRoute("/reset-password")({
  head: () => metaFor("/reset-password", "Reset Password — Neeraj Essential Oil", "Set a new password for your Neeraj Essential Oil account."),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { user, loading, recovery } = useAuth();
  const [hashRecovery, setHashRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setHashRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery"); }, []);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setBusy(true);
    try { await resetPassword(password); setDone(true); setPassword(""); setConfirm(""); window.history.replaceState(null, "", window.location.pathname); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to reset password. Request a new link."); }
    finally { setBusy(false); }
  }
  return <><PageHeader title="Reset your password" /><section className="container-x py-10"><div className="mx-auto max-w-md space-y-5">
    {loading ? <p role="status">Checking reset link…</p> : done ? <><p role="status">Your password has been updated.</p><Button asChild><Link to="/auth">Go to your account</Link></Button></> : user && (recovery || hashRecovery) ? <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2"><span>New password</span><input className="field" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} /></label>
      <label className="block space-y-2"><span>Confirm new password</span><input className="field" type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e => setConfirm(e.target.value)} disabled={busy} /></label>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={busy}>{busy ? "Updating…" : "Update password"}</Button>
    </form> : <><p>This reset link is missing or expired. Request a new password reset link.</p><Button asChild><Link to="/auth">Back to sign in</Link></Button></>}
  </div></section></>;
}