"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Fingerprint,
  Github,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

const DEFAULT_AMBIENT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260201_052917_7fc4e418-3123-40bf-b5ba-394c28eb4b3a.mp4";

export interface SplitCinemaAuthProps {
  brandName?: string;
  headline?: string;
  quote?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  videoUrl?: string;
  onAuthenticated?: (email: string) => void;
}

export function SplitCinemaAuth({
  brandName = "Pulse AI",
  headline = "Ship autonomous workflows without losing human control.",
  quote = "We moved our entire support & ops pipeline onto Pulse AI in four days. Median resolution dropped from 14m to 38s.",
  quoteAuthor = "Elena Vance",
  quoteRole = "VP Engineering, Orbit Cloud",
  videoUrl = DEFAULT_AMBIENT_VIDEO,
  onAuthenticated,
}: SplitCinemaAuthProps) {
  const [email, setEmail] = useState("alex@orbit.dev");
  const [step, setStep] = useState<"email" | "otp" | "done">("email");
  const [otp, setOtp] = useState<string[]>(["4", "8", "2", "9", "1", "6"]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep("otp");
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("done");
    onAuthenticated?.(email);
  };

  return (
    <div
      className="grid w-full overflow-hidden rounded-2xl border lg:grid-cols-12"
      style={{
        background: "var(--sc-bg-elev, #0b0f17)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      {/* Left: Ambient Cinema Panel */}
      <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden p-7 lg:col-span-6 lg:min-h-[540px] lg:p-10">
        <video
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,7,11,0.55) 0%, rgba(5,7,11,0.35) 45%, rgba(5,7,11,0.92) 100%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
              style={{
                background: "var(--sc-accent, #7dd3fc)",
                color: "var(--sc-accent-ink, #04131c)",
              }}
            >
              {brandName.slice(0, 1)}
            </span>
            <span>{brandName}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            99.98% uptime
          </span>
        </div>

        <div className="relative z-10 mt-10 space-y-5">
          <p className="text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
            {headline}
          </p>
          <blockquote className="rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
            <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">“{quote}”</p>
            <footer className="mt-3 flex items-center justify-between text-xs text-slate-400">
              <span className="font-medium text-white">{quoteAuthor}</span>
              <span>{quoteRole}</span>
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Right: Auth Form */}
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
        <div className="mx-auto w-full max-w-sm">
          {step === "email" && (
            <>
              <div className="mb-6">
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.16em]"
                  style={{ color: "var(--sc-muted, #9aa6be)" }}
                >
                  Workspace Access
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
                  Sign in to {brandName}
                </h2>
                <p
                  className="mt-1.5 text-sm"
                  style={{ color: "var(--sc-muted, #9aa6be)" }}
                >
                  Continue with SSO, Passkey, or a 6-digit verification code.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setStep("done");
                    onAuthenticated?.("google-oauth@orbit.dev");
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-90"
                  style={{
                    background: "var(--sc-surface, rgba(255,255,255,0.04))",
                    borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
                  }}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Google SSO
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep("done");
                    onAuthenticated?.("github-oauth@orbit.dev");
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-90"
                  style={{
                    background: "var(--sc-surface, rgba(255,255,255,0.04))",
                    borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
                  }}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </button>
              </div>

              <div className="my-5 flex items-center gap-3">
                <div
                  className="h-px flex-1"
                  style={{ background: "var(--sc-line, rgba(255,255,255,0.12))" }}
                />
                <span
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: "var(--sc-subtle, #66748f)" }}
                >
                  or email code
                </span>
                <div
                  className="h-px flex-1"
                  style={{ background: "var(--sc-line, rgba(255,255,255,0.12))" }}
                />
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-3.5">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Work email</label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                      style={{ color: "var(--sc-subtle, #66748f)" }}
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="name@company.com"
                      className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm outline-none transition focus:ring-2"
                      style={{
                        background: "var(--sc-bg, #05070b)",
                        borderColor: "var(--sc-line-strong, rgba(255,255,255,0.2))",
                      }}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
                  style={{
                    background: "var(--sc-accent, #7dd3fc)",
                    color: "var(--sc-accent-ink, #04131c)",
                  }}
                >
                  Send 6-digit code
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </>
          )}

          {step === "otp" && (
            <form onSubmit={handleVerify} className="space-y-5">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                  style={{
                    borderColor: "var(--sc-line, rgba(255,255,255,0.14))",
                    color: "var(--sc-muted, #9aa6be)",
                  }}
                >
                  <KeyRound className="h-3 w-3" />
                  Verification sent
                </span>
                <h2 className="mt-2.5 text-xl font-semibold tracking-tight">
                  Enter 6-digit code
                </h2>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--sc-muted, #9aa6be)" }}
                >
                  We sent a one-time security code to <strong>{email}</strong>.
                </p>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    aria-label={`Digit ${idx + 1}`}
                    className="h-12 w-full rounded-xl border text-center font-mono text-lg font-semibold outline-none focus:ring-2"
                    style={{
                      background: "var(--sc-bg, #05070b)",
                      borderColor: "var(--sc-line-strong, rgba(255,255,255,0.22))",
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("email")}
                  className="rounded-xl border px-3.5 py-2.5 text-xs font-medium"
                  style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                  style={{
                    background: "var(--sc-accent, #7dd3fc)",
                    color: "var(--sc-accent-ink, #04131c)",
                  }}
                >
                  Verify & enter workspace
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {step === "done" && (
            <div className="space-y-4 rounded-2xl border p-6 text-center" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }}>
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h3 className="text-lg font-semibold">Session authenticated</h3>
              <p className="text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                Signed in as <strong>{email}</strong> with hardware-backed session token.
              </p>
              <button
                type="button"
                onClick={() => setStep("email")}
                className="rounded-lg border px-3.5 py-1.5 text-xs font-medium"
                style={{ borderColor: "var(--sc-line-strong, rgba(255,255,255,0.2))" }}
              >
                Reset demo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export interface FloatingGlassAuthProps {
  brandName?: string;
  ssoDomains?: string[];
}

export function FloatingGlassAuth({
  brandName = "Orbit Workspace",
  ssoDomains = ["acme.com", "enterprise.io", "orbit.dev"],
}: FloatingGlassAuthProps) {
  const [email, setEmail] = useState("sarah@acme.com");
  const [status, setStatus] = useState<"idle" | "passkey" | "sent">("idle");

  const detectedSso = useMemo(() => {
    const domain = email.split("@")[1]?.toLowerCase() ?? "";
    return ssoDomains.includes(domain) ? domain : null;
  }, [email, ssoDomains]);

  return (
    <div
      className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden rounded-2xl border p-6"
      style={{
        background:
          "radial-gradient(640px 300px at 50% 0%, rgba(56,189,248,0.16), transparent 65%), var(--sc-bg, #05070b)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border p-7 backdrop-blur-xl"
        style={{
          background: "var(--sc-surface, rgba(15, 20, 29, 0.78))",
          borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
          boxShadow: "0 24px 60px -24px rgba(0,0,0,0.65)",
        }}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4" style={{ color: "var(--sc-accent, #7dd3fc)" }} />
            <span>{brandName}</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
            <Lock className="h-3 w-3" />
            SOC2 · Passkey Ready
          </span>
        </div>

        <h2 className="text-xl font-semibold tracking-tight">Sign in with zero friction</h2>
        <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
          Enterprise domains auto-route to SAML 2.0. Try <code>@acme.com</code>.
        </p>

        <div className="mt-5 space-y-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Work email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus("idle");
              }}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                background: "var(--sc-bg, #05070b)",
                borderColor: "var(--sc-line-strong, rgba(255,255,255,0.2))",
              }}
            />
          </div>

          {detectedSso && (
            <div className="flex items-center justify-between rounded-xl border border-sky-400/30 bg-sky-400/10 px-3 py-2 text-xs">
              <span className="flex items-center gap-1.5 text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                SAML SSO enabled for <strong>{detectedSso}</strong>
              </span>
              <span className="font-mono text-[10px] uppercase text-sky-200">Okta</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStatus("sent")}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
            style={{
              background: "var(--sc-accent, #7dd3fc)",
              color: "var(--sc-accent-ink, #04131c)",
            }}
          >
            {detectedSso ? `Continue with ${detectedSso} SSO` : "Email me a magic link"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setStatus("passkey")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition hover:opacity-90"
            style={{
              background: "var(--sc-bg-elev, #0b0f17)",
              borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
            }}
          >
            <Fingerprint className="h-4 w-4" />
            Sign in with Touch ID / Passkey
          </button>
        </div>

        {status !== "idle" && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
            {status === "passkey"
              ? "Hardware Passkey verified via WebAuthn. Redirecting to /workspace..."
              : detectedSso
                ? `SAML handshake initiated for ${detectedSso}.`
                : `Magic sign-in link sent to ${email}.`}
          </div>
        )}
      </div>
    </div>
  );
}

export interface TerminalDevAuthProps {
  cliCommand?: string;
  deviceCode?: string;
}

export function TerminalDevAuth({
  cliCommand = "npx pulse-cli login --scope=agents:write",
  deviceCode = "PLS-94K2-8XM",
}: TerminalDevAuthProps) {
  const [copied, setCopied] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(deviceCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border font-mono"
      style={{
        background: "#06080d",
        borderColor: "rgba(255,255,255,0.14)",
        color: "#e2e8f0",
      }}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" />
          <span>device-auth · oauth2-pkce</span>
        </div>
        <span className="text-[11px] text-slate-500">expires in 09:42</span>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-7">
          <p className="text-xs text-slate-400">$ {cliCommand}</p>
          <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-xs leading-relaxed">
            <p className="text-slate-400">[1/3] Requesting device authorization...</p>
            <p className="text-sky-300">[2/3] Confirm code matches your terminal:</p>
            <p className="mt-2 text-lg font-bold tracking-[0.2em] text-white">{deviceCode}</p>
            <p className="mt-2 text-emerald-400">
              {authorized
                ? "[3/3] ✓ Session granted — token saved to ~/.pulse/credentials.json"
                : "[3/3] Waiting for browser approval..."}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 md:col-span-5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400">
              Verify Device Code
            </p>
            <p className="mt-1 font-sans text-xs text-slate-300">
              Only approve if you ran this command on your local machine.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied code" : "Copy device code"}
            </button>
            <button
              type="button"
              onClick={() => setAuthorized((v) => !v)}
              className="rounded-lg bg-emerald-400 px-3 py-2 font-sans text-xs font-semibold text-slate-950 transition hover:opacity-90"
            >
              {authorized ? "Revoke CLI session" : "Authorize CLI session"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FunnelAuthShowcase() {
  const [variant, setVariant] = useState<"split" | "glass" | "terminal">("split");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "split", label: "Split Cinema + 6-Digit OTP" },
          { id: "glass", label: "Floating Glass + SAML/Passkey" },
          { id: "terminal", label: "Developer CLI Device Auth" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setVariant(item.id as "split" | "glass" | "terminal")}
            className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
            style={
              variant === item.id
                ? {
                    background: "var(--sc-accent, #38bdf8)",
                    color: "var(--sc-accent-ink, #04131c)",
                    borderColor: "transparent",
                  }
                : {
                    background: "transparent",
                    borderColor: "var(--sc-line-strong, rgba(255,255,255,0.16))",
                    color: "var(--sc-ink, #f4f7fc)",
                  }
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      {variant === "split" && <SplitCinemaAuth />}
      {variant === "glass" && <FloatingGlassAuth />}
      {variant === "terminal" && <TerminalDevAuth />}
    </div>
  );
}
