-- =============================================================================
-- Optional Sample Seed Data for Dropshipping Storefront
-- Run this in Supabase SQL Editor AFTER running schema.sql
-- =============================================================================

INSERT INTO public.products (title, description, category, mrp, selling_price, stock_count, images, is_featured, is_active)
VALUES
  (
    'AeroPulse MagSafe 3-in-1 Foldable Wireless Charger',
    'Ultra-slim Qi2 magnetic charging station engineered for simultaneous fast charging of iPhone, Apple Watch, and AirPods. Aerospace-grade aluminum hinge folds flat for effortless carry.',
    'Tech & Gadgets',
    4999.00,
    2499.00,
    28,
    ARRAY[
      'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=1000&q=80'
    ],
    true,
    true
  ),
  (
    'Lumina Smart Sunset & RGB Ambient Desk Lamp',
    'App-controlled architectural light bar with 16M dynamic scenes, warm 2700K sunset projection, and music-reactive ambient modes for studio setups and cozy bedrooms.',
    'Home & Living',
    3499.00,
    1899.00,
    14,
    ARRAY[
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    true,
    true
  ),
  (
    'KeyCraft 75% Gasket Mechanical Keyboard (Hot-Swap)',
    'Compact wireless tri-mode mechanical keyboard featuring acoustic silicone dampening, PBT double-shot keycaps, and pre-lubed linear switches for zero-fatigue typing.',
    'Desk Setup',
    8999.00,
    5999.00,
    9,
    ARRAY[
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1000&q=80'
    ],
    true,
    true
  ),
  (
    'ThermoBrew Precision Pour-Over Electric Kettle',
    'Variable-temperature gooseneck kettle with PID thermal control (40°C–100°C), matte stainless finish, and built-in brew stopwatch for specialty coffee extraction.',
    'Kitchen & Brew',
    5499.00,
    3799.00,
    0,
    ARRAY[
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80'
    ],
    true,
    true
  ),
  (
    'NomadPro Vacuum Insulated Smart Bottle (650ml)',
    'Double-wall 316 medical-grade steel hydration flask with LED cap temperature readout and 24-hour ice retention. Fits all standard car cup holders.',
    'Lifestyle & Fitness',
    1999.00,
    1299.00,
    45,
    ARRAY[
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80'
    ],
    false,
    true
  ),
  (
    'ErgoLift CNC Aluminum Laptop Stand',
    'Precision-milled ventilated laptop riser lifting screens to ergonomic eye level. Supports laptops up to 17 inches with non-slip silicone contact pads.',
    'Desk Setup',
    2299.00,
    2299.00,
    19,
    ARRAY[
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
    ],
    false,
    true
  ),
  (
    'SonicPulse Mini Deep-Tissue Percussion Massager',
    'Pocket-sized brushless massage gun delivering 4 speed levels up to 3200 RPM with ultra-quiet 42dB operation and USB-C fast charging.',
    'Lifestyle & Fitness',
    4599.00,
    2699.00,
    12,
    ARRAY[
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80'
    ],
    false,
    true
  ),
  (
    'NordicMist Ultrasonic Essential Oil Diffuser',
    'Ceramic matte stone aromatherapy diffuser with whisper-quiet mist output, auto waterless shut-off, and warm breathing nightlight.',
    'Home & Living',
    2799.00,
    1599.00,
    0,
    ARRAY[
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80'
    ],
    false,
    true
  );

INSERT INTO public.coupons (code, discount_percent, is_active, expiry_date)
VALUES
  ('WELCOME15', 15, true, now() + interval '180 days'),
  ('FLASH25', 25, true, now() + interval '30 days')
ON CONFLICT (code) DO NOTHING;

