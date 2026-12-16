"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Ban,
  Heart,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { calculateDiscountPercent, formatCurrency } from "@/lib/format";
import { useStore } from "./StoreProvider";

export function NavbarFavoritesButton() {
  const { totalFavorites, isFavoritesOpen, toggleFavoritesDrawer } = useStore();
  const hasFavorites = totalFavorites > 0;

  return (
    <button
      type="button"
      onClick={toggleFavoritesDrawer}
      aria-label={`Favorites with ${totalFavorites} ${totalFavorites === 1 ? "product" : "products"}`}
      aria-expanded={isFavoritesOpen}
      aria-controls="favorites-drawer"
      title={`Favorites (${totalFavorites})`}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl transition ${
        hasFavorites
          ? "bg-[#FF5A5F] text-white shadow-md shadow-[#FF5A5F]/25 ring-2 ring-[#FF5A5F]/20 hover:bg-[#e14b50]"
          : "border border-[#FF5A5F]/35 bg-[#FF5A5F]/10 text-[#FF5A5F] shadow-sm hover:bg-[#FF5A5F] hover:text-white"
      }`}
    >
      <Heart className={`h-5 w-5 ${hasFavorites ? "fill-current" : ""}`} />
      <span
        className={`absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-extrabold leading-none text-white shadow-sm ring-2 ring-white ${
          hasFavorites ? "bg-[#6D28D9]" : "bg-[#FF5A5F]"
        }`}
      >
        {totalFavorites}
      </span>
    </button>
  );
}

export function FavoritesDrawer() {
  const {
    products,
    favorites,
    isFavoritesOpen,
    closeFavoritesDrawer,
    toggleFavorite,
    addToCart,
  } = useStore();

  const favoriteProducts = useMemo(() => {
    const map = new Map(products.map((p) => [p.id, p]));
    return favorites
      .map((id) => map.get(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [products, favorites]);

  useEffect(() => {
    if (!isFavoritesOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeFavoritesDrawer();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFavoritesOpen, closeFavoritesDrawer]);

  if (!isFavoritesOpen) return null;

  return (
    <div
      id="favorites-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={closeFavoritesDrawer}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A5F] text-white">
              <Heart className="h-4 w-4 fill-current" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="favorites-drawer-title"
                  className="text-base font-bold text-[#1E293B]"
                >
                  Favorites
                </h2>
                <span className="rounded-full bg-[#FF5A5F]/10 px-2 py-0.5 text-xs font-bold text-[#FF5A5F]">
                  {favoriteProducts.length}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Saved items you love on VibeMart
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeFavoritesDrawer}
            aria-label="Close favorites"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {favoriteProducts.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-[#FAFAFC] p-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A5F]/10 text-[#FF5A5F]">
                <Heart className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-bold text-[#1E293B]">
                No favorite products yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Tap the heart icon on any product to save it here for quick
                access.
              </p>
              <button
                type="button"
                onClick={closeFavoritesDrawer}
                className="mt-5 rounded-xl bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B21B6]"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {favoriteProducts.map((product) => {
                const isOutOfStock = product.stock_count === 0;
                const discountPercent = calculateDiscountPercent(
                  product.mrp,
                  product.selling_price
                );
                const primaryImage = product.images[0];

                return (
                  <li
                    key={product.id}
                    className="rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-[#6D28D9]/30 hover:shadow-sm"
                  >
                    <div className="flex gap-3">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeFavoritesDrawer}
                        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100"
                      >
                        {primaryImage ? (
                          <Image
                            src={primaryImage}
                            alt={product.title}
                            fill
                            unoptimized
                            sizes="80px"
                            className={`object-cover ${
                              isOutOfStock ? "grayscale-[35%] opacity-75" : ""
                            }`}
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] text-slate-400">
                            No image
                          </div>
                        )}
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6D28D9]">
                            {product.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(product)}
                            aria-label={`Remove ${product.title} from favorites`}
                            title="Remove from favorites"
                            className="rounded-lg p-1 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <Link
                          href={`/product/${product.id}`}
                          onClick={closeFavoritesDrawer}
                          className="mt-0.5 block"
                        >
                          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#1E293B] hover:text-[#6D28D9]">
                            {product.title}
                          </h3>
                        </Link>

                        <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                          <span className="text-sm font-extrabold text-[#1E293B]">
                            {formatCurrency(product.selling_price)}
                          </span>
                          {product.mrp > product.selling_price && (
                            <span className="text-xs text-slate-400 line-through">
                              {formatCurrency(product.mrp)}
                            </span>
                          )}
                          {discountPercent > 0 && (
                            <span className="rounded-full bg-[#FF5A5F] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              {discountPercent}% OFF
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
                      <button
                        type="button"
                        disabled={isOutOfStock}
                        onClick={() => addToCart(product, 1)}
                        className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isOutOfStock
                            ? "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400"
                            : "bg-[#FF5A5F] text-white hover:bg-[#e14b50]"
                        }`}
                      >
                        {isOutOfStock ? (
                          <>
                            <Ban className="h-3.5 w-3.5" />
                            <span>Out of Stock</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="h-3.5 w-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeFavoritesDrawer}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] transition hover:bg-[#FAFAFC] hover:text-[#6D28D9]"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}

