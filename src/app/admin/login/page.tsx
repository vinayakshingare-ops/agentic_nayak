"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [step, setStep] = useState<"credentials" | "enroll" | "verify">(
    "credentials"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [factorId, setFactorId] = useState("");
  const [qrSvg, setQrSvg] = useState("");
  const [totpSecret, setTotpSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePasswordLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      const { data: aal } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (aal?.currentLevel === "aal2") {
        router.push("/admin");
        router.refresh();
        return;
      }

      const { data: factors } = await supabase.auth.mfa.listFactors();
      const verifiedTotp = factors?.totp?.find(
        (f) => f.status === "verified"
      );

      if (verifiedTotp) {
        setFactorId(verifiedTotp.id);
        setStep("verify");
      } else {
        const { data: enrollData, error: enrollError } =
          await supabase.auth.mfa.enroll({
            factorType: "totp",
            friendlyName: "Nayak Admin Authenticator",
          });
        if (enrollError || !enrollData) {
          setError(enrollError?.message || "Unable to start 2FA setup.");
          return;
        }
        setFactorId(enrollData.id);
        setQrSvg(enrollData.totp.qr_code);
        setTotpSecret(enrollData.totp.secret);
        setStep("enroll");
      }
    } catch {
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyTotp(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: verifyError } =
        await supabase.auth.mfa.challengeAndVerify({
          factorId,
          code: totpCode.trim(),
        });

      if (verifyError) {
        setError(verifyError.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Invalid 2FA code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!configured) {
    return (
      <div className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-surface-subtle p-7">
          <Lock className="h-7 w-7 text-accent" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-bold text-navy">
            Admin setup required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-600">
            Add your Supabase keys in <code className="font-semibold">.env.local</code>{" "}
            and run <code className="font-semibold">supabase/schema.sql</code>{" "}
            to enable private admin login with 2FA.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-center gap-2.5 text-accent">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Private Admin • 2FA Required
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-navy">
          {step === "credentials"
            ? "Sign in to Nayak Admin"
            : step === "enroll"
              ? "Set up 2FA Authenticator"
              : "Enter 6-digit 2FA code"}
        </h1>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
          >
            {error}
          </div>
        )}

        {step === "credentials" ? (
          <form onSubmit={handlePasswordLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-navy"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy focus:border-accent focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-navy"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy focus:border-accent focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Continue</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyTotp} className="mt-6 space-y-4">
            {step === "enroll" && qrSvg && (
              <div className="rounded-2xl border border-slate-200 bg-surface-subtle p-4 text-center">
                <p className="text-xs font-medium text-navy-600">
                  Scan this QR code with Google Authenticator or Authy:
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrSvg}
                  alt="2FA QR Code"
                  className="mx-auto mt-3 h-44 w-44 rounded-xl bg-white p-2"
                />
                <p className="mt-2 break-all text-[11px] text-navy-600">
                  Secret: {totpSecret}
                </p>
              </div>
            )}

            <div>
              <label
                htmlFor="totp-code"
                className="block text-sm font-semibold text-navy"
              >
                6-digit authenticator code
              </label>
              <input
                id="totp-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                placeholder="123456"
                className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-center text-lg font-bold tracking-widest text-navy focus:border-accent focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Verify &amp; enter Admin</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
