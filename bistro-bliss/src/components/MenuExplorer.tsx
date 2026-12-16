"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MENU_ITEMS, type MenuCategory } from "@/data/bistro";

const TABS: MenuCategory[] = [
  "All",
  "Breakfast",
  "Main Dishes",
  "Drinks",
  "Desserts",
];

function normalizeCategory(param: string | null): MenuCategory {
  if (!param) return "All";
  const match = TABS.find((t) => t.toLowerCase() === param.toLowerCase());
  return match ?? "All";
}

export function MenuExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = normalizeCategory(searchParams.get("category"));
  const [activeTab, setActiveTab] = useState<MenuCategory>(initialCategory);

  const visibleItems =
    activeTab === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-12 flex flex-wrap items-center justify-center gap-[15px]"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`h-[48px] rounded-[50px] px-7 text-[16px] font-bold leading-[24px] transition ${
                active
                  ? "bg-[#AD343E] text-white"
                  : "border border-[#DBDFD0] bg-white text-[#2C2F24] hover:border-[#2C2F24]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Menu Cards Grid */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-[12px] border-[1.5px] border-[#DBDFD0] bg-white text-center transition hover:shadow-[0px_3px_50px_rgba(0,0,0,0.06)]"
          >
            <div className="h-[230px] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="px-7 py-7">
              <p className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#AD343E]">
                $ {item.price.toFixed(2)}
              </p>
              <h2 className="mt-3.5 text-[20px] font-bold leading-[26px] text-[#2C2F24]">
                {item.title}
              </h2>
              <p className="mt-3.5 text-[16px] leading-[24px] text-[#414536]">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
