"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type Mode = "signin" | "signup";
type Feedback = { kind: "error" | "success"; text: string } | null;

function friendlyAuthError(code?: string): string {
  switch (code) {
    case "invalid_credentials":
      return "The email or password is incorrect. Check them and try again.";
    case "email_not_confirmed":
      return "Please confirm your email address before signing in.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try signing in instead.";
    case "weak_password":
      return "Choose a stronger password with at least 8 characters.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "signup_disabled":
    case "email_provider_disabled":
      return "Email sign-up is currently unavailable. Please try again later.";
    default:
      return "We could not complete that request. Check your connection and try again.";
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (active && !error && data.user) {
          router.replace("/dashboard/study-planner");
        }
      })
      .catch(() => {
        // The form remains available if the initial session check fails.
      });

    return () => {
      active = false;
    };
  }, [router]);

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setPassword("");
    setConfirmPassword("");
    setFeedback(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const cleanEmail = email.trim();

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({
        kind: "error",
        text: "Enter a valid email address.",
      });
      return;
    }

    if (password.length < 8) {
      setFeedback({
        kind: "error",
        text: "Your password must contain at least 8 characters.",
      });
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setFeedback({
        kind: "error",
        text: "The two passwords do not match.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

        if (error || !data.session) {
          setFeedback({
            kind: "error",
            text: friendlyAuthError(error?.code),
          });
          return;
        }

        router.replace("/dashboard/study-planner");
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        setFeedback({
          kind: "error",
          text: friendlyAuthError(error.code),
        });
        return;
      }

      if (data.session) {
        router.replace("/dashboard/study-planner");
        return;
      }

      setMode("signin");
      setPassword("");
      setConfirmPassword("");
      setFeedback({
        kind: "success",
        text: "Check your email to confirm your account. Then return here and sign in.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "We could not reach the account service. Check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const isSignUp = mode === "signup";

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-16">
      <title>{isSignUp ? "Create account | Commune Bridge" : "Sign in | Commune Bridge"}</title>

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
        >
          <span aria-hidden="true">←</span>
          Back to Commune Bridge
        </Link>

        <div className="mt-8">
          <h1 className="text-4xl md:text-5xl font-black text-cyan-400">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-4 text-gray-300">
            {isSignUp
              ? "Create one secure Commune Bridge account to keep your study tasks private."
              : "Sign in to access your private Commune Bridge study tasks."}
          </p>
        </div>

        <div
          className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-black/30 p-1"
          role="group"
          aria-label="Account options"
        >
          <button
            type="button"
            aria-pressed={!isSignUp}
            onClick={() => switchMode("signin")}
            disabled={submitting}
            className={`rounded-xl px-4 py-3 font-bold transition disabled:opacity-60 ${
              !isSignUp ? "bg-cyan-500 text-black" : "text-gray-300 hover:bg-white/10"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            aria-pressed={isSignUp}
            onClick={() => switchMode("signup")}
            disabled={submitting}
            className={`rounded-xl px-4 py-3 font-bold transition disabled:opacity-60 ${
              isSignUp ? "bg-cyan-500 text-black" : "text-gray-300 hover:bg-white/10"
            }`}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate aria-busy={submitting}>
          <div>
            <label htmlFor="email" className="mb-2 block font-semibold">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={submitting}
              aria-required="true"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={submitting}
              aria-required="true"
              aria-describedby="password-help"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
            />
            <p id="password-help" className="mt-2 text-sm text-gray-400">
              Use at least 8 characters.
            </p>
          </div>

          {isSignUp && (
            <div>
              <label htmlFor="confirm-password" className="mb-2 block font-semibold">
                Confirm password
              </label>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                disabled={submitting}
                aria-required="true"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
              />
            </div>
          )}

          <div role={feedback?.kind === "error" ? "alert" : "status"} aria-live="polite">
            {feedback && (
              <p
                className={`rounded-2xl border px-4 py-3 ${
                  feedback.kind === "error"
                    ? "border-red-400/40 bg-red-500/10 text-red-100"
                    : "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-cyan-500 px-6 py-4 font-bold text-black transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? isSignUp
                ? "Creating your account..."
                : "Signing you in..."
              : isSignUp
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          {isSignUp ? "Already have an account?" : "New to Commune Bridge?"}{" "}
          <button
            type="button"
            onClick={() => switchMode(isSignUp ? "signin" : "signup")}
            disabled={submitting}
            className="font-semibold text-cyan-400 underline underline-offset-4 hover:text-cyan-300 disabled:opacity-60"
          >
            {isSignUp ? "Sign in instead" : "Create an account"}
          </button>
        </p>
      </div>
    </main>
  );
}
