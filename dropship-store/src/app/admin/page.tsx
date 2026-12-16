"use client";

import Link from "next/link";
import { Box, ClipboardList, LockKeyhole, Plus, RotateCcw } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export default function AdminDashboardPage() {
  const { products, orders, resetDemoData } = useStore();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            Module 1: Route Guard Active
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            Protected by both Next.js proxy middleware and client-side role
            checks. Switching back to <strong>Customer Mode</strong> at{" "}
            <code className="text-xs">/login</code> immediately redirects away
            from{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
              /admin/*
            </code>
            .
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6D28D9]/10 text-[#6D28D9]">
            <Box className="h-5 w-5" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#1E293B]">
              Product Manager ({products.length})
            </h2>
            <span className="rounded-full bg-[#6D28D9]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#6D28D9]">
              Module 3
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            Add/edit/delete products, select categories, upload images, and set
            prices &amp; live stock at{" "}
            <code className="text-xs">/admin/products</code>.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link
              href="/admin/products?add=1"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6D28D9] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#5B21B6]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Product</span>
            </Link>
            <Link
              href="/admin/products"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#6D28D9]/40 hover:text-[#6D28D9]"
            >
              Manage All ({products.length}) &rarr;
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Orders Dashboard ({orders.length})
            </h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              Module 5
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            View placed orders, copy customer shipping addresses in one click,
            and update fulfillment statuses at{" "}
            <code className="text-xs">/admin/orders</code>.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <p className="text-xs text-slate-500">
          All catalog, cart, coupon (<code className="font-semibold">SAVE20</code>), and order state is persisted in browser{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5">localStorage</code>.
        </p>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );
}
