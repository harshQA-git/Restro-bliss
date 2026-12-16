"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { CategoryIcon } from "@/lib/categoryIcons";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

export function HomeProductsGrid() {
  const { products, searchQuery, setSearchQuery } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, activeCategory, searchQuery]);

  const trimmedQuery = searchQuery.trim();

  return (
    <section aria-label="Product catalog">
      {/* Highlighted Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-[#6D28D9] text-white shadow-md shadow-[#6D28D9]/25 ring-2 ring-[#6D28D9]/20"
                    : "border border-slate-200 bg-white text-[#1E293B] shadow-2xs hover:border-[#6D28D9]/45 hover:bg-[#6D28D9]/5 hover:text-[#6D28D9]"
                }`}
              >
                <CategoryIcon
                  category={category}
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-white" : "text-[#6D28D9]"
                  }`}
                />
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {trimmedQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF5A5F]/30 bg-[#FF5A5F]/10 px-3 py-2 text-xs font-semibold text-[#FF5A5F] transition hover:bg-[#FF5A5F]/15"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear &ldquo;{trimmedQuery}&rdquo;</span>
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-bold text-[#1E293B]">
            No matching products found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try switching categories or clearing your search filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B21B6]"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
