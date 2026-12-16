"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { SEED_COUPONS, SEED_PRODUCTS } from "@/data/seed";
import type {
  CartItem,
  Coupon,
  Order,
  OrderStatus,
  Product,
  UserRole,
} from "@/types/store";

const KEYS = {
  role: "kovagoods_role_v1",
  products: "kovagoods_products_v1",
  cart: "kovagoods_cart_v1",
  coupons: "kovagoods_coupons_v1",
  orders: "kovagoods_orders_v1",
  favorites: "kovagoods_favorites_v1",
} as const;

const ROLE_COOKIE = "kovagoods_role";
const EMPTY_CART: CartItem[] = [];
const EMPTY_ORDERS: Order[] = [];
const EMPTY_FAVORITES: string[] = [];

const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeAll(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (Object.values(KEYS).includes(event.key as (typeof KEYS)[keyof typeof KEYS])) {
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function makeJsonSnapshotReader<T>(key: string, fallback: T) {
  let lastRaw: string | null = "__UNINITIALIZED__";
  let cached: T = fallback;

  return (): T => {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === lastRaw) return cached;
      lastRaw = raw;
      if (!raw) {
        cached = fallback;
        return cached;
      }
      cached = JSON.parse(raw) as T;
      return cached;
    } catch {
      return fallback;
    }
  };
}

const readRoleSnapshot = (): UserRole => {
  if (typeof window === "undefined") return "customer";
  const val = window.localStorage.getItem(KEYS.role);
  return val === "admin" ? "admin" : "customer";
};
const getServerRole = (): UserRole => "customer";

const readProductsSnapshot = makeJsonSnapshotReader<Product[]>(
  KEYS.products,
  SEED_PRODUCTS
);
const getServerProducts = (): Product[] => SEED_PRODUCTS;

const readCartSnapshot = makeJsonSnapshotReader<CartItem[]>(
  KEYS.cart,
  EMPTY_CART
);
const getServerCart = (): CartItem[] => EMPTY_CART;

const readCouponsSnapshot = makeJsonSnapshotReader<Coupon[]>(
  KEYS.coupons,
  SEED_COUPONS
);
const getServerCoupons = (): Coupon[] => SEED_COUPONS;

const readOrdersSnapshot = makeJsonSnapshotReader<Order[]>(
  KEYS.orders,
  EMPTY_ORDERS
);
const getServerOrders = (): Order[] => EMPTY_ORDERS;

const readFavoritesSnapshot = makeJsonSnapshotReader<string[]>(
  KEYS.favorites,
  EMPTY_FAVORITES
);
const getServerFavorites = (): string[] => EMPTY_FAVORITES;

const noopSubscribe = () => () => {};

function setRoleCookie(role: UserRole) {
  if (typeof document === "undefined") return;
  document.cookie = `${ROLE_COOKIE}=${role}; path=/; max-age=2592000; SameSite=Lax`;
}

function writeStorageJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
  notifyListeners();
}

