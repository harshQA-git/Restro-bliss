"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useStore } from "./StoreProvider";

interface NavbarSearchBarProps {
  className?: string;
}

export function NavbarSearchBar({ className }: NavbarSearchBarProps) {
  const { searchQuery, setSearchQuery } = useStore();
  const router = useRouter();

  function navigateHomeIfNeeded() {
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      router.push("/");
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    navigateHomeIfNeeded();
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search products"
      className={className}
    >
      <div className="relative w-full">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            navigateHomeIfNeeded();
          }}
          placeholder="Search products, gadgets, home..."
          className="w-full rounded-xl border border-slate-200 bg-[#FAFAFC] py-2 pl-10 pr-9 text-sm text-[#1E293B] placeholder:text-slate-400 outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-[#1E293B]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}

