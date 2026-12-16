"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Ban,
  Banknote,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { Product } from "@/types/store";
import { calculateDiscountPercent, formatCurrency } from "@/lib/format";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  productId: string;
}

export function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const { products, addToCart, openProductMenu, toggleFavorite, isFavorite } =
    useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const product: Product | undefined = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">
          This product may have been removed or the URL is incorrect.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
        >
          Back to Storefront
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock_count === 0;
  const favorited = isFavorite(product.id);
  const discountPercent = calculateDiscountPercent(
    product.mrp,
    product.selling_price
  );
  const savings = Math.max(0, product.mrp - product.selling_price);
  const images = product.images.length > 0 ? product.images : [];
  const activeImage = images[selectedImageIdx] ?? images[0];

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.category === product.category && b.category !== product.category
        ? -1
        : 1
    )
    .slice(0, 3);

  function handleAddToCart() {
    if (!product || isOutOfStock) return;
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          Storefront
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="text-slate-600 hover:text-slate-900"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="line-clamp-1 font-semibold text-slate-900">
          {product.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {activeImage ? (
              <Image
                src={activeImage}
                alt={product.title}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover ${
                  isOutOfStock ? "grayscale-[35%] opacity-85" : ""
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                No product image available
              </div>
            )}

            {/* Dynamic Badges on Gallery */}
            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              {isOutOfStock && (
                <span className="inline-flex items-center rounded-full bg-rose-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                  Out of Stock
                </span>
              )}
              {discountPercent > 0 && (
                <span className="inline-flex items-center rounded-full bg-[#FF5A5F] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                  {discountPercent}% OFF
                </span>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {images.map((img, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 bg-white transition ${
                      isSelected
                        ? "border-[#6D28D9] ring-2 ring-[#6D28D9]/20"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.title} preview ${idx + 1}`}
                      fill
                      unoptimized
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Info & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-[#6D28D9]/10 px-3 py-1 text-xs font-semibold text-[#6D28D9]">
                {product.category}
              </span>

              {isOutOfStock ? (
                <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
                  Out of Stock
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  In Stock ({product.stock_count} available)
                </span>
              )}
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
              {product.title}
            </h1>

            {/* Pricing Row */}
            <div className="mt-5 rounded-2xl border border-slate-100 bg-[#FAFAFC] p-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-[#1E293B]">
                  {formatCurrency(product.selling_price)}
                </span>

                {product.mrp > product.selling_price && (
                  <span className="text-base font-medium text-slate-400 line-through">
                    {formatCurrency(product.mrp)}
                  </span>
                )}

                {discountPercent > 0 && (
                  <span className="rounded-full bg-[#FF5A5F] px-2.5 py-0.5 text-xs font-bold text-white">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {savings > 0 && (
                <p className="mt-1.5 text-xs font-medium text-[#6D28D9]">
                  You save {formatCurrency(savings)} compared to MRP
                </p>
              )}
            </div>

            {/* Description */}
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Product Overview
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.description}
              </p>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-8 space-y-3">
              {!isOutOfStock && (
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Quantity
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-bold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={quantity >= product.stock_count}
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(product.stock_count, q + 1)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-sm font-bold transition ${
                    isOutOfStock
                      ? "cursor-not-allowed border border-rose-200 bg-rose-50 text-rose-500"
                      : justAdded
                        ? "bg-emerald-600 text-white shadow-md"
                        : "bg-[#FF5A5F] text-white shadow-md hover:bg-[#e14b50] active:scale-[0.99]"
                  }`}
                >
                  {isOutOfStock ? (
                    <>
                      <Ban className="h-4 w-4" />
                      <span>Out of Stock — Unavailable</span>
                    </>
                  ) : justAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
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
                  title={
                    favorited ? "Remove from favorites" : "Add to favorites"
                  }
                  className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl border transition ${
                    favorited
                      ? "border-[#FF5A5F] bg-[#FF5A5F]/10 text-[#FF5A5F]"
                      : "border-slate-200 bg-white text-[#1E293B] hover:border-[#FF5A5F]/50 hover:text-[#FF5A5F]"
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 ${favorited ? "fill-current" : ""}`}
                  />
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-5 text-xs font-semibold text-[#1E293B] sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-2.5">
                <Banknote className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>COD Available</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-2.5">
                <RotateCcw className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>7-Day Easy Return</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#FAFAFC] px-3 py-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>Fast Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[#1E293B]">
              You Might Also Like
            </h2>
            <button
              type="button"
              onClick={openProductMenu}
              className="text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6]"
            >
              Browse categories &rarr;
            </button>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