interface StoreContextValue {
  isHydrated: boolean;
  role: UserRole;
  setRole: (nextRole: UserRole) => void;
  products: Product[];
  cart: CartItem[];
  totalCartItems: number;
  cartSubtotal: number;
  coupons: Coupon[];
  orders: Order[];
  favorites: string[];
  totalFavorites: number;
  toastMessage: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isProductMenuOpen: boolean;
  openProductMenu: () => void;
  closeProductMenu: () => void;
  toggleProductMenu: () => void;
  isFavoritesOpen: boolean;
  openFavoritesDrawer: () => void;
  closeFavoritesDrawer: () => void;
  toggleFavoritesDrawer: () => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addProduct: (input: Omit<Product, "id" | "created_at">) => Product;
  updateProduct: (id: string, updates: Partial<Omit<Product, "id">>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, stockCount: number) => void;
  placeOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const role = useSyncExternalStore(subscribeAll, readRoleSnapshot, getServerRole);
  const products = useSyncExternalStore(
    subscribeAll,
    readProductsSnapshot,
    getServerProducts
  );
  const cart = useSyncExternalStore(subscribeAll, readCartSnapshot, getServerCart);
  const coupons = useSyncExternalStore(
    subscribeAll,
    readCouponsSnapshot,
    getServerCoupons
  );
  const orders = useSyncExternalStore(
    subscribeAll,
    readOrdersSnapshot,
    getServerOrders
  );
  const favorites = useSyncExternalStore(
    subscribeAll,
    readFavoritesSnapshot,
    getServerFavorites
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  const openProductMenu = useCallback(() => {
    setIsFavoritesOpen(false);
    setIsProductMenuOpen(true);
  }, []);
  const closeProductMenu = useCallback(() => setIsProductMenuOpen(false), []);
  const toggleProductMenu = useCallback(() => {
    setIsFavoritesOpen(false);
    setIsProductMenuOpen((prev) => !prev);
  }, []);

  const openFavoritesDrawer = useCallback(() => {
    setIsProductMenuOpen(false);
    setIsFavoritesOpen(true);
  }, []);
  const closeFavoritesDrawer = useCallback(() => setIsFavoritesOpen(false), []);
  const toggleFavoritesDrawer = useCallback(() => {
    setIsProductMenuOpen(false);
    setIsFavoritesOpen((prev) => !prev);
  }, []);

  // Seed default localStorage collections on first browser load and sync role cookie
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(KEYS.products)) {
      window.localStorage.setItem(KEYS.products, JSON.stringify(SEED_PRODUCTS));
    }
    if (!window.localStorage.getItem(KEYS.coupons)) {
      window.localStorage.setItem(KEYS.coupons, JSON.stringify(SEED_COUPONS));
    }
    if (!window.localStorage.getItem(KEYS.role)) {
      window.localStorage.setItem(KEYS.role, "customer");
    }
    setRoleCookie(readRoleSnapshot());
    notifyListeners();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const setRole = useCallback((nextRole: UserRole) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(KEYS.role, nextRole);
    }
    setRoleCookie(nextRole);
    notifyListeners();
    setToastMessage(
      nextRole === "admin"
        ? "Switched to Store Admin role"
        : "Switched to Customer role"
    );
  }, []);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    if (product.stock_count <= 0) return;

    const current = readCartSnapshot();
    const existing = current.find((item) => item.product_id === product.id);
    let nextCart: CartItem[];

    if (existing) {
      const nextQty = Math.min(existing.quantity + quantity, product.stock_count);
      nextCart = current.map((item) =>
        item.product_id === product.id ? { ...item, quantity: nextQty } : item
      );
    } else {
      const clampedQty = Math.min(Math.max(1, quantity), product.stock_count);
      nextCart = [
        ...current,
        {
          product_id: product.id,
          title: product.title,
          selling_price: product.selling_price,
          mrp: product.mrp,
          stock_count: product.stock_count,
          image: product.images[0] ?? "",
          category: product.category,
          quantity: clampedQty,
        },
      ];
    }

    writeStorageJson(KEYS.cart, nextCart);
    setToastMessage(`Added "${product.title}" to cart`);
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    const current = readCartSnapshot();
    const nextCart =
      quantity <= 0
        ? current.filter((item) => item.product_id !== productId)
        : current.map((item) =>
            item.product_id === productId
              ? {
                  ...item,
                  quantity: Math.min(quantity, Math.max(1, item.stock_count)),
                }
              : item
          );
    writeStorageJson(KEYS.cart, nextCart);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const current = readCartSnapshot();
    writeStorageJson(
      KEYS.cart,
      current.filter((item) => item.product_id !== productId)
    );
  }, []);

  const clearCart = useCallback(() => {
    writeStorageJson(KEYS.cart, EMPTY_CART);
  }, []);

  const toggleFavorite = useCallback((product: Product) => {
    const current = readFavoritesSnapshot();
    const exists = current.includes(product.id);
    const nextFavorites = exists
      ? current.filter((id) => id !== product.id)
      : [product.id, ...current];
    writeStorageJson(KEYS.favorites, nextFavorites);
    setToastMessage(
      exists
        ? `Removed "${product.title}" from favorites`
        : `Added "${product.title}" to favorites`
    );
  }, []);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const addProduct = useCallback(
    (input: Omit<Product, "id" | "created_at">): Product => {
      const newProduct: Product = {
        ...input,
        id: `prod-${Date.now().toString(36)}`,
        created_at: new Date().toISOString(),
      };
      const current = readProductsSnapshot();
      writeStorageJson(KEYS.products, [newProduct, ...current]);
      setToastMessage(`Added product "${newProduct.title}"`);
      return newProduct;
    },
    []
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<Omit<Product, "id">>) => {
      const current = readProductsSnapshot();
      writeStorageJson(
        KEYS.products,
        current.map((p) => (p.id === id ? { ...p, ...updates } : p))
      );
      setToastMessage("Product updated");
    },
    []
  );

  const deleteProduct = useCallback((id: string) => {
    const current = readProductsSnapshot();
    writeStorageJson(
      KEYS.products,
      current.filter((p) => p.id !== id)
    );
    setToastMessage("Product deleted");
  }, []);

  const updateStock = useCallback((id: string, stockCount: number) => {
    const safeStock = Math.max(0, Math.floor(stockCount));
    const current = readProductsSnapshot();
    writeStorageJson(
      KEYS.products,
      current.map((p) => (p.id === id ? { ...p, stock_count: safeStock } : p))
    );
  }, []);

  const placeOrder = useCallback((order: Order) => {
    const currentOrders = readOrdersSnapshot();
    writeStorageJson(KEYS.orders, [order, ...currentOrders]);

    // Deduct stock counts
    const currentProducts = readProductsSnapshot();
    const updatedProducts = currentProducts.map((p) => {
      const ordered = order.items.find((item) => item.product_id === p.id);
      if (!ordered) return p;
      return {
        ...p,
        stock_count: Math.max(0, p.stock_count - ordered.quantity),
      };
    });
    writeStorageJson(KEYS.products, updatedProducts);
    writeStorageJson(KEYS.cart, EMPTY_CART);
    setToastMessage(`Order ${order.order_number} placed!`);
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      const current = readOrdersSnapshot();
      writeStorageJson(
        KEYS.orders,
        current.map((o) =>
          o.id === orderId ? { ...o, order_status: status } : o
        )
      );
      setToastMessage(`Order status updated to "${status}"`);
    },
    []
  );

  const resetDemoData = useCallback(() => {
    writeStorageJson(KEYS.products, SEED_PRODUCTS);
    writeStorageJson(KEYS.coupons, SEED_COUPONS);
    writeStorageJson(KEYS.cart, EMPTY_CART);
    writeStorageJson(KEYS.orders, EMPTY_ORDERS);
    writeStorageJson(KEYS.favorites, EMPTY_FAVORITES);
    setToastMessage("Demo catalog & state reset");
  }, []);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalFavorites = useMemo(
    () =>
      favorites.filter((id) => products.some((product) => product.id === id))
        .length,
    [favorites, products]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.selling_price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      isHydrated,
      role,
      setRole,
      products,
      cart,
      totalCartItems,
      cartSubtotal,
      coupons,
      orders,
      favorites,
      totalFavorites,
      toastMessage,
      searchQuery,
      setSearchQuery,
      isProductMenuOpen,
      openProductMenu,
      closeProductMenu,
      toggleProductMenu,
      isFavoritesOpen,
      openFavoritesDrawer,
      closeFavoritesDrawer,
      toggleFavoritesDrawer,
      toggleFavorite,
      isFavorite,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
      placeOrder,
      updateOrderStatus,
      resetDemoData,
    }),
    [
      isHydrated,
      role,
      setRole,
      products,
      cart,
      totalCartItems,
      cartSubtotal,
      coupons,
      orders,
      favorites,
      totalFavorites,
      toastMessage,
      searchQuery,
      isProductMenuOpen,
      openProductMenu,
      closeProductMenu,
      toggleProductMenu,
      isFavoritesOpen,
      openFavoritesDrawer,
      closeFavoritesDrawer,
      toggleFavoritesDrawer,
      toggleFavorite,
      isFavorite,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
      placeOrder,
      updateOrderStatus,
      resetDemoData,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl ring-1 ring-white/10"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}

