import { Suspense } from "react";
import { HomeProductsGrid } from "@/components/HomeProductsGrid";
import { UnauthorizedNotice } from "@/components/UnauthorizedNotice";

export default function HomePage() {
  return (
    <div className="pb-16">
      <Suspense fallback={null}>
        <UnauthorizedNotice />
      </Suspense>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <HomeProductsGrid />
      </div>
    </div>
  );
}
