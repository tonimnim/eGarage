"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Field from "@/components/auth/Field";
import { homePathForUser, useAuth } from "@/lib/auth";

export default function DriverRegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== passwordConfirmation) {
      setError("Passwords do not match");
      return;
    }

    setIsSubmitting(true);
    try {
      const next = await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        role: "owner",
      });
      router.replace(homePathForUser(next));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* Left visual panel */}
      <aside className="relative hidden overflow-hidden bg-brand-950 lg:block">
        <Image
          src="/images/stranded-driver.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover object-[30%_top]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 from-0% via-brand-950/85 via-25% to-transparent to-65%" />
        <div className="absolute inset-0 bg-brand-950/15" />
        <div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-500 opacity-20 blur-3xl" />

        <Link
          href="/"
          className="absolute left-12 top-12 z-10 text-lg font-semibold text-white"
        >
          Mechanic
        </Link>

        <div className="relative z-10 flex h-full flex-col justify-end p-12">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-brand-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Driver Account
          </span>

          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            Help is{" "}
            <span className="bg-gradient-to-r from-brand-300 via-brand-200 to-white bg-clip-text text-transparent">
              minutes away.
            </span>
          </h2>

          <p className="mt-4 max-w-md text-lg text-white/75">
            Connect with verified mechanics anywhere in Africa. Real-time
            tracking, direct pricing, total peace of mind.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <DarkStat value="500+" label="Mechanics" />
            <DarkStat value="<15m" label="Response" />
            <DarkStat value="4.9★" label="Rating" />
          </div>
        </div>
      </aside>

      {/* Right form panel */}
      <main className="flex min-h-screen flex-col bg-white p-6 sm:p-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-semibold text-gray-900 lg:hidden"
          >
            Mechanic
          </Link>
          <span className="hidden lg:block" />
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
          >
            Already a member?{" "}
            <span className="font-semibold text-brand-600">Sign in</span>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-gray-900 sm:text-4xl">
            Create your driver account
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Free forever. No credit card. No subscription.
          </p>

          {error ? (
            <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Field
              label="Full name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={setName}
              placeholder="James Mwangi"
            />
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
              autoComplete="new-password"
              required
              value={password}
              onChange={setPassword}
              placeholder="At least 8 characters"
            />
            <Field
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              required
              value={passwordConfirmation}
              onChange={setPasswordConfirmation}
              placeholder="Re-enter password"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600 hover:shadow-brand-500/35 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating account..." : "Create driver account"}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <Link
            href="/register/mechanic"
            className="mt-8 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm transition-colors hover:bg-gray-100"
          >
            <div>
              <div className="font-semibold text-gray-900">
                Are you a mechanic?
              </div>
              <div className="text-gray-600">
                Switch to the mechanic signup
              </div>
            </div>
            <ArrowIcon className="h-4 w-4 text-gray-400" />
          </Link>

          <p className="mt-8 text-center text-xs text-gray-500">
            By creating an account, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
}

function DarkStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-white/50">
        {label}
      </div>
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
