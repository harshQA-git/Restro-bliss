"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { ShieldAlert, X } from "lucide-react";

export function UnauthorizedNotice() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isUnauthorized = searchParams.get("unauthorized") === "1";

  if (!isUnauthorized) return null;

  return (
    <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        role="alert"
        className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
      >
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600" />
          <span>
            Admin access required. Sign in via{" "}
            <strong>Admin Console</strong> (<code className="text-xs">/login</code>) to open{" "}
            <code className="rounded bg-rose-100 px-1 py-0.5 text-xs">
              /admin/*
            </code>{" "}
            routes.
          </span>
        </div>
        <button
          type="button"
          aria-label="Dismiss notice"
          onClick={() => router.replace("/")}
          className="rounded-lg p-1 text-rose-500 transition hover:bg-rose-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
