"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  Minus,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Product } from "@/types/store";
import { calculateDiscountPercent, formatCurrency } from "@/lib/format";
import { readImageFileAsDataUrl } from "@/lib/imageUpload";
import { useStore } from "./StoreProvider";

const DEFAULT_CATEGORIES = [
  "Tech & Gadgets",
  "Home & Living",
  "Desk Setup",
  "Kitchen & Brew",
  "Lifestyle & Fitness",
];

const CUSTOM_CATEGORY_VALUE = "__custom__";

interface FormState {
  title: string;
  category: string;
  customCategory: string;
  sellingPrice: string;
  mrp: string;
  stockCount: string;
  description: string;
  images: string[];
}

function createInitialFormState(defaultCategory: string): FormState {
  return {
    title: "",
    category: defaultCategory,
    customCategory: "",
    sellingPrice: "",
    mrp: "",
    stockCount: "25",
    description: "",
    images: [],
  };
}

export function AdminProductsClient() {
  const searchParams = useSearchParams();
  const { products, addProduct, updateProduct, deleteProduct, updateStock } =
    useStore();

  const availableCategories = useMemo(() => {
    const merged = new Set<string>(DEFAULT_CATEGORIES);
    for (const p of products) {
      if (p.category.trim()) merged.add(p.category.trim());
    }
    return Array.from(merged);
  }, [products]);

  const [isFormOpen, setIsFormOpen] = useState(
    () => searchParams.get("add") === "1"
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(() =>
    createInitialFormState(DEFAULT_CATEGORIES[0])
  );
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [isReadingImages, setIsReadingImages] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<{
    id: string;
    title: string;
    category: string;
    mode: "created" | "updated";
  } | null>(null);
  const [filterCategory, setFilterCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (filterCategory === "All") return products;
    return products.filter((p) => p.category === filterCategory);
  }, [products, filterCategory]);

  function openNewProductForm() {
    setEditingId(null);
    setForm(createInitialFormState(availableCategories[0] ?? DEFAULT_CATEGORIES[0]));
    setImageUrlInput("");
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditProductForm(product: Product) {
    setEditingId(product.id);
    const inDropdown = availableCategories.includes(product.category);
    setForm({
      title: product.title,
      category: inDropdown ? product.category : CUSTOM_CATEGORY_VALUE,
      customCategory: inDropdown ? "" : product.category,
      sellingPrice: String(product.selling_price),
      mrp: String(product.mrp),
      stockCount: String(product.stock_count),
      description: product.description,
      images: [...product.images],
    });
    setImageUrlInput("");
    setFormError(null);
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setFormError(null);
  }

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setFormError(null);
    setIsReadingImages(true);
    try {
      const uploaded = await Promise.all(
        Array.from(files).map((file) => readImageFileAsDataUrl(file))
      );
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploaded],
      }));
    } catch {
      setFormError(
        "Could not read one of the selected image files. Please try another image."
      );
    } finally {
      setIsReadingImages(false);
      e.target.value = "";
    }
  }

  function handleAddImageUrl() {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\/|^data:image\//i.test(trimmed)) {
      setFormError("Please enter a valid image URL starting with http:// or https://");
      return;
    }
    setFormError(null);
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, trimmed],
    }));
    setImageUrlInput("");
  }

  function handleRemoveImage(idx: number) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const title = form.title.trim();
    const resolvedCategory =
      form.category === CUSTOM_CATEGORY_VALUE
        ? form.customCategory.trim()
        : form.category.trim();
    const sellingPrice = Number(form.sellingPrice);
    const parsedMrp = form.mrp.trim() ? Number(form.mrp) : sellingPrice;
    const stockCount = form.stockCount.trim()
      ? Math.max(0, Math.floor(Number(form.stockCount)))
      : 0;

    if (!title) {
      setFormError("Please enter a product name.");
      return;
    }
    if (!resolvedCategory) {
      setFormError("Please select or enter a product category.");
      return;
    }
    if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
      setFormError("Please enter a valid selling price greater than 0.");
      return;
    }
    if (!Number.isFinite(parsedMrp) || parsedMrp < sellingPrice) {
      setFormError("MRP must be greater than or equal to the selling price.");
      return;
    }
    if (!Number.isFinite(stockCount) || stockCount < 0) {
      setFormError("Please enter a valid stock count (0 or more).");
      return;
    }
    if (form.images.length === 0) {
      setFormError("Please upload at least one product image (or add an image URL).");
      return;
    }

    const description =
      form.description.trim() ||
      `${title} in ${resolvedCategory} — curated by VibeMart with direct doorstep delivery.`;

    if (editingId) {
      updateProduct(editingId, {
        title,
        category: resolvedCategory,
        selling_price: sellingPrice,
        mrp: parsedMrp,
        stock_count: stockCount,
        description,
        images: form.images,
      });
      setLastSaved({
        id: editingId,
        title,
        category: resolvedCategory,
        mode: "updated",
      });
    } else {
      const created = addProduct({
        title,
        category: resolvedCategory,
        selling_price: sellingPrice,
        mrp: parsedMrp,
        stock_count: stockCount,
        description,
        images: form.images,
        is_featured: true,
      });
      setLastSaved({
        id: created.id,
        title: created.title,
        category: created.category,
        mode: "created",
      });
    }

    setForm(createInitialFormState(resolvedCategory));
    setIsFormOpen(false);
    setEditingId(null);
  }

  const previewDiscount = calculateDiscountPercent(
    Number(form.mrp || form.sellingPrice),
    Number(form.sellingPrice)
  );

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#1E293B]">
            Product Manager ({products.length})
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Select a category, upload product images, set pricing, and publish
            straight to the storefront.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (isFormOpen && !editingId ? closeForm() : openNewProductForm())}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5B21B6]"
        >
          {isFormOpen && !editingId ? (
            <>
              <X className="h-4 w-4" />
              <span>Close Form</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </>
          )}
        </button>
      </div>

      {/* Success Banner after Upload / Update */}
      {lastSaved && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span>
              <strong>{lastSaved.title}</strong> was{" "}
              {lastSaved.mode === "created" ? "uploaded" : "updated"} in{" "}
              <strong>{lastSaved.category}</strong> and is now live on the
              storefront.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-2xs ring-1 ring-emerald-200 transition hover:bg-emerald-100"
            >
              View on Home Page
            </Link>
            <Link
              href={`/products?category=${encodeURIComponent(lastSaved.category)}`}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              View in {lastSaved.category}
            </Link>
          </div>
        </div>
      )}

      {/* Product Upload / Edit Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#6D28D9]/25 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#1E293B]">
                {editingId ? "Edit Product" : "Upload New Product"}
              </h3>
              <p className="text-xs text-slate-500">
                Uploaded products appear immediately on the Home page and in
                their selected category.
              </p>
            </div>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Close product form"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {formError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Category Dropdown */}
            <div>
              <label
                htmlFor="product-category"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Select Category *
              </label>
              <select
                id="product-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm font-medium text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>
                  + Add Custom Category
                </option>
              </select>

              {form.category === CUSTOM_CATEGORY_VALUE && (
                <input
                  type="text"
                  value={form.customCategory}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      customCategory: e.target.value,
                    }))
                  }
                  placeholder="Enter new category name..."
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#6D28D9]/15"
                />
              )}
            </div>

            {/* Product Name */}
            <div>
              <label
                htmlFor="product-title"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Product Name *
              </label>
              <input
                id="product-title"
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="e.g., AuraPods Pro ANC Wireless Earbuds"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
              />
            </div>

            {/* Selling Price */}
            <div>
              <label
                htmlFor="product-price"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Selling Price (₹) *
              </label>
              <input
                id="product-price"
                type="number"
                min="1"
                step="1"
                required
                value={form.sellingPrice}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, sellingPrice: e.target.value }))
                }
                placeholder="e.g., 1499"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
              />
            </div>

            {/* MRP & Stock */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="product-mrp"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    MRP (₹)
                  </label>
                  {previewDiscount > 0 && (
                    <span className="rounded-full bg-[#FF5A5F] px-2 py-0.5 text-[10px] font-bold text-white">
                      {previewDiscount}% OFF
                    </span>
                  )}
                </div>
                <input
                  id="product-mrp"
                  type="number"
                  min="1"
                  step="1"
                  value={form.mrp}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, mrp: e.target.value }))
                  }
                  placeholder="Optional"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="product-stock"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Stock Count
                </label>
                <input
                  id="product-stock"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stockCount}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, stockCount: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
                />
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label
                htmlFor="product-description"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Product Details / Description
              </label>
              <textarea
                id="product-description"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Key specs, materials, warranty, and highlights..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1E293B] outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#6D28D9]/15"
              />
            </div>

            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Upload Product Image *
              </label>

              <div className="mt-1.5 grid grid-cols-1 gap-3 lg:grid-cols-2">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#6D28D9]/30 bg-[#FAFAFC] px-4 py-6 text-center transition hover:border-[#6D28D9] hover:bg-[#6D28D9]/5">
                  <ImagePlus className="h-7 w-7 text-[#6D28D9]" />
                  <span className="mt-2 text-sm font-semibold text-[#1E293B]">
                    {isReadingImages
                      ? "Processing image..."
                      : "Click to upload image from device"}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500">
                    PNG, JPG, WEBP supported (multiple allowed)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>

                <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-[#FAFAFC] p-4">
                  <p className="text-xs font-semibold text-slate-600">
                    Or paste an image URL
                  </p>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#1E293B] outline-none transition focus:border-[#6D28D9]"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="rounded-xl border border-[#6D28D9]/30 bg-white px-3 py-2 text-xs font-semibold text-[#6D28D9] transition hover:bg-[#6D28D9] hover:text-white"
                    >
                      Add URL
                    </button>
                  </div>
                </div>
              </div>

              {form.images.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {form.images.map((img, idx) => (
                    <div
                      key={`${img.slice(0, 32)}-${idx}`}
                      className="relative h-20 w-24 overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <Image
                        src={img}
                        alt={`Upload preview ${idx + 1}`}
                        fill
                        unoptimized
                        sizes="96px"
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        aria-label={`Remove image ${idx + 1}`}
                        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/75 text-white transition hover:bg-rose-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isReadingImages}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A5F] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e14b50] disabled:opacity-50"
            >
              <Upload className="h-4 w-4" />
              <span>{editingId ? "Save Changes" : "Upload Product"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Existing Products Table / List */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <h3 className="text-base font-bold text-[#1E293B]">
            Storefront Catalog ({filteredProducts.length})
          </h3>
          <select
            aria-label="Filter catalog by category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-[#FAFAFC] px-3 py-2 text-xs font-semibold text-[#1E293B] outline-none focus:border-[#6D28D9]"
          >
            <option value="All">All Categories</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {filteredProducts.map((product) => {
            const discountPercent = calculateDiscountPercent(
              product.mrp,
              product.selling_price
            );
            const primaryImage = product.images[0];

            return (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    {primaryImage ? (
                      <Image
                        src={primaryImage}
                        alt={product.title}
                        fill
                        unoptimized
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#6D28D9]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#6D28D9]">
                        {product.category}
                      </span>
                      {discountPercent > 0 && (
                        <span className="rounded-full bg-[#FF5A5F] px-2 py-0.5 text-[10px] font-bold text-white">
                          {discountPercent}% OFF
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm font-bold text-[#1E293B]">
                      {product.title}
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2 text-xs">
                      <span className="font-bold text-[#1E293B]">
                        {formatCurrency(product.selling_price)}
                      </span>
                      {product.mrp > product.selling_price && (
                        <span className="text-slate-400 line-through">
                          {formatCurrency(product.mrp)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center rounded-xl border border-slate-200 bg-[#FAFAFC] p-1">
                    <button
                      type="button"
                      aria-label={`Decrease stock for ${product.title}`}
                      onClick={() =>
                        updateStock(product.id, product.stock_count - 1)
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-14 text-center text-xs font-semibold text-[#1E293B]">
                      {product.stock_count === 0
                        ? "Out"
                        : `${product.stock_count} stock`}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase stock for ${product.title}`}
                      onClick={() =>
                        updateStock(product.id, product.stock_count + 1)
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEditProductForm(product)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#6D28D9]/40 hover:text-[#6D28D9]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  <Link
                    href={`/product/${product.id}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] transition hover:bg-slate-50"
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => deleteProduct(product.id)}
                    aria-label={`Delete ${product.title}`}
                    className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

