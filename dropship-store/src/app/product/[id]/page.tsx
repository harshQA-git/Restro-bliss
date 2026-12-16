import { Suspense } from "react";
import { ProductDetailClient } from "@/components/ProductDetailClient";

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ProductDetailClient productId={id} />
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="aspect-[4/3] animate-pulse rounded-3xl bg-slate-200/70 lg:col-span-7" />
            <div className="h-96 animate-pulse rounded-3xl bg-slate-200/70 lg:col-span-5" />
          </div>
        </div>
      }
    >
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}
