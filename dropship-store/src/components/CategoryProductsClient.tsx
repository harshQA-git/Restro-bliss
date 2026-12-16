"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Ban,
  Banknote,
  Check,
  ChevronRight,
  Heart,
  Menu,
  Minus,
  Plus,
  RotateCcw,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { Product } from "@/types/store";
import { CategoryIcon } from "@/lib/categoryIcons";
import { calculateDiscountPercent, formatCurrency } from "@/lib/format";
import { useStore } from "./StoreProvider";

function CategoryProductShowcase({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const favorited = isFavorite(product.id);
  const isOutOfStock = product.stock_count === 0;
  const discountPercent = calculateDiscountPercent(
    product.mrp,
    product.selling_price
  );
  const savings = Math.max(0, product.mrp - product.selling_price);
  const images = product.images;
  const activeImage = images[selectedImageIdx] ?? images[0];

  function handleAddToCart() {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Product Images */}
        <div className="lg:col-span-6">
          <Link
            href={`/product/${product.id}`}
            className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-100"
          >
            {activeImage ? (
              <Image
                src={activeImage}
                alt={product.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`object-cover transition duration-300 hover:scale-105 ${
                  isOutOfStock ? "grayscale-[35%] opacity-85" : ""
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                No product image available
              </div>
            )}

            <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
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
          </Link>

          {images.length > 1 && (
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {images.map((img, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1} for ${product.title}`}
                    className={`relative h-16 w-20 overflow-hidden rounded-xl border-2 bg-white transition ${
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
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Details, Pricing & Actions */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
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

            <Link href={`/product/${product.id}`} className="mt-3 block group">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#1E293B] transition group-hover:text-[#6D28D9]">
                {product.title}
              </h2>
            </Link>

            {/* Price & Savings */}
            <div className="mt-4 rounded-2xl border border-slate-100 bg-[#FAFAFC] p-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
                  {formatCurrency(product.selling_price)}
                </span>
                {product.mrp > product.selling_price && (
                  <span className="text-sm font-medium text-slate-400 line-through sm:text-base">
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
                <p className="mt-1 text-xs font-medium text-[#6D28D9]">
                  You save {formatCurrency(savings)} compared to MRP
                </p>
              )}
            </div>

            {/* Full Description */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Product Details
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.description}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
            {!isOutOfStock && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2">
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
                      setQuantity((q) => Math.min(product.stock_count, q + 1))
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                  isOutOfStock
                    ? "cursor-not-allowed border border-rose-200 bg-rose-50 text-rose-500"
                    : justAdded
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-[#FF5A5F] text-white shadow-sm hover:bg-[#e14b50]"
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
                title={favorited ? "Remove from favorites" : "Add to favorites"}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-3.5 text-sm font-semibold transition ${
                  favorited
                    ? "border-[#FF5A5F] bg-[#FF5A5F]/10 text-[#FF5A5F]"
                    : "border-slate-200 bg-white text-[#1E293B] hover:border-[#FF5A5F]/50 hover:text-[#FF5A5F]"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${favorited ? "fill-current" : ""}`}
                />
              </button>

              <Link
                href={`/product/${product.id}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <span>Open Product Page</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2 text-xs font-medium text-[#1E293B]/80 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#FAFAFC] px-3 py-2">
                <Banknote className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>COD Available</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#FAFAFC] px-3 py-2">
                <RotateCcw className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>7-Day Easy Return</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-[#FAFAFC] px-3 py-2">
                <Truck className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>Fast Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CategoryProductsClient() {
  const searchParams = useSearchParams();
  const { products, openProductMenu } = useStore();
  const selectedCategory = searchParams.get("category")?.trim() || "";

  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [products, selectedCategory]);

  const displayCategory = selectedCategory || "All Categories";

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <button
          type="button"
          onClick={openProductMenu}
          className="hover:text-slate-900"
        >
          Categories
        </button>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-semibold text-slate-900">{displayCategory}</span>
      </nav>

      {/* Category Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#6D28D9]/10 text-[#6D28D9]">
            <CategoryIcon category={displayCategory} className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
              {displayCategory}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {categoryProducts.length}{" "}
              {categoryProducts.length === 1 ? "product" : "products"} available
              with full specs &amp; pricing
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openProductMenu}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#6D28D9]/25 bg-[#6D28D9]/5 px-4 py-2.5 text-sm font-semibold text-[#6D28D9] transition hover:bg-[#6D28D9]/10 sm:self-auto"
        >
          <Menu className="h-4 w-4" />
          <span>Switch Category</span>
        </button>
      </div>

      {/* Category Products Showcase */}
      {categoryProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="text-lg font-bold text-slate-900">
            No products found in &ldquo;{displayCategory}&rdquo;
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Open the top-left menu to choose another category.
          </p>
          <button
            type="button"
            onClick={openProductMenu}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            <Menu className="h-4 w-4" />
            <span>Browse Categories</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {categoryProducts.map((product) => (
            <CategoryProductShowcase key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

