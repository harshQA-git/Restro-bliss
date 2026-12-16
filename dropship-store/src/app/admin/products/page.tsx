import { Suspense } from "react";
import { AdminProductsClient } from "@/components/AdminProductsClient";

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-24 animate-pulse rounded-2xl bg-slate-200/70" />
          <div className="h-96 animate-pulse rounded-2xl bg-slate-200/70" />
        </div>
      }
    >
      <AdminProductsClient />
    </Suspense>
  );
}

