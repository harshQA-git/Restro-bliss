"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Box, LayoutDashboard, ShieldCheck } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { role, isHydrated } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && role !== "admin") {
      router.replace("/?unauthorized=1");
    }
  }, [isHydrated, role, router]);

  if (!isHydrated || role !== "admin") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-24 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#6D28D9]/20 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6D28D9] text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
              Admin Workspace &bull; RBAC Protected
            </p>
            <h1 className="text-lg font-bold text-[#1E293B]">
              VibeMart Store Owner Console
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#FAFAFC] px-3 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#6D28D9]/40 hover:text-[#6D28D9]"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#6D28D9]/25 bg-[#6D28D9]/10 px-3 py-2 text-xs font-semibold text-[#6D28D9] transition hover:bg-[#6D28D9] hover:text-white"
          >
            <Box className="h-3.5 w-3.5" />
            <span>Product Manager</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </div>

      {children}
    </div>
  );
}
