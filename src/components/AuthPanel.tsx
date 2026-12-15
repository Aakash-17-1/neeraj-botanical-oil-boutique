import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { LoaderCircle, LogOut } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { createAccount, requestPasswordReset, signIn } from "@/lib/auth-actions";

export function AuthPanel() {
  const { user, loading, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function perform(action: () => Promise<void>) {
    setBusy(true); setError(""); setNotice("");
    try { await action(); } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in. Please try again."); }
    finally { setBusy(false); }
  }
  function changeMode(next: typeof mode) { setMode(next); setError(""); setNotice(""); setPassword(""); }
  async function submit(event: FormEvent) {
    event.preventDefault();
    await perform(async () => {
      if (mode === "forgot") {
        await requestPasswordReset(email.trim(), window.location.origin);
        setNotice("If an account exists for this email, a password reset link has been sent.");
      } else if (mode === "signup") {
        const result = await createAccount(email.trim(), password, window.location.origin);
        if (result === "confirm-email") { setNotice("Check your email to confirm your account before signing in."); setPassword(""); }
      } else { await signIn(email.trim(), password); }
    });
  }
  async function social(provider: "google" | "lovable") {
    await perform(async () => {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
    });
  }
  if (loading) return <div className="flex justify-center py-12" role="status"><LoaderCircle className="animate-spin text-primary" aria-label="Loading account" /></div>;
  if (user) return <div className="space-y-5">
    <h2 className="text-2xl">Your account</h2>
    <p className="break-all text-muted-foreground">{user.email}</p>
    {error && <p role="alert" className="text-destructive">{error}</p>}
    <Button asChild className="w-full" size="lg"><Link to="/shop">Continue shopping</Link></Button>
    <Button variant="outline" className="w-full" disabled={busy} onClick={() => void perform(signOut)}><LogOut />Sign out</Button>
  </div>;
  return <div className="space-y-6">
    <h2 className="text-2xl">{mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password"}</h2>
    {mode !== "forgot" && <div className="grid grid-cols-2 gap-2" aria-label="Account options">
      <Button variant={mode === "signin" ? "default" : "outline"} disabled={busy} onClick={() => changeMode("signin")}>Sign in</Button>
      <Button variant={mode === "signup" ? "default" : "outline"} disabled={busy} onClick={() => changeMode("signup")}>Sign up</Button>
    </div>}
    <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2"><span className="text-sm font-medium">Email address</span><input className="field" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} disabled={busy} /></label>
      {mode !== "forgot" && <label className="block space-y-2"><span className="text-sm font-medium">Password</span><input className="field" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : 1} required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} /></label>}
      {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      {notice && <p className="text-sm text-primary" role="status">{notice}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={busy}>{busy && <LoaderCircle className="animate-spin" />}{mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in with email"}</Button>
    </form>
    <Button variant="link" className="h-auto p-0" disabled={busy} onClick={() => changeMode(mode === "forgot" ? "signin" : "forgot")}>{mode === "forgot" ? "Back to sign in" : "Forgot password?"}</Button>
    {mode !== "forgot" && <div className="space-y-3 border-t pt-5">
      <Button variant="outline" className="google-auth-button w-full" size="lg" disabled={busy} onClick={() => void social("google")}>
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="!size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
        Continue with Google
      </Button>
      <Button variant="outline" className="w-full" size="lg" disabled={busy} onClick={() => void social("lovable")}><LovableMark className="!size-[18px]" />Continue with Lovable</Button>
    </div>}
  </div>;
}