"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { CategoryIcon } from "@/lib/categoryIcons";
import { calculateDiscountPercent } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

type SortMode = "featured" | "price-asc" | "price-desc" | "discount";

export function CategoryFilterGrid() {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return [
      { name: "All", count: products.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({
        name,
        count,
      })),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = products.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    const sorted = [...base];
    switch (sortMode) {
      case "price-asc":
        sorted.sort((a, b) => a.selling_price - b.selling_price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.selling_price - a.selling_price);
        break;
      case "discount":
        sorted.sort(
          (a, b) =>
            calculateDiscountPercent(b.mrp, b.selling_price) -
            calculateDiscountPercent(a.mrp, a.selling_price)
        );
        break;
      default:
        break;
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortMode]);

  return (
    <div className="space-y-12">
      {/* Featured Categories */}
      <section id="categories" aria-labelledby="categories-heading">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6D28D9]">
              Browse by Collection
            </p>
            <h2
              id="categories-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-[#1E293B]"
            >
              Featured Categories
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Select a category to filter live inventory
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#6D28D9] bg-[#6D28D9] text-white shadow-md"
                    : "border-slate-200 bg-white text-[#1E293B] hover:border-[#6D28D9]/40 hover:bg-[#FAFAFC]"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#6D28D9]/10 text-[#6D28D9]"
                  }`}
                >
                  <CategoryIcon category={cat.name} className="h-4 w-4" />
                </span>
                <span className="mt-3 line-clamp-1 text-sm font-semibold">
                  {cat.name}
                </span>
                <span
                  className={`mt-0.5 text-xs ${
                    active ? "text-slate-300" : "text-slate-400"
                  }`}
                >
                  {cat.count} {cat.count === 1 ? "item" : "items"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <section id="catalog" aria-labelledby="catalog-heading">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              id="catalog-heading"
              className="text-2xl font-bold tracking-tight text-[#1E293B]"
            >
              {selectedCategory === "All"
                ? "Trending Dropship Catalog"
                : selectedCategory}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gadgets, lamps, gear..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 sm:w-64"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <select
                aria-label="Sort products"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 sm:w-auto"
              >
                <option value="featured">Featured First</option>
                <option value="discount">Biggest Discount</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search filter or switching back to all
              categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
