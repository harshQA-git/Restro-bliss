import type { Coupon, Product } from "@/types/store";

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "AeroPulse MagSafe 3-in-1 Foldable Wireless Charger",
    description:
      "Ultra-slim Qi2 magnetic charging station engineered for simultaneous fast charging of iPhone, Apple Watch, and AirPods. Aerospace-grade aluminum hinge folds flat for effortless carry.",
    category: "Tech & Gadgets",
    mrp: 4999,
    selling_price: 2499,
    stock_count: 28,
    images: [
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: true,
    created_at: "2026-12-01T10:00:00Z",
  },
  {
    id: "prod-2",
    title: "Lumina Smart Sunset & RGB Ambient Desk Lamp",
    description:
      "App-controlled architectural light bar with 16M dynamic scenes, warm 2700K sunset projection, and music-reactive ambient modes for studio setups and cozy bedrooms.",
    category: "Home & Living",
    mrp: 3499,
    selling_price: 1899,
    stock_count: 14,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: true,
    created_at: "2026-12-02T10:00:00Z",
  },
  {
    id: "prod-3",
    title: "KeyCraft 75% Gasket Mechanical Keyboard (Hot-Swap)",
    description:
      "Compact wireless tri-mode mechanical keyboard featuring acoustic silicone dampening, PBT double-shot keycaps, and pre-lubed linear switches for zero-fatigue typing.",
    category: "Desk Setup",
    mrp: 8999,
    selling_price: 5999,
    stock_count: 9,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: true,
    created_at: "2026-12-03T10:00:00Z",
  },
  {
    id: "prod-4",
    title: "ThermoBrew Precision Pour-Over Electric Kettle",
    description:
      "Variable-temperature gooseneck kettle with PID thermal control (40°C–100°C), matte stainless finish, and built-in brew stopwatch for specialty coffee extraction.",
    category: "Kitchen & Brew",
    mrp: 5499,
    selling_price: 3799,
    stock_count: 0,
    images: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: true,
    created_at: "2026-12-04T10:00:00Z",
  },
  {
    id: "prod-5",
    title: "NomadPro Vacuum Insulated Smart Bottle (650ml)",
    description:
      "Double-wall 316 medical-grade steel hydration flask with LED cap temperature readout and 24-hour ice retention. Fits all standard car cup holders.",
    category: "Lifestyle & Fitness",
    mrp: 1999,
    selling_price: 1299,
    stock_count: 45,
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: false,
    created_at: "2026-12-05T10:00:00Z",
  },
  {
    id: "prod-6",
    title: "ErgoLift CNC Aluminum Laptop Stand",
    description:
      "Precision-milled ventilated laptop riser lifting screens to ergonomic eye level. Supports laptops up to 17 inches with non-slip silicone contact pads.",
    category: "Desk Setup",
    mrp: 2299,
    selling_price: 2299,
    stock_count: 19,
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80",
    ],
    is_featured: false,
    created_at: "2026-12-06T10:00:00Z",
  },
];

export const SEED_COUPONS: Coupon[] = [
  {
    code: "SAVE20",
    discount_percent: 20,
    is_active: true,
    expiry_date: "2027-12-31T23:59:59Z",
  },
];

