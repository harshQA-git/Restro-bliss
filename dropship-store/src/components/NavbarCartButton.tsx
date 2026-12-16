"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useStore } from "./StoreProvider";

export function NavbarCartButton() {
  const { totalCartItems } = useStore();
  const hasItems = totalCartItems > 0;

  return (
    <Link
      href="/"
      aria-label={`Shopping cart with ${totalCartItems} ${totalCartItems === 1 ? "item" : "items"}`}
      title={`Cart (${totalCartItems} ${totalCartItems === 1 ? "item" : "items"})`}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl transition ${
        hasItems
          ? "bg-[#6D28D9] text-white shadow-md shadow-[#6D28D9]/25 ring-2 ring-[#6D28D9]/20 hover:bg-[#5B21B6]"
          : "border border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#6D28D9] shadow-sm hover:bg-[#6D28D9] hover:text-white"
      }`}
    >
      <ShoppingCart className="h-5 w-5" />
      <span
        className={`absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-extrabold leading-none text-white shadow-sm ring-2 ring-white ${
          hasItems ? "bg-[#FF5A5F]" : "bg-[#6D28D9]"
        }`}
      >
        {totalCartItems}
      </span>
    </Link>
  );
}
