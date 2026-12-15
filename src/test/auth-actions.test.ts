import { beforeEach, describe, expect, it, vi } from "vitest";
const auth = vi.hoisted(() => ({ signUp: vi.fn(), signInWithPassword: vi.fn(), resetPasswordForEmail: vi.fn(), updateUser: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth } }));
import { createAccount, requestPasswordReset, resetPassword, signIn } from "@/lib/auth-actions";

describe("Customer accounts", () => {
  beforeEach(() => vi.resetAllMocks());
  it("creates sign-in-only accounts without profile fields and waits for confirmation", async () => {
    auth.signUp.mockResolvedValue({ data: { session: null }, error: null });
    expect(await createAccount("customer@example.com", "test-password", "https://store.example")).toBe("confirm-email");
    expect(auth.signUp).toHaveBeenCalledWith({ email: "customer@example.com", password: "test-password", options: { emailRedirectTo: "https://store.example" } });
  });
  it("recognizes an authenticated signup only when the service returns a session", async () => {
    auth.signUp.mockResolvedValue({ data: { session: { user: { id: "customer" } } }, error: null });
    expect(await createAccount("customer@example.com", "test-password", "https://store.example")).toBe("signed-in");
  });
  it("surfaces rejected email sign-in", async () => {
    auth.signInWithPassword.mockResolvedValue({ error: new Error("Invalid login credentials") });
    await expect(signIn("customer@example.com", "wrong")).rejects.toThrow("Invalid login credentials");
  });
  it("sends recovery to the public reset page on the current store", async () => {
    auth.resetPasswordForEmail.mockResolvedValue({ error: null });
    await requestPasswordReset("customer@example.com", "https://store.example");
    expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("customer@example.com", { redirectTo: "https://store.example/reset-password" });
  });
  it("updates a recovery password without a current-password credential", async () => {
    auth.updateUser.mockResolvedValue({ error: null });
    await resetPassword("new-password");
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "new-password" });
  });
});