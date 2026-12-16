"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, KeyRound, ShieldCheck, User } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export default function LoginPage() {
  const router = useRouter();
  const { role, setRole } = useStore();
  const [email, setEmail] = useState("admin@kovagoods.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState<string | null>(null);

  function handleAdminSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      email.trim().toLowerCase() === "admin@kovagoods.com" &&
      password === "admin123"
    ) {
      setRole("admin");
      router.push("/admin");
      router.refresh();
      return;
    }

    setError(
      "Invalid demo admin credentials. Use admin@kovagoods.com / admin123 or click one of the quick role buttons below."
    );
  }

  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            Mock Auth &bull; Instant LocalStorage Session
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            Role Switcher &amp; Admin Login
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Current active role:{" "}
            <span className="font-bold uppercase text-slate-900">{role}</span>
          </p>
        </div>

        {/* One-Click Demo Role Switcher */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setRole("customer");
              router.push("/");
              router.refresh();
            }}
            className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-slate-300 hover:bg-slate-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow-sm">
              <User className="h-4 w-4" />
            </span>
            <span className="mt-2.5 text-sm font-bold text-slate-900">
              Customer Mode
            </span>
            <span className="mt-0.5 text-xs text-slate-500">
              Browse store &amp; test /admin block
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole("admin");
              router.push("/admin");
              router.refresh();
            }}
            className="flex flex-col items-start rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-left transition hover:border-indigo-300 hover:bg-indigo-100/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="mt-2.5 text-sm font-bold text-indigo-950">
              Store Admin Mode
            </span>
            <span className="mt-0.5 text-xs text-indigo-700">
              Unlock protected /admin/* routes
            </span>
          </button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          <span>Or Admin Form Login</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAdminSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Demo Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Demo Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600"
          >
            <KeyRound className="h-4 w-4" />
            <span>Sign In as Admin</span>
          </button>
        </form>
      </div>
    </section>
  );
}
