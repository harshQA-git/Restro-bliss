"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { ChevronRight, LayoutGrid, Menu, X } from "lucide-react";
import { CategoryIcon } from "@/lib/categoryIcons";
import { useStore } from "./StoreProvider";

export function ProductsMenuTrigger() {
  const { isProductMenuOpen, toggleProductMenu } = useStore();

  return (
    <button
      type="button"
      onClick={toggleProductMenu}
      aria-label={isProductMenuOpen ? "Close categories menu" : "Open categories menu"}
      aria-expanded={isProductMenuOpen}
      aria-controls="categories-menu-drawer"
      title="Browse categories"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E293B] transition hover:border-[#6D28D9]/40 hover:bg-[#FAFAFC] hover:text-[#6D28D9]"
    >
      {isProductMenuOpen ? (
        <X className="h-5 w-5" />
      ) : (
        <Menu className="h-5 w-5" />
      )}
    </button>
  );
}

export function ProductsMenuDrawer() {
  const { products, isProductMenuOpen, closeProductMenu } = useStore();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [products]);

  useEffect(() => {
    if (!isProductMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProductMenu();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProductMenuOpen, closeProductMenu]);

  if (!isProductMenuOpen) return null;

  return (
    <div
      id="categories-menu-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="categories-menu-title"
      className="fixed inset-0 z-50 flex justify-start"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={closeProductMenu}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Left Slide-Over Categories Menu */}
      <aside className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl sm:max-w-sm">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6D28D9] text-white">
              <LayoutGrid className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="categories-menu-title"
                  className="text-base font-bold text-[#1E293B]"
                >
                  Categories
                </h2>
                <span className="rounded-full bg-[#6D28D9]/10 px-2 py-0.5 text-xs font-bold text-[#6D28D9]">
                  {categories.length}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Select a category to view products
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeProductMenu}
            aria-label="Close categories menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Categories Only List */}
        <nav aria-label="Product categories" className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-2.5">
            {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.name)}`}
                    onClick={closeProductMenu}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-[#6D28D9]/40 hover:bg-[#6D28D9]/[0.04] hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] transition group-hover:bg-[#6D28D9] group-hover:text-white">
                        <CategoryIcon category={category.name} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#1E293B] group-hover:text-[#6D28D9]">
                          {category.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {category.count}{" "}
                          {category.count === 1 ? "product" : "products"}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#6D28D9]" />
                  </Link>
                </li>
            ))}
          </ul>
        </nav>

        {/* Drawer Footer */}
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 text-xs text-slate-500">
          Tap any category above to view full product images, prices, and
          details.
        </div>
      </aside>
    </div>
  );
}
