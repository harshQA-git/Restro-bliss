export type UserRole = "customer" | "admin";

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  mrp: number;
  selling_price: number;
  stock_count: number;
  images: string[];
  is_featured: boolean;
  created_at: string;
}

export interface CartItem {
  product_id: string;
  title: string;
  selling_price: number;
  mrp: number;
  stock_count: number;
  image: string;
  category: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  discount_percent: number;
  is_active: boolean;
  expiry_date: string;
}

export type OrderStatus =
  | "Pending"
  | "Forwarded to Supplier"
  | "Shipped"
  | "Delivered";

export type PaymentMode = "Online Payment" | "Cash on Delivery";
export type PaymentStatus = "Pending" | "Paid";

export interface OrderItem {
  product_id: string;
  title: string;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  coupon_code: string | null;
  discount_amount: number;
  total_amount: number;
  payment_mode: PaymentMode;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  created_at: string;
}

