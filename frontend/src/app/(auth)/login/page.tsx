"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Field from "@/components/auth/Field";
import { homePathForUser, useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const next = await login(email, password);
      router.replace(homePathForUser(next));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      {/* Background flourishes — soft brand glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-200 opacity-25 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-brand-100 opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-brand-300 opacity-20 blur-3xl" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between p-6 sm:p-8">
        <Link href="/" className="text-lg font-semibold text-gray-900">
          Mechanic
        </Link>
        <Link
          href="/register"
          className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
        >
          New here?{" "}
          <span className="font-semibold text-brand-600">Create an account</span>
        </Link>
      </header>

      {/* Centered card */}
      <main className="relative z-10 flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-8 shadow-xl shadow-gray-900/5 backdrop-blur-xl sm:p-10">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-[-0.02em] text-gray-900">
                Welcome back.
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Sign in to your Mechanic account.
              </p>
            </div>

            {error ? (
              <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-5">
              <Field
                label="Email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
              <Field
                label="Password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={setPassword}
                placeholder="Your password"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600 hover:shadow-brand-500/35 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          </div>

          {/* Signup paths */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link
              href="/register"
              className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white/70 p-4 text-left text-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <div>
                <div className="font-semibold text-gray-900">For drivers</div>
                <div className="text-xs text-gray-500">Find help fast</div>
              </div>
              <ArrowIcon className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/register/mechanic"
              className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white/70 p-4 text-left text-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <div>
                <div className="font-semibold text-gray-900">For mechanics</div>
                <div className="text-xs text-gray-500">KES 200/wk · 0%</div>
              </div>
              <ArrowIcon className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}
