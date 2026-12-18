import { Suspense } from "react";
import { DELIVERY_APPS } from "@/data/bistro";
import { MenuExplorer } from "@/components/MenuExplorer";

export default function MenuPage() {
  return (
    <div>
      {/* Menu Header + Filterable Grid */}
      <section className="bg-white pb-24 pt-16 sm:pt-[85px]">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[557px] text-center">
            <h1 className="font-display text-[40px] font-normal leading-[1.08] text-[#2C2F24] sm:text-[64px] sm:leading-[70px]">
              Our Menu
            </h1>
            <p className="mt-5 text-[18px] leading-[28px] text-[#495460]">
              We consider all the drivers of change gives you the components you
              need to change to create a truly happens.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-[428px] animate-pulse rounded-[12px] bg-[#F9F9F7]"
                  />
                ))}
              </div>
            }
          >
            <MenuExplorer />
          </Suspense>
        </div>
      </section>

      {/* Order Through Apps */}
      <section id="delivery" className="bg-[#F9F9F7] py-20 lg:py-[120px]">
        <div className="mx-auto grid max-w-[1296px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
              You can order through apps
            </h2>
            <p className="mt-5 text-[16px] leading-[24px] text-[#414536]">
              Lorem ipsum dolor sit amet consectetur adipiscing elit enim
              bibendum sed et aliquet aliquet risus tempor semper.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
            {DELIVERY_APPS.map((app) => (
              <div
                key={app.name}
                className="flex h-[90px] items-center justify-center overflow-hidden rounded-[12px] border border-[#F9F9F7] bg-white px-6 shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5"
              >
                <img
                  src={app.src}
                  alt={app.name}
                  className={
                    app.fullCard
                      ? "h-[165px] w-auto max-w-none object-contain"
                      : "max-h-[34px] w-auto object-contain"
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
