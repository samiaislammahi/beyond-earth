"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, LogOut, Mail, ShieldCheck, UserPlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { sanitizeInternalPath } from "@/lib/validations";

function AuthFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const safeNext = sanitizeInternalPath(searchParams.get("next"), "/virtual-lab");

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [institution, setInstitution] = useState("");
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const supabaseConfigured = getSupabaseConfig().configured;

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setCurrentUserEmail(data.user?.email ?? null);
      setIsAdmin(data.user?.app_metadata?.role === "admin");
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUserEmail(session?.user?.email ?? null);
      setIsAdmin(session?.user?.app_metadata?.role === "admin");
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setMessage({
        type: "error",
        text: "Supabase environment variables are not configured yet.",
      });
      return;
    }

    setLoading(true);

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (error) {
        setMessage({ type: "error", text: error.message });
        return;
      }
      router.push(safeNext);
      router.refresh();
      return;
    }

    // Sign up
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName.trim() || email.split("@")[0],
          institution: institution.trim(),
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          safeNext
        )}`,
      },
    });

    if (error) {
      setLoading(false);
      setMessage({ type: "error", text: error.message });
      return;
    }

    if (data.user && data.session) {
      await supabase.from("profiles").upsert(
        {
          id: data.user.id,
          full_name: (fullName.trim() || email.split("@")[0]).slice(0, 120),
          institution: institution.trim().slice(0, 160),
        },
        { onConflict: "id", ignoreDuplicates: true }
      );
      setLoading(false);
      router.push(safeNext);
      router.refresh();
      return;
    }

    setLoading(false);
    setMessage({
      type: "success",
      text: "Account created! Check your email inbox to confirm your address before signing in.",
    });
  }

  async function handleSignOut() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setCurrentUserEmail(null);
    setIsAdmin(false);
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#050B18] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            BEYOND EARTH Research Account
          </span>
          <h1 className="font-display text-3xl font-bold text-[#F1F5F9]">
            {currentUserEmail
              ? "Signed In"
              : mode === "signin"
                ? "Researcher Sign In"
                : "Create Research Account"}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Access project submissions, lab observation logging, quiz progress
            history, and community Q&A.
          </p>
        </div>

        {!supabaseConfigured ? (
          <div className="rounded-2xl border border-[#3B82F6]/30 bg-[#050B18]/85 p-5 space-y-3 text-xs sm:text-sm text-[#94A3B8]">
            <p className="font-semibold text-[#F1F5F9]">
              Supabase Setup Pending
            </p>
            <p>
              To activate user authentication, database storage, and file
              uploads, add your Supabase project URL and publishable key into{" "}
              <code className="text-[#22D3EE]">.env.local</code> (see{" "}
              <code className="text-[#22D3EE]">.env.local.example</code>) and run{" "}
              <code className="text-[#22D3EE]">
                supabase/migrations/001_initial_schema.sql
              </code>
              .
            </p>
          </div>
        ) : currentUserEmail ? (
          <div className="space-y-4 rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-5 text-center">
            <p className="text-sm text-[#94A3B8]">Signed in as</p>
            <p className="font-display text-lg font-bold text-[#22D3EE]">
              {currentUserEmail}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={safeNext}
                className="btn-highlight rounded-xl px-5 py-2.5 text-xs sm:text-sm"
              >
                Continue to Lab
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  <ShieldCheck className="h-4 w-4 text-[#22D3EE]" />
                  Admin Review Queue
                </Link>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#3B82F6]/25 bg-[#050B18] p-1">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  mode === "signin"
                    ? "bg-[#3B82F6] text-[#F1F5F9]"
                    : "text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  mode === "signup"
                    ? "bg-[#3B82F6] text-[#F1F5F9]"
                    : "text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <>
                  <label htmlFor="auth-full-name" className="block space-y-1 text-xs text-[#94A3B8]">
                    <span>Full Name *</span>
                    <input
                      id="auth-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
                    />
                  </label>
                  <label htmlFor="auth-institution" className="block space-y-1 text-xs text-[#94A3B8]">
                    <span>Institution / University</span>
                    <input
                      id="auth-institution"
                      name="institution"
                      type="text"
                      autoComplete="organization"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g. BUTEX / Jhenaidah Textile Engineering College"
                      className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
                    />
                  </label>
                </>
              )}

              <label htmlFor="auth-email" className="block space-y-1 text-xs text-[#94A3B8]">
                <span>Email Address *</span>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
                />
              </label>

              <label htmlFor="auth-password" className="block space-y-1 text-xs text-[#94A3B8]">
                <span>
                  {mode === "signup"
                    ? "Password * (min 8 characters)"
                    : "Password *"}
                </span>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  required
                  minLength={mode === "signup" ? 8 : 1}
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
                />
              </label>

              {message && (
                <p
                  className={`text-xs ${
                    message.type === "success" ? "text-[#22D3EE]" : "text-red-400"
                  }`}
                >
                  {message.text}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-highlight flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm disabled:opacity-50"
              >
                {mode === "signin" ? (
                  <Mail className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                )}
                {loading
                  ? "Processing..."
                  : mode === "signin"
                    ? "Sign In"
                    : "Register Research Account"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-16 text-center text-sm text-[#94A3B8]">
          Loading authentication...
        </div>
      }
    >
      <AuthFormInner />
    </Suspense>
  );
}
