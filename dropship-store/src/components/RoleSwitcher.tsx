"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useStore } from "./StoreProvider";

export function RoleSwitcher() {
  const { role, isHydrated } = useStore();
  const targetHref = isHydrated && role === "admin" ? "/admin" : "/login";

  return (
    <Link
      href={targetHref}
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#6D28D9]/25 bg-[#6D28D9]/10 px-3 py-2 text-xs font-semibold text-[#6D28D9] transition hover:bg-[#6D28D9] hover:text-white"
    >
      <ShieldCheck className="h-4 w-4 shrink-0" />
      <span>
        Admin<span className="hidden sm:inline"> Console</span>
      </span>
    </Link>
  );
}
