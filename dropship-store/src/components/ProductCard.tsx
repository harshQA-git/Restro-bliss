"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, ArrowUpRight, Ban, Heart } from "lucide-react";
import type { Product } from "@/types/store";
import { calculateDiscountPercent, formatCurrency } from "@/lib/format";
import { useStore } from "./StoreProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const favorited = isFavorite(product.id);
  const isOutOfStock = product.stock_count === 0;
  const discountPercent = calculateDiscountPercent(
    product.mrp,
    product.selling_price
  );
  const primaryImage = product.images[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#6D28D9]/40 hover:shadow-lg hover:shadow-[#6D28D9]/10">
      <Link
        href={`/product/${product.id}`}
        className="relative aspect-[5/4] w-full overflow-hidden bg-slate-100"
      >
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition duration-500 group-hover:scale-105 ${
              isOutOfStock ? "grayscale-[35%] opacity-80" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-slate-400">
            No image available
          </div>
        )}

        {/* Dynamic Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {isOutOfStock && (
            <span className="inline-flex items-center rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
              Out of Stock
            </span>
          )}
          {discountPercent > 0 && (
            <span className="inline-flex items-center rounded-full bg-[#FF5A5F] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
            {product.category}
          </span>
          {!isOutOfStock && product.stock_count <= 10 && (
            <span className="text-[11px] font-medium text-amber-600">
              Only {product.stock_count} left
            </span>
          )}
        </div>

        <Link href={`/product/${product.id}`} className="mt-1 block">
          <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-[#1E293B] transition group-hover:text-[#6D28D9]">
            {product.title}
          </h3>
        </Link>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-base font-extrabold tracking-tight text-[#1E293B] sm:text-lg">
            {formatCurrency(product.selling_price)}
          </span>
          {product.mrp > product.selling_price && (
            <span className="text-xs font-medium text-slate-400 line-through">
              {formatCurrency(product.mrp)}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-1.5 pt-1">
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(product, 1)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
              isOutOfStock
                ? "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400"
                : "bg-[#FF5A5F] text-white shadow-sm hover:bg-[#e14b50] active:scale-[0.99]"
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

          <button
            type="button"
            onClick={() => toggleFavorite(product)}
            aria-label={
              favorited
                ? `Remove ${product.title} from favorites`
                : `Add ${product.title} to favorites`
            }
            aria-pressed={favorited}
            title={favorited ? "Remove from favorites" : "Add to favorites"}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
              favorited
                ? "border-[#FF5A5F] bg-[#FF5A5F]/10 text-[#FF5A5F]"
                : "border-slate-200 bg-white text-[#1E293B] hover:border-[#FF5A5F]/50 hover:text-[#FF5A5F]"
            }`}
          >
            <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
          </button>

          <Link
            href={`/product/${product.id}`}
            aria-label={`View details for ${product.title}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1E293B] transition hover:border-[#6D28D9]/40 hover:bg-[#FAFAFC] hover:text-[#6D28D9]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
