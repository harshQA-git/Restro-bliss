import { Suspense } from "react";
import { CategoryProductsClient } from "@/components/CategoryProductsClient";

export default function CategoryProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="space-y-6">
            <div className="h-24 animate-pulse rounded-3xl bg-slate-200/70" />
            <div className="h-96 animate-pulse rounded-3xl bg-slate-200/70" />
          </div>
        }
      >
        <CategoryProductsClient />
      </Suspense>
    </div>
  );
}

