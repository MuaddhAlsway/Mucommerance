import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProductDetails from "@/components/ui/productPageDetails";
import AdminDashboard from "@/components/AdminDashboard";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4001';

import {
  ShoppingBag, Heart, Search, Menu, X, Star,
  Plus, Minus, Trash2, ArrowRight, User, Package,
  MapPin, Bell, Settings, LogOut, Check, Eye,
  Grid3X3, AlignJustify, ChevronDown, Instagram,
  Youtube, Twitter, Truck, RefreshCw, Shield,
  Leaf, Recycle, Users, TrendingUp, Package2, Globe
} from "lucide-react";
// ─── Types ────────────────────────────────────────────────────────────────────

type Page = "home" | "shop" | "product" | "account" | "wishlist" | "admin" | "login" | "register" | "about" | "contact" | "shipping-info" | "returns" | "size-guide" | "sustainability" | "shipping-methods";

type UserRole = "customer" | "admin";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  gender: "Women" | "Men" | "Unisex";
  isNew?: boolean;
  isBestseller?: boolean;
  isTrending?: boolean;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  description: string;
  material: string;
}

interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface User {
  id: number;
  name: string;
  email: string;
  wishlist: number[];
  notifyDeals: boolean;
  role: UserRole;
}

interface OrderItem {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
  };
  quantity: number;
}

interface Order {
  id: number;
  orderNumber: string;
  userId: number;
  status: string;
  total: number;
  shipping: number;
  shippingMethod?: string;
  shippingMethodName?: string;
  items: OrderItem[];
  createdAt: string;
}

interface Deal {
  id: number;
  title: string;
  description: string;
  active: boolean;
  createdAt: string;
}

type AddToCartFn = (product: Product, size?: string, color?: string) => void;

// ─── Data ─────────────────────────────────────────────────────────────────────

let PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Structured Linen Blazer",
    price: 485,
    image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format",
    category: "Blazers",
    gender: "Women",
    isNew: true,
    isTrending: true,
    rating: 4.8,
    reviews: 127,
    colors: ["#111111", "#D4C5B0", "#8B7355"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A modern take on the classic blazer, crafted from premium European linen with a relaxed yet structured silhouette. Features subtle peak lapels and a single-button closure that balances tailored precision with effortless ease.",
    material: "100% European Linen",
  },
  {
    id: 2,
    name: "Cashmere Ribbed Turtleneck",
    price: 320,
    image: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format",
    category: "Knitwear",
    gender: "Women",
    isBestseller: true,
    rating: 4.9,
    reviews: 89,
    colors: ["#F5F3F0", "#111111", "#C4A882"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Luxuriously soft Grade-A Mongolian cashmere in a timeless ribbed construction. The elevated turtleneck creates a sleek, polished silhouette that transitions seamlessly from day to evening.",
    material: "100% Grade-A Mongolian Cashmere",
  },
  {
    id: 3,
    name: "Wide-Leg Wool Trousers",
    price: 275,
    originalPrice: 395,
    image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format",
    category: "Trousers",
    gender: "Women",
    isBestseller: true,
    rating: 4.7,
    reviews: 54,
    colors: ["#111111", "#6B6B6B", "#D4C5B0"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Impeccably tailored wide-leg trousers in a premium Italian wool blend. High-rise with pressed front creases, side pockets, and a concealed zip closure for a refined, uninterrupted line.",
    material: "72% Wool, 28% Polyester",
  },
  {
    id: 4,
    name: "Silk Slip Midi Dress",
    price: 595,
    image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format",
    category: "Dresses",
    gender: "Women",
    isNew: true,
    isTrending: true,
    rating: 4.9,
    reviews: 203,
    colors: ["#8B0000", "#111111", "#F5F3F0"],
    sizes: ["XS", "S", "M", "L"],
    description: "Fluid 100% mulberry silk charmeuse with an adjustable spaghetti-strap silhouette. Bias-cut construction drapes beautifully, catching light with a luminous finish that demands attention.",
    material: "100% Mulberry Silk",
  },
  {
    id: 5,
    name: "Vegetable-Tanned Leather Tote",
    price: 445,
    image: "https://images.unsplash.com/photo-1589363463135-e811e08d8ace?w=600&h=800&fit=crop&auto=format",
    category: "Bags",
    gender: "Unisex",
    isNew: true,
    rating: 4.6,
    reviews: 312,
    colors: ["#D4C5B0", "#111111", "#8B7355"],
    sizes: ["One Size"],
    description: "Handcrafted from full-grain Italian vegetable-tanned leather that develops a rich patina over time. Interior zip pocket, magnetic closure, and rolled top handles with optional shoulder strap.",
    material: "Full-Grain Italian Leather",
  },
  {
    id: 6,
    name: "Leather Chelsea Boots",
    price: 720,
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format",
    category: "Footwear",
    gender: "Unisex",
    isNew: true,
    isTrending: true,
    rating: 4.8,
    reviews: 176,
    colors: ["#111111", "#8B7355"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    description: "Handcrafted in Portugal from premium calfskin leather. Pull-on elastic gusset panels, leather-lined interior for breathability, and a durable leather sole with rubber heel insert for all-day comfort.",
    material: "Premium Calfskin Leather, Leather Sole",
  },
  {
    id: 7,
    name: "Gold Minimalist Watch",
    price: 890,
    image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format",
    category: "Watches",
    gender: "Unisex",
    isBestseller: true,
    rating: 4.9,
    reviews: 98,
    colors: ["#D4AF37", "#C0C0C0"],
    sizes: ["36mm", "40mm"],
    description: "Swiss-movement automatic timepiece with a 36-hour power reserve. Sapphire crystal glass, 5ATM water resistance, and premium Milanese mesh bracelet with a butterfly clasp.",
    material: "316L Stainless Steel, Sapphire Crystal",
  },
  {
    id: 8,
    name: "Tortoise Frame Sunglasses",
    price: 195,
    originalPrice: 265,
    image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format",
    category: "Eyewear",
    gender: "Unisex",
    rating: 4.5,
    reviews: 67,
    colors: ["#8B6914", "#111111"],
    sizes: ["One Size"],
    description: "Handcrafted Italian acetate frames with premium CR-39 polarized lenses offering UV400 protection. Classic clubmaster silhouette with a contemporary proportional twist — understated, instantly recognizable.",
    material: "Italian Acetate, CR-39 Polarized Lenses",
  },
];

let CATEGORIES = [
  { name: "Women", count: 284, image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format", alt: "Elegant woman in white dress" },
  { name: "Men", count: 196, image: "https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&h=800&fit=crop&auto=format", alt: "Man in tailored black suit" },
  { name: "New Arrivals", count: 48, image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", alt: "Fashion editorial woman in blazer" },
  { name: "Accessories", count: 127, image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format", alt: "Luxury fashion accessories" },
  { name: "Footwear", count: 89, image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", alt: "Premium leather boots" },
  { name: "Collections", count: 12, image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", alt: "Fashion collection editorial" },
];

let REVIEWS = [
  {
    id: 1, name: "Isabelle M.", location: "Paris, France", rating: 5, date: "March 2026",
    text: "The Structured Linen Blazer is absolutely impeccable. The quality surpasses anything I've found at this price point — the linen is breathable yet structured, and the tailoring is exceptional. I've worn it to three client dinners and received compliments every time.",
    product: "Structured Linen Blazer", verified: true, avatar: "IM",
  },
  {
    id: 2, name: "Camille A.", location: "New York, USA", rating: 5, date: "February 2026",
    text: "I was hesitant to spend this much on a turtleneck, but the cashmere quality is genuinely remarkable. Ultra-soft against the skin, doesn't pill, and has held its shape perfectly after a dozen wears. Worth every penny.",
    product: "Cashmere Ribbed Turtleneck", verified: true, avatar: "CA",
  },
  {
    id: 3, name: "Marcus T.", location: "London, UK", rating: 5, date: "January 2026",
    text: "MU-Commerce has become my go-to for investment pieces. The leather tote arrived beautifully packaged — the craftsmanship is extraordinary, you can feel the quality in every stitch. Shipping was faster than expected too.",
    product: "Vegetable-Tanned Leather Tote", verified: true, avatar: "MT",
  },
];

// ─── Utilities ────────────────────────────────────────────────────────────────

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

const serif = { fontFamily: "'Playfair Display', Georgia, serif" } as const;
const sans = { fontFamily: "'Manrope', system-ui, sans-serif" } as const;

// ─── StarRating ───────────────────────────────────────────────────────────────

function StarRating({ rating, count, size = "sm" }: { rating: number; count?: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            style={{ width: size === "sm" ? 11 : 14, height: size === "sm" ? 11 : 14 }}
            className={i <= Math.floor(rating) ? "fill-[#111] text-[#111]" : "fill-none text-[#CCC]"}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-muted-foreground">({count.toLocaleString()})</span>
      )}
    </div>
  );
}

// ─── ProductCard ──────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onView,
}: {
  product: Product;
  onAddToCart: AddToCartFn;
  onToggleWishlist: (id: number) => void;
  isWishlisted: boolean;
  onView: (p: Product) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative overflow-hidden bg-[#F0EDE8] aspect-[3/4] mb-4"
        onClick={() => onView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-[#111] text-white text-[9px] font-bold tracking-[0.2em] uppercase px-2 py-1">
              New
            </span>
          )}
          {discount && (
            <span className="bg-[#8B0000] text-white text-[9px] font-bold tracking-wider px-2 py-1">
              −{discount}%
            </span>
          )}
          {product.isBestseller && !product.isNew && (
            <span className="bg-[#D4C5B0] text-[#111] text-[9px] font-bold tracking-wider uppercase px-2 py-1">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white transition-all duration-200"
          style={{ opacity: hovered || isWishlisted ? 1 : 0 }}
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
          aria-label="Toggle wishlist"
        >
          <Heart
            style={{ width: 14, height: 14 }}
            className={cn("transition-all", isWishlisted ? "fill-[#111] text-[#111]" : "text-[#111]")}
          />
        </button>

        {/* Quick actions bar */}
        <div
          className="absolute bottom-0 left-0 right-0 flex transition-transform duration-300 ease-out"
          style={{ transform: hovered ? "translateY(0)" : "translateY(100%)" }}
        >
          <button
            className="flex-1 bg-[#111] text-white text-[10px] font-bold tracking-[0.2em] uppercase py-3.5 hover:bg-[#2a2a2a] transition-colors"
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
          >
            Add to Bag
          </button>
          <button
            className="w-11 bg-white border-l border-[#ddd] flex items-center justify-center hover:bg-[#F5F3F0] transition-colors"
            onClick={(e) => { e.stopPropagation(); onView(product); }}
            aria-label="Quick view"
          >
            <Eye style={{ width: 14, height: 14 }} className="text-[#111]" />
          </button>
        </div>
      </div>

      <div onClick={() => onView(product)} className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.18em] font-medium mb-0.5">
              {product.category}
            </p>
            <h3 className="text-sm font-medium leading-snug truncate">{product.name}</h3>
          </div>
          <div className="flex gap-1 mt-1 flex-shrink-0">
            {product.colors.slice(0, 3).map((color, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full border border-[#DDD]"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
        <StarRating rating={product.rating} count={product.reviews} />
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-muted-foreground text-sm line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── CartDrawer ───────────────────────────────────────────────────────────────

const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standard', days: '3-5 business days', price: 5.99, freeOver: 100 },
  { id: 'priority', label: 'Priority', days: '2-3 business days', price: 8.99, freeOver: 0 },
  { id: 'express', label: 'Express', days: '1-2 business days', price: 12.99, freeOver: 0 },
  { id: 'overnight', label: 'Overnight', days: 'Next business day', price: 24.99, freeOver: 0 },
];

function getShippingCost(methodId: string, subtotal: number): number {
  const method = SHIPPING_METHODS.find(m => m.id === methodId);
  if (!method) return 0;
  if (method.freeOver > 0 && subtotal >= method.freeOver) return 0;
  return method.price;
}

function CartDrawer({
  open, onClose, cart, updateQty, removeItem, setPage, onCheckout, checkoutLoading, checkoutMessage,
  selectedShippingMethod, setSelectedShippingMethod, selectedRateObject, setSelectedRateObject, shippingAddress, setShippingAddress,
}: {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQty: (productId: number, size: string, color: string, delta: number) => void;
  removeItem: (productId: number, size: string, color: string) => void;
  setPage: (p: Page) => void;
  onCheckout: () => void;
  checkoutLoading: boolean;
  checkoutMessage: string | null;
  selectedShippingMethod: string;
  setSelectedShippingMethod: (v: string) => void;
  selectedRateObject: any;
  setSelectedRateObject: (v: any) => void;
  shippingAddress: { name: string; line1: string; city: string; state: string; postalCode: string; country: string };
  setShippingAddress: (v: { name: string; line1: string; city: string; state: string; postalCode: string; country: string }) => void;
}) {
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [realRates, setRealRates] = useState<any[]>([]);
  const [loadingRates, setLoadingRates] = useState(false);
  const subtotal = cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);

  const computeAddressErrors = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    const name = shippingAddress.name.trim();
    const line1 = shippingAddress.line1.trim();
    const city = shippingAddress.city.trim();
    const state = shippingAddress.state.trim();
    const postalCode = shippingAddress.postalCode.trim();
    const country = shippingAddress.country.trim();

    if (!name || name.length < 2) errors.name = 'Enter your full name';
    if (name && /^[a-z]{1,3}$/.test(name) && !/^[A-Z]/.test(name)) errors.name = 'Enter a real name';

    if (!line1 || line1.length < 5) errors.line1 = 'Enter a valid street address (min 5 characters)';
    if (line1 && /^([a-z])\1{2,}$/.test(line1.toLowerCase())) errors.line1 = 'Enter a real street address';

    if (!city || city.length < 2) errors.city = 'Enter a valid city';
    if (city && /^[a-z]{1,3}$/.test(city) && !/[A-Z]/.test(city)) errors.city = 'Enter a real city name';

    if (country === 'US') {
      if (!state || state.length < 2) errors.state = 'Enter a valid state';
      if (!postalCode || !/^\d{5}(-\d{4})?$/.test(postalCode)) errors.postalCode = 'Enter a valid US ZIP code (e.g. 10001)';
    } else {
      if (!postalCode || postalCode.length < 3) errors.postalCode = 'Enter a valid postal code';
    }

    return errors;
  };

  const computedErrors = computeAddressErrors();
  const hasAddress = Object.keys(computedErrors).length === 0;
  const hasAddressRaw = shippingAddress.line1.trim().length >= 5 && shippingAddress.city.trim().length >= 2 && shippingAddress.country.trim();

  useEffect(() => {
    if (!open || cart.length === 0) return;
    const fetchRates = async () => {
      setLoadingRates(true);
      try {
        const res = await fetch(`${API_BASE}/api/shipping/rates`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cartItems: cart,
            toZip: shippingAddress.postalCode || '10001',
            toCity: shippingAddress.city || 'New York',
            toState: shippingAddress.state || 'NY',
            toCountry: shippingAddress.country || 'US',
            street1: shippingAddress.line1 || '456 Customer Ave',
            weight: 32,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const rates = data.rates || data || [];
          setRealRates(Array.isArray(rates) ? rates : []);
          if (rates.length > 0 && !selectedShippingMethod) {
            setSelectedShippingMethod(rates[0].id || rates[0].serviceLevel);
          }
        }
      } catch (e) { console.error('Failed to fetch rates:', e); }
      setLoadingRates(false);
    };
    fetchRates();
  }, [open, shippingAddress.postalCode, shippingAddress.country, shippingAddress.city, shippingAddress.state]);

  const activeRates = realRates.length > 0 ? realRates : SHIPPING_METHODS.map(m => ({
    ...m,
    amount: m.price,
    provider: m.id.split('_')[0].toUpperCase(),
    service: m.label,
    estimatedDays: m.days,
  }));

  const shipping = selectedRateObject?.amount ?? getShippingCost(selectedShippingMethod, subtotal);
  const total = subtotal + shipping;

  const handleRateSelect = (rate: any) => {
    const rateId = rate.id || rate.serviceLevel || rate.id;
    setSelectedShippingMethod(rateId);
    setSelectedRateObject(rate);
  };

  const handleCheckoutWithValidation = () => {
    if (Object.keys(computedErrors).length > 0) {
      setShowAddressForm(true);
      return;
    }
    onCheckout();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col"
            style={sans}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E8E8]">
              <div>
                <h2 className="font-semibold text-base">Your Bag</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {cart.reduce((a, i) => a + i.quantity, 0)} item{cart.reduce((a, i) => a + i.quantity, 0) !== 1 ? "s" : ""}
                </p>
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors">
                <X style={{ width: 16, height: 16 }} />
              </button>
            </div>

            {subtotal > 0 && subtotal < 150 && (
              <div className="bg-[#F5F3F0] px-6 py-3">
                <p className="text-xs text-muted-foreground text-center mb-2">
                  Add <span className="font-semibold text-foreground">${(150 - subtotal).toFixed(0)}</span> more for free shipping
                </p>
                <div className="h-0.5 bg-[#E0DBD5] rounded-full overflow-hidden">
                  <div className="h-full bg-[#111] transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / 150) * 100)}%` }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-20">
                  <ShoppingBag style={{ width: 40, height: 40 }} className="text-[#CCC]" />
                  <div>
                    <p className="font-semibold">Your bag is empty</p>
                    <p className="text-sm text-muted-foreground mt-1">Add some pieces to get started</p>
                  </div>
                  <button className="text-sm font-semibold underline underline-offset-4" onClick={() => { onClose(); setPage("shop"); }}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                      <div className="w-20 h-24 bg-[#F0EDE8] flex-shrink-0 overflow-hidden cursor-pointer">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.product.category}</p>
                            <p className="font-medium text-sm leading-snug mt-0.5">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Size: {item.size} · <span
                                className="inline-block w-2.5 h-2.5 rounded-full border border-[#ddd] align-middle ml-0.5"
                                style={{ backgroundColor: item.color }}
                              />
                            </p>
                          </div>
                          <button onClick={() => removeItem(item.product.id, item.size, item.color)} className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
                            <Trash2 style={{ width: 13, height: 13 }} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-[#E0E0E0]">
                            <button className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => updateQty(item.product.id, item.size, item.color, -1)}>
                              <Minus style={{ width: 11, height: 11 }} />
                            </button>
                            <span className="w-7 text-center text-sm font-medium">{item.quantity}</span>
                            <button className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => updateQty(item.product.id, item.size, item.color, 1)}>
                              <Plus style={{ width: 11, height: 11 }} />
                            </button>
                          </div>
                          <span className="font-semibold text-sm">${(item.product.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-[#E8E8E8] pt-5 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Shipping Method</p>
                    {loadingRates ? (
                      <p className="text-xs text-muted-foreground py-2">Fetching real shipping rates...</p>
                    ) : (
                    <div className="space-y-2">
                      {activeRates.map((rate: any) => {
                        const rateId = rate.id || rate.serviceLevel || rate.id;
                        const isSelected = selectedShippingMethod === rateId;
                        const ratePrice = rate.amount ?? rate.price ?? 0;
                        const rateLabel = rate.provider ? `${rate.provider} — ${rate.service}` : (rate.label || rate.service || 'Shipping');
                        const rateDays = rate.estimatedDays ? `${rate.estimatedDays} days` : (rate.days || rate.durationTerms || '');
                        const rateDelivery = rate.estimatedDelivery ? `Est. ${new Date(rate.estimatedDelivery).toLocaleDateString()}` : '';
                        return (
                          <label
                            key={rateId}
                            className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${isSelected ? 'border-[#111] bg-[#FAFAF8]' : 'border-[#E0E0E0] hover:border-[#999]'}`}
                          >
                            <input
                              type="radio"
                              name="shipping"
                              value={rateId}
                              checked={isSelected}
                              onChange={() => handleRateSelect(rate)}
                              className="accent-[#111] w-4 h-4"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{rateLabel}</span>
                                <span className="text-sm font-semibold">
                                  {ratePrice === 0 ? <span className="text-green-600">Free</span> : `$${Number(ratePrice).toFixed(2)}`}
                                </span>
                              </div>
                              <p className="text-[11px] text-muted-foreground mt-0.5">{rateDays}{rateDelivery ? ` · ${rateDelivery}` : ''}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    )}
                  </div>

                  <div className="border-t border-[#E8E8E8] pt-5 space-y-3">
                    <button
                      className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      onClick={() => setShowAddressForm(!showAddressForm)}
                    >
                      <span>Shipping Address {hasAddress && <Check style={{ width: 12, height: 12, display: 'inline', color: '#16a34a' }} />}</span>
                      <ChevronDown style={{ width: 14, height: 14, transform: showAddressForm ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                    </button>
                    {!showAddressForm && hasAddress && (
                      <p className="text-[11px] text-muted-foreground">{shippingAddress.line1}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}</p>
                    )}
                    {!hasAddress && !showAddressForm && (
                      <p className="text-[11px] text-amber-600">Required for checkout</p>
                    )}
                    {showAddressForm && (
                      <div className="space-y-3">
                        <div>
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={shippingAddress.name}
                            onChange={e => setShippingAddress({ ...shippingAddress, name: e.target.value })}
                            className={`w-full border px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] ${computedErrors.name ? 'border-red-400 bg-red-50' : 'border-[#E0E0E0]'}`}
                          />
                          {computedErrors.name && <p className="text-[10px] text-red-500 mt-1">{computedErrors.name}</p>}
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="Street Address"
                            value={shippingAddress.line1}
                            onChange={e => setShippingAddress({ ...shippingAddress, line1: e.target.value })}
                            className={`w-full border px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] ${computedErrors.line1 ? 'border-red-400 bg-red-50' : 'border-[#E0E0E0]'}`}
                          />
                          {computedErrors.line1 && <p className="text-[10px] text-red-500 mt-1">{computedErrors.line1}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              placeholder="City"
                              value={shippingAddress.city}
                              onChange={e => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                              className={`border px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] ${computedErrors.city ? 'border-red-400 bg-red-50' : 'border-[#E0E0E0]'}`}
                            />
                            {computedErrors.city && <p className="text-[10px] text-red-500 mt-1">{computedErrors.city}</p>}
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="State / Province"
                              value={shippingAddress.state}
                              onChange={e => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                              className={`border px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] ${computedErrors.state ? 'border-red-400 bg-red-50' : 'border-[#E0E0E0]'}`}
                            />
                            {computedErrors.state && <p className="text-[10px] text-red-500 mt-1">{computedErrors.state}</p>}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              placeholder="Postal Code"
                              value={shippingAddress.postalCode}
                              onChange={e => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                              className={`border px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] ${computedErrors.postalCode ? 'border-red-400 bg-red-50' : 'border-[#E0E0E0]'}`}
                            />
                            {computedErrors.postalCode && <p className="text-[10px] text-red-500 mt-1">{computedErrors.postalCode}</p>}
                          </div>
                          <select
                            value={shippingAddress.country}
                            onChange={e => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                            className="border border-[#E0E0E0] px-3 py-2.5 text-sm rounded-md focus:outline-none focus:border-[#111] bg-white"
                          >
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AE">UAE</option>
                            <option value="SA">Saudi Arabia</option>
                            <option value="JO">Jordan</option>
                            <option value="EG">Egypt</option>
                            <option value="KW">Kuwait</option>
                            <option value="BH">Bahrain</option>
                            <option value="QA">Qatar</option>
                            <option value="OM">Oman</option>
                            <option value="FR">France</option>
                            <option value="DE">Germany</option>
                            <option value="IN">India</option>
                            <option value="AU">Australia</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#E8E8E8] px-6 py-5 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping ({selectedRateObject?.provider ? `${selectedRateObject.provider} ${selectedRateObject.service}` : SHIPPING_METHODS.find(m => m.id === selectedShippingMethod)?.label || 'Standard'})</span>
                    <span>{shipping === 0 ? <span className="text-green-600 font-semibold">Free</span> : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-base border-t border-[#E8E8E8] pt-2">
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>
                  <button
                    className="w-full bg-[#111] text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleCheckoutWithValidation}
                    disabled={checkoutLoading || !hasAddressRaw}
                  >
                    {checkoutLoading ? 'Preparing checkout...' : !hasAddressRaw ? 'Add shipping address to continue' : 'Proceed to Stripe Checkout'}
                  </button>
                <p className="text-[10px] text-muted-foreground text-center mt-2">
                  Secure payment is processed by Stripe on the next page.
                </p>
                {checkoutMessage && <p className="text-sm text-red-600 text-center">{checkoutMessage}</p>}
                <button className="w-full border border-[#111] text-[#111] py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#F5F3F0] transition-colors" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({
  page,
  setPage,
  cart,
  setCartOpen,
  wishlist,
  user,
}: {
  page: Page;
  setPage: (p: Page) => void;
  cart: CartItem[];
  setCartOpen: (v: boolean) => void;
  wishlist: number[];
  user: User | null;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Women", page: "shop" as Page },
    { label: "Men", page: "shop" as Page },
    { label: "New In", page: "shop" as Page },
    { label: "Accessories", page: "shop" as Page },
    { label: "Footwear", page: "shop" as Page },
    { label: "Sale", page: "shop" as Page, red: true },
  ];

  return (
    <>
      <div className="bg-[#111] text-white text-center py-2.5 text-[10px] font-semibold tracking-[0.25em] uppercase" style={sans}>
        Free Shipping Over $150 · Easy 30-Day Returns · New: SS2026 Collection
      </div>

      <header
        className={cn(
          "sticky top-0 z-30 bg-white transition-all duration-300",
          scrolled ? "shadow-[0_1px_16px_rgba(0,0,0,0.07)]" : "border-b border-[#E8E8E8]"
        )}
        style={sans}
      >
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="flex items-center h-16 lg:h-[70px]">
            <button className="lg:hidden w-9 h-9 flex items-center justify-center -ml-2 mr-1" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu style={{ width: 20, height: 20 }} />
            </button>

            {/* Logo */}
            <button onClick={() => setPage("home")} className="flex-shrink-0 mr-10 flex items-baseline gap-1.5">
              <span className="text-xl font-bold tracking-[0.18em] uppercase" style={serif}>MU</span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-muted-foreground font-semibold">Commerce</span>
            </button>

            <nav className="hidden lg:flex items-center gap-8 flex-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => setPage(link.page)}
                  className={cn(
                    "text-[10px] font-bold tracking-[0.2em] uppercase transition-colors",
                    link.red ? "text-red-600 hover:text-red-500" : "hover:text-muted-foreground"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-0.5 ml-auto">
              <button className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setSearchOpen(true)} aria-label="Search">
                <Search style={{ width: 17, height: 17 }} />
              </button>
              <button className="relative w-9 h-9 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setPage("wishlist")} aria-label="Wishlist">
                <Heart style={{ width: 17, height: 17 }} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1 w-3.5 h-3.5 bg-[#111] text-white text-[8px] font-bold flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button className="hidden lg:flex w-9 h-9 items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setPage(user ? "account" : "login")} aria-label="Account">
                <User style={{ width: 17, height: 17 }} />
              </button>
              {user?.role === 'admin' && (
                <button className="hidden lg:flex w-auto h-9 items-center justify-center px-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#F5F3F0] transition-colors" onClick={() => setPage('admin')}>
                  Admin
                </button>
              )}
              <button className="relative w-9 h-9 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setCartOpen(true)} aria-label="Cart">
                <ShoppingBag style={{ width: 17, height: 17 }} />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1 w-3.5 h-3.5 bg-[#111] text-white text-[8px] font-bold flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
            style={sans}
          >
            <div className="max-w-2xl mx-auto w-full px-6 pt-24 pb-10">
              <div className="flex items-center gap-4 border-b-2 border-[#111] pb-4 mb-8">
                <Search style={{ width: 18, height: 18 }} className="text-muted-foreground flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search for pieces, brands, styles..."
                  className="flex-1 text-lg outline-none bg-transparent"
                  style={serif}
                />
                <button onClick={() => setSearchOpen(false)}>
                  <X style={{ width: 20, height: 20 }} />
                </button>
              </div>
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground mb-4">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {["Cashmere", "Silk Dress", "Leather Bag", "Chelsea Boots", "Linen Blazer", "Watches", "Knitwear"].map((t) => (
                  <button
                    key={t}
                    className="border border-[#E0E0E0] text-sm px-4 py-2.5 hover:bg-[#111] hover:text-white hover:border-[#111] transition-all"
                    onClick={() => { setSearchOpen(false); setPage("shop"); }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 lg:hidden flex flex-col"
              style={sans}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E8]">
                <span className="font-bold tracking-[0.2em] uppercase text-lg" style={serif}>MU</span>
                <button onClick={() => setMobileOpen(false)}><X style={{ width: 18, height: 18 }} /></button>
              </div>
              <nav className="flex-1 px-5 py-4 space-y-0.5">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    className={cn("w-full text-left py-3.5 text-sm font-bold tracking-[0.15em] uppercase border-b border-[#F0EDE8]", link.red && "text-red-600")}
                    onClick={() => { setMobileOpen(false); setPage(link.page); }}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
              <div className="px-5 py-4 border-t border-[#E8E8E8] space-y-1">
                <button className="w-full flex items-center gap-3 py-3 text-sm font-medium" onClick={() => { setMobileOpen(false); setPage(user ? "account" : "login"); }}>
                  <User style={{ width: 15, height: 15 }} /> {user ? 'My Account' : 'Sign In'}
                </button>
                {user?.role === 'admin' && (
                  <button className="w-full flex items-center gap-3 py-3 text-sm font-medium" onClick={() => { setMobileOpen(false); setPage("admin"); }}>
                    <Settings style={{ width: 15, height: 15 }} /> Admin
                  </button>
                )}
                <button className="w-full flex items-center gap-3 py-3 text-sm font-medium" onClick={() => { setMobileOpen(false); setPage("wishlist"); }}>
                  <Heart style={{ width: 15, height: 15 }} /> Wishlist ({wishlist.length})
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────

function HomePage({
  setPage, onAddToCart, onToggleWishlist, wishlist, onView, reviews,
}: {
  setPage: (p: Page) => void;
  onAddToCart: AddToCartFn;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
  onView: (p: Product) => void;
  reviews?: any[];
}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative h-[93vh] min-h-[620px] flex overflow-hidden">
        {/* Left panel */}
        <div className="relative z-10 w-full lg:w-[44%] bg-[#F5F3F0] flex flex-col justify-end px-8 sm:px-12 lg:px-16 pb-16 pt-20">
          <div className="max-w-sm relative">
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-7" style={sans}>
              SS2026 Collection
            </p>
            <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-normal leading-[1.04] mb-8 text-[#111]" style={serif}>
              Elevated<br />
              <em>Essentials</em><br />
              For Modern<br />
              Living
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-xs" style={sans}>
              Discover our new season collection — timeless pieces crafted for the discerning modern wardrobe.
            </p>
            <div className="flex flex-col sm:flex-row gap-3" style={sans}>
              <button
                className="bg-[#111] text-white px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#2a2a2a] transition-colors"
                onClick={() => setPage("shop")}
              >
                Shop Women
              </button>
              <button
                className="border border-[#111] text-[#111] px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#111] hover:text-white transition-all"
                onClick={() => setPage("shop")}
              >
                Shop Men
              </button>
            </div>

            {/* Floating stats */}
            <div className="absolute right-0 lg:right-[-72px] bottom-0 flex flex-col gap-2.5" style={sans}>
              {[["50K+", "Customers"], ["4.9★", "Rating"], ["2000+", "Products"]].map(([val, label]) => (
                <div key={label} className="bg-white px-4 py-3 shadow-sm text-center min-w-[88px]">
                  <div className="text-base font-bold" style={serif}>{val}</div>
                  <div className="text-[8px] tracking-[0.2em] uppercase text-muted-foreground mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="hidden lg:block flex-1 relative bg-[#D4C5B0]">
          <img
            src="https://images.unsplash.com/photo-1664076458686-3449062080ac?w=1200&h=900&fit=crop&auto=format"
            alt="Fashion editorial — woman in elegant dress"
            className="w-full h-full object-cover"
          />
          {/* Floating product tag */}
          <div className="absolute bottom-24 left-8 bg-white/96 px-5 py-4 shadow-md max-w-[190px]" style={sans}>
            <p className="text-[8px] tracking-[0.25em] uppercase text-muted-foreground">Featured Piece</p>
            <p className="text-sm font-semibold mt-1 leading-snug">Silk Slip Midi Dress</p>
            <p className="text-sm font-bold mt-1.5">$595</p>
            <button
              className="mt-3 text-[10px] font-bold tracking-wider underline underline-offset-2"
              onClick={() => onView(PRODUCTS[3])}
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Mobile bg overlay */}
        <div className="absolute inset-0 -z-0 lg:hidden">
          <img
            src="https://images.unsplash.com/photo-1664076458686-3449062080ac?w=800&h=900&fit=crop&auto=format"
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-15"
          />
        </div>
      </section>

      {/* ── Trust bar ── */}
      <div className="border-y border-[#E8E8E8] bg-white" style={sans}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-[#E8E8E8]">
            {([
              { Icon: Truck, text: "Free Shipping Over $150" },
              { Icon: RefreshCw, text: "30-Day Free Returns" },
              { Icon: Shield, text: "Secure Payment" },
              { Icon: Package, text: "Premium Packaging" },
            ] as const).map(({ Icon, text }) => (
              <div key={text} className="flex items-center justify-center gap-3 lg:px-6">
                <Icon style={{ width: 15, height: 15 }} className="text-muted-foreground flex-shrink-0" />
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Categories ── */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-3" style={sans}>Explore</p>
            <h2 className="text-3xl lg:text-4xl font-normal" style={serif}>Shop By Category</h2>
          </div>
          <button
            className="hidden lg:flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase hover:gap-3 transition-all"
            style={sans}
            onClick={() => setPage("shop")}
          >
            View All <ArrowRight style={{ width: 14, height: 14 }} />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.name}
              className={cn(
                "group relative overflow-hidden bg-[#D4C5B0]",
                i === 0 ? "col-span-2 lg:col-span-1 aspect-[2/1.1] lg:aspect-[3/4]" : "aspect-[3/4]"
              )}
              onClick={() => setPage("shop")}
            >
              <img src={cat.image} alt={cat.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white text-left" style={sans}>
                <h3 className="text-base font-bold">{cat.name}</h3>
                <p className="text-xs text-white/65 mt-0.5">{cat.count} pieces</p>
                <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore <ArrowRight style={{ width: 12, height: 12 }} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured Collection ── */}
      <section className="bg-[#111] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2">
            <div className="aspect-[4/3] lg:aspect-auto relative overflow-hidden bg-[#2a2a2a]">
              <img
                src="https://images.unsplash.com/flagged/photo-1570733117311-d990c3816c47?w=900&h=700&fit=crop&auto=format"
                alt="The Essential Collection editorial"
                className="w-full h-full object-cover opacity-85"
              />
            </div>
            <div className="px-8 lg:px-16 xl:px-20 py-16 lg:py-24 flex flex-col justify-center">
              <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#D4C5B0] mb-6" style={sans}>Featured</p>
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-normal leading-[1.06] mb-8" style={serif}>
                The Essential<br />
                <em>Collection</em>
              </h2>
              <p className="text-sm text-white/55 leading-relaxed max-w-md mb-10" style={sans}>
                Timeless pieces designed to anchor every wardrobe. Each garment is crafted from the finest sustainable materials — made to be worn, cherished, and passed on for generations.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-12">
                {[["200+", "Pieces"], ["100%", "Sustainable"], ["5★", "Rated"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-semibold" style={serif}>{val}</div>
                    <div className="text-[9px] tracking-[0.2em] uppercase text-white/45 mt-1" style={sans}>{label}</div>
                  </div>
                ))}
              </div>
              <button
                className="self-start border border-white text-white px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-[#111] transition-all"
                style={sans}
                onClick={() => setPage("shop")}
              >
                View Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-3" style={sans}>Just In</p>
            <h2 className="text-3xl lg:text-4xl font-normal" style={serif}>New Arrivals</h2>
          </div>
          <button className="hidden lg:flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase hover:gap-3 transition-all" style={sans} onClick={() => setPage("shop")}>
            View All <ArrowRight style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {PRODUCTS.filter((p) => p.isNew).map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={wishlist.includes(product.id)} onView={onView} />
          ))}
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="bg-[#F5F3F0] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-6" style={sans}>Our Story</p>
              <h2 className="text-4xl lg:text-5xl font-normal leading-[1.08] mb-8" style={serif}>
                Born From a Passion<br />
                for <em>Conscious Luxury</em>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5" style={sans}>
                Founded in 2018 with a singular conviction: that exceptional quality and responsible sourcing are not competing ideals. Every piece is designed to last, crafted by skilled artisans using materials chosen for their longevity and minimal environmental footprint.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-10" style={sans}>
                We work directly with master craftspeople in Italy, Portugal, and Japan — building relationships that ensure fair wages and preserve generational skills that mass production has long forgotten.
              </p>
              <div className="flex gap-10 mb-10">
                {[["2018", "Founded"], ["500K+", "Customers"], ["12", "Countries"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="text-3xl font-normal" style={serif}>{val}</div>
                    <div className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground mt-1" style={sans}>{label}</div>
                  </div>
                ))}
              </div>
              <button
                className="border border-[#111] text-[#111] px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#111] hover:text-white transition-all"
                style={sans}
              >
                Our Manifesto
              </button>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#D4C5B0]">
              <img
                src="https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=700&h=875&fit=crop&auto=format"
                alt="Artisan fashion editorial"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-5 right-5 bg-white px-5 py-4 shadow-sm" style={sans}>
                <p className="text-[8px] tracking-[0.25em] uppercase text-muted-foreground">Crafted In</p>
                <p className="font-bold text-sm mt-1">Italy · Portugal · Japan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Best Sellers ── */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-3" style={sans}>Community Favorites</p>
            <h2 className="text-3xl lg:text-4xl font-normal" style={serif}>Best Sellers</h2>
          </div>
          <button className="hidden lg:flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase hover:gap-3 transition-all" style={sans} onClick={() => setPage("shop")}>
            View All <ArrowRight style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {PRODUCTS.filter((p) => p.isBestseller || (!p.isNew && !p.isTrending)).slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={wishlist.includes(product.id)} onView={onView} />
          ))}
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="bg-[#F5F3F0] py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-muted-foreground mb-3" style={sans}>Testimonials</p>
            <h2 className="text-3xl lg:text-4xl font-normal" style={serif}>What Our Customers Say</h2>
          </div>
        </div>
        <style>{`
          @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .reviews-track:hover { animation-play-state: paused; }
        `}</style>
        <div className="relative">
          <div className="flex gap-5 reviews-track" style={{ width: 'max-content', animation: 'marquee-scroll 30s linear infinite' }}>
            {[...(reviews || REVIEWS), ...(reviews || REVIEWS)].map((review, i) => (
              <div key={`${review.id}-${i}`} className="bg-white p-8 w-[380px] flex-shrink-0">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[#111] text-white flex items-center justify-center text-xs font-bold rounded-full flex-shrink-0" style={sans}>
                    {review.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-sm" style={sans}>{review.name}</p>
                      {review.verified && (
                        <span className="flex items-center gap-0.5 text-[8px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5" style={sans}>
                          <Check style={{ width: 9, height: 9 }} /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-muted-foreground" style={sans}>{review.location}</p>
                  </div>
                </div>
                <StarRating rating={review.rating} size="md" />
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-5" style={sans}>
                  "{review.text}"
                </p>
                <div className="border-t border-[#E8E8E8] pt-4" style={sans}>
                  <p className="text-[10px] text-muted-foreground">
                    Purchased: <span className="font-semibold text-foreground">{review.product}</span>
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F5F3F0] to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F5F3F0] to-transparent pointer-events-none" />
        </div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mt-12 text-center" style={sans}>
            {(() => {
              const reviewList = reviews || REVIEWS;
              const avgR = reviewList.length > 0 ? reviewList.reduce((s, r) => s + r.rating, 0) / reviewList.length : 0;
              const verifiedCount = reviewList.filter(r => r.verified).length;
              return (
                <>
                  <div className="text-5xl font-normal mb-2" style={serif}>{avgR > 0 ? avgR.toFixed(1) : '—'}</div>
                  <StarRating rating={avgR} size="md" />
                  <p className="text-xs text-muted-foreground mt-2">Based on {verifiedCount} verified review{verifiedCount !== 1 ? 's' : ''}</p>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="bg-[#111] text-white py-20 lg:py-28">
        <div className="max-w-xl mx-auto px-6 text-center">
          <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#D4C5B0] mb-5" style={sans}>Exclusive Access</p>
          <h2 className="text-4xl lg:text-5xl font-normal leading-[1.08] mb-6" style={serif}>
            Join the Inner Circle
          </h2>
          <p className="text-sm text-white/55 leading-relaxed mb-10" style={sans}>
            Be first to know about new collections, private sales, and style editorials. No spam — just the things that matter.
          </p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-3 text-[#D4C5B0]" style={sans}>
              <Check style={{ width: 18, height: 18 }} />
              <p className="font-semibold">Welcome to the inner circle.</p>
            </div>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
              onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/35 px-5 py-4 text-sm outline-none focus:border-white/50 transition-colors"
                style={sans}
                required
              />
              <button
                type="submit"
                className="bg-[#D4C5B0] text-[#111] px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-white transition-colors flex-shrink-0"
                style={sans}
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-[9px] text-white/25 mt-5" style={sans}>
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </main>
  );
}

// ─── ShopPage ─────────────────────────────────────────────────────────────────

function ShopPage({
  onAddToCart, onToggleWishlist, wishlist, onView,
}: {
  onAddToCart: AddToCartFn;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
  onView: (p: Product) => void;
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGender, setActiveGender] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  const [gridCols, setGridCols] = useState<"3" | "4">("4");

  const CATEGORIES_FILTER = ["All", "Blazers", "Knitwear", "Trousers", "Dresses", "Bags", "Footwear", "Watches", "Eyewear"];
  const GENDERS = ["All", "Women", "Men", "Unisex"];
  const SORT_OPTIONS = ["Featured", "Newest", "Price: Low to High", "Price: High to Low", "Best Rated"];

  const filtered = PRODUCTS
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => activeGender === "All" || p.gender === activeGender)
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Best Rated") return b.rating - a.rating;
      if (sortBy === "Newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10" style={sans}>
      <div className="mb-8">
        <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-2">{filtered.length} pieces</p>
        <h1 className="text-3xl font-normal" style={serif}>All Products</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-[#E8E8E8]">
        <div className="flex items-center gap-2 flex-wrap">
          {CATEGORIES_FILTER.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3.5 py-2 text-[10px] font-bold tracking-[0.15em] uppercase border transition-all",
                activeCategory === cat
                  ? "bg-[#111] text-white border-[#111]"
                  : "bg-white border-[#E0E0E0] hover:border-[#111]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <select
            value={activeGender}
            onChange={(e) => setActiveGender(e.target.value)}
            className="border border-[#E0E0E0] text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-2 outline-none bg-white cursor-pointer"
          >
            {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-[#E0E0E0] text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-2 outline-none bg-white cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <div className="hidden lg:flex border border-[#E0E0E0]">
            <button onClick={() => setGridCols("4")} className={cn("w-9 h-9 flex items-center justify-center transition-colors", gridCols === "4" ? "bg-[#111] text-white" : "hover:bg-[#F5F3F0]")}>
              <Grid3X3 style={{ width: 13, height: 13 }} />
            </button>
            <button onClick={() => setGridCols("3")} className={cn("w-9 h-9 flex items-center justify-center transition-colors", gridCols === "3" ? "bg-[#111] text-white" : "hover:bg-[#F5F3F0]")}>
              <AlignJustify style={{ width: 13, height: 13 }} />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-muted-foreground">No products found.</p>
          <button className="mt-4 text-sm font-semibold underline" onClick={() => { setActiveCategory("All"); setActiveGender("All"); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={cn("grid gap-x-4 gap-y-12", gridCols === "4" ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 lg:grid-cols-3")}>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={wishlist.includes(product.id)} onView={onView} />
          ))}
        </div>
      )}
    </main>
  );
}

// ─── ProductPage ──────────────────────────────────────────────────────────────

function ProductPage({
  product, onAddToCart, onToggleWishlist, isWishlisted, setPage, onView, wishlist
}: {
  product: Product;
  onAddToCart: AddToCartFn;
  onToggleWishlist: (id: number) => void;
  isWishlisted: boolean;
  setPage: (p: Page) => void;
  onView: (p: Product) => void;
  wishlist: number[];
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<string>("description");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [mainImage, setMainImage] = useState(product.image);
  const [productReviews, setProductReviews] = useState<any[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const thumbImages = product.images && product.images.length ? product.images : [product.image, product.image, product.image, product.image];

  useEffect(() => {
    fetch(`${API_BASE}/api/products/${product.id}/reviews`)
      .then(r => r.json())
      .then(data => setProductReviews(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [product.id]);

  const submitReview = async () => {
    if (!reviewName.trim() || !reviewText.trim()) return;
    setReviewSubmitting(true);
    setReviewMessage('');
    try {
      const token = localStorage.getItem('mui-commerce-auth-token');
      const headers: any = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const r = await fetch(`${API_BASE}/api/products/${product.id}/reviews`, {
        method: 'POST', headers,
        body: JSON.stringify({ userName: reviewName.trim(), rating: reviewRating, text: reviewText.trim() })
      });
      const data = await r.json();
      if (r.ok) {
        setReviewMessage('Review submitted!');
        setReviewName('');
        setReviewText('');
        setReviewRating(5);
        const updated = await fetch(`${API_BASE}/api/products/${product.id}/reviews`).then(r => r.json());
        setProductReviews(Array.isArray(updated) ? updated : []);
      } else {
        setReviewMessage(data.error || 'Failed to submit');
      }
    } catch { setReviewMessage('Failed to submit'); }
    setReviewSubmitting(false);
  };

  const avgRating = productReviews.length > 0 ? productReviews.reduce((s: number, r: any) => s + r.rating, 0) / productReviews.length : 0;

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10" style={sans}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-8 font-semibold tracking-wider uppercase">
        <button className="hover:text-foreground transition-colors" onClick={() => setPage("home")}>Home</button>
        <span>/</span>
        <button className="hover:text-foreground transition-colors" onClick={() => setPage("shop")}>Shop</button>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 mb-20">
        {/* Gallery */}
        <div className="space-y-2.5">
          <div className="aspect-[3/4] overflow-hidden bg-[#F0EDE8]">
            <img src={mainImage} alt={product.name} className="w-full h-full object-cover transition-all duration-500" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {thumbImages.map((img, i) => (
              <button
                key={i}
                className={cn("aspect-[3/4] overflow-hidden bg-[#F0EDE8] border-2 transition-all", mainImage === img ? "border-[#111]" : "border-transparent hover:border-[#999]")}
                onClick={() => setMainImage(img)}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:pt-2">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-2">
                {product.category} · {product.gender}
              </p>
              <h1 className="text-3xl lg:text-4xl font-normal leading-[1.08]" style={serif}>
                {product.name}
              </h1>
            </div>
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="w-10 h-10 border border-[#E0E0E0] flex items-center justify-center hover:border-[#111] transition-colors flex-shrink-0 mt-6"
            >
              <Heart style={{ width: 15, height: 15 }} className={cn(isWishlisted && "fill-[#111] text-[#111]")} />
            </button>
          </div>

          <div className="mb-4"><StarRating rating={avgRating || product.rating} count={productReviews.length || product.reviews} size="md" /></div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl font-bold">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="text-muted-foreground line-through text-lg">${product.originalPrice.toLocaleString()}</span>
                <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5">−{discount}%</span>
              </>
            )}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6 pb-6 border-b border-[#E8E8E8]">
            {product.description}
          </p>

          {/* Color */}
          <div className="mb-6">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3">Color</p>
            <div className="flex gap-2.5">
              {product.colors.map((color, i) => (
                <button
                  key={i}
                  className={cn("w-9 h-9 rounded-full border-2 transition-all", selectedColor === color ? "border-[#111] scale-110" : "border-[#DDD] hover:border-[#999]")}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Color option ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase">Size</p>
              <button className="text-[10px] font-bold underline underline-offset-2 text-muted-foreground" onClick={() => setSizeGuideOpen(true)}>
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "px-4 py-2.5 text-xs font-bold border transition-all",
                    selectedSize === size ? "bg-[#111] text-white border-[#111]" : "border-[#E0E0E0] hover:border-[#111]"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="text-[10px] text-muted-foreground mt-2">Please select a size to continue</p>
            )}
          </div>

          {/* Quantity + CTA */}
          <div className="space-y-3 mb-8">
            <div className="flex gap-3">
              <div className="flex items-center border border-[#E0E0E0]">
                <button className="w-11 h-12 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                  <Minus style={{ width: 13, height: 13 }} />
                </button>
                <span className="w-11 text-center font-semibold">{quantity}</span>
                <button className="w-11 h-12 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setQuantity((q) => q + 1)}>
                  <Plus style={{ width: 13, height: 13 }} />
                </button>
              </div>
              <button
                className="flex-1 bg-[#111] text-white py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#2a2a2a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                onClick={() => selectedSize && onAddToCart(product, selectedSize, selectedColor)}
                disabled={!selectedSize}
              >
                {selectedSize ? "Add to Bag" : "Select a Size"}
              </button>
            </div>
            <button
              className="w-full border border-[#111] text-[#111] py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#111] hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={!selectedSize}
              onClick={() => selectedSize && onAddToCart(product, selectedSize, selectedColor)}
            >
              Buy Now
            </button>
          </div>

          {/* Accordion tabs */}
          <div className="border-t border-[#E8E8E8]">
            {[
              { key: "description", label: "Description", content: product.description },
              { key: "material", label: "Material & Care", content: `Material: ${product.material}. Hand wash in cool water or dry clean. Do not tumble dry. Iron on low heat with a pressing cloth.` },
              { key: "shipping", label: "Shipping & Returns", content: "Free standard shipping on all orders over $150. Estimated delivery 3–5 business days. 30-day hassle-free returns on all unworn items with original tags." },
            ].map((tab) => (
              <div key={tab.key} className="border-b border-[#E8E8E8]">
                <button
                  className="w-full flex items-center justify-between py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:text-muted-foreground transition-colors"
                  onClick={() => setActiveTab(activeTab === tab.key ? "" : tab.key)}
                >
                  {tab.label}
                  <ChevronDown style={{ width: 14, height: 14 }} className={cn("transition-transform duration-200", activeTab === tab.key && "rotate-180")} />
                </button>
                {activeTab === tab.key && (
                  <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{tab.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Reviews Section ── */}
      <div className="border-t border-[#E8E8E8] pt-16 mb-20">
        <h2 className="text-2xl font-normal mb-8" style={serif}>Customer Reviews</h2>

        {/* Review summary */}
        {productReviews.length > 0 && (
          <div className="flex items-center gap-6 mb-10 pb-10 border-b border-[#E8E8E8]">
            <div className="text-center">
              <div className="text-4xl font-normal" style={serif}>{avgRating.toFixed(1)}</div>
              <StarRating rating={avgRating} size="md" />
              <p className="text-xs text-muted-foreground mt-1">{productReviews.length} review{productReviews.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="flex-1">
              {[5,4,3,2,1].map(star => {
                const count = productReviews.filter((r: any) => r.rating === star).length;
                const pct = productReviews.length ? (count / productReviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs w-3 text-muted-foreground">{star}</span>
                    <div className="flex-1 h-2 bg-[#E8E8E8] overflow-hidden">
                      <div className="h-full bg-[#111]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground w-6 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Reviews list */}
        <div className="space-y-6 mb-12">
          {productReviews.length === 0 && (
            <p className="text-sm text-muted-foreground">No reviews yet. Be the first to review this product!</p>
          )}
          {productReviews.map((r: any) => (
            <div key={r.id} className="border-b border-[#E8E8E8] pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-[#111] text-white flex items-center justify-center text-xs font-bold rounded-full">
                  {r.userName.split(' ').map((w: string) => w[0]).join('').slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{r.userName}</p>
                    {r.verified ? (
                      <span className="flex items-center gap-0.5 text-[8px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5">
                        <Check style={{ width: 9, height: 9 }} /> Verified
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[10px] text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <StarRating rating={r.rating} size="sm" />
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">{r.text}</p>
            </div>
          ))}
        </div>

        {/* Add review form */}
        <div className="bg-[#FAFAFA] p-8 border border-[#E8E8E8]">
          <h3 className="text-lg font-normal mb-6" style={serif}>Write a Review</h3>
          {reviewMessage && (
            <p className={`text-sm mb-4 ${reviewMessage.includes('submitted') ? 'text-green-700' : 'text-red-600'}`}>{reviewMessage}</p>
          )}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase block mb-2">Your Name</label>
                <input value={reviewName} onChange={e => setReviewName(e.target.value)} placeholder="Jane D." className="w-full border border-[#E0E0E0] px-4 py-3 text-sm focus:border-[#111] outline-none transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase block mb-2">Rating</label>
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4,5].map(s => (
                    <button key={s} onClick={() => setReviewRating(s)} className="p-0.5">
                      <Star style={{ width: 20, height: 20 }} className={s <= reviewRating ? 'fill-[#111] text-[#111]' : 'text-[#DDD]'} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase block mb-2">Your Review</label>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} rows={4} placeholder="Tell others what you think about this product..." className="w-full border border-[#E0E0E0] px-4 py-3 text-sm focus:border-[#111] outline-none transition-colors resize-none" />
            </div>
            <button
              onClick={submitReview}
              disabled={reviewSubmitting || !reviewName.trim() || !reviewText.trim()}
              className="bg-[#111] text-white px-8 py-3 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#2a2a2a] transition-colors disabled:opacity-40"
            >
              {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="border-t border-[#E8E8E8] pt-16">
        <h2 className="text-2xl font-normal mb-10" style={serif}>You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={wishlist.includes(p.id)} onView={onView} />
          ))}
        </div>
      </div>

      {/* Size guide modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50" onClick={() => setSizeGuideOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
            >
              <div className="bg-white max-w-lg w-full p-8 relative" style={sans}>
                <button className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center hover:bg-[#F5F3F0] transition-colors" onClick={() => setSizeGuideOpen(false)}>
                  <X style={{ width: 16, height: 16 }} />
                </button>
                <h3 className="text-xl font-normal mb-6" style={serif}>Size Guide</h3>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E8E8E8]">
                      {["Size", "Chest", "Waist", "Hip"].map((h) => (
                        <th key={h} className="text-left py-2 pr-6 text-[9px] font-bold tracking-[0.2em] uppercase text-muted-foreground">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[["XS", "31–33\"", "24–26\"", "34–36\""], ["S", "33–35\"", "26–28\"", "36–38\""], ["M", "35–37\"", "28–30\"", "38–40\""], ["L", "37–39\"", "30–32\"", "40–42\""], ["XL", "39–41\"", "32–34\"", "42–44\""]].map(([size, ...rest]) => (
                      <tr key={size} className="border-b border-[#F0EDE8]">
                        <td className="py-3 pr-6 font-bold text-xs">{size}</td>
                        {rest.map((v, i) => <td key={i} className="py-3 pr-6 text-muted-foreground text-xs">{v}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-muted-foreground mt-4">All measurements in inches. When between sizes, we recommend sizing up.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

// ─── WishlistPage ─────────────────────────────────────────────────────────────

function WishlistPage({
  wishlist, onAddToCart, onToggleWishlist, onView, setPage,
}: {
  wishlist: number[];
  onAddToCart: AddToCartFn;
  onToggleWishlist: (id: number) => void;
  onView: (p: Product) => void;
  setPage: (p: Page) => void;
}) {
  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12" style={sans}>
      <div className="mb-10">
        <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-2">{wishlistProducts.length} saved pieces</p>
        <h1 className="text-3xl font-normal" style={serif}>My Wishlist</h1>
      </div>
      {wishlistProducts.length === 0 ? (
        <div className="py-28 text-center">
          <Heart style={{ width: 44, height: 44 }} className="text-[#CCC] mx-auto mb-5" />
          <p className="font-semibold text-lg">Your wishlist is empty</p>
          <p className="text-sm text-muted-foreground mt-2 mb-8">Save pieces you love and come back to them anytime</p>
          <button className="bg-[#111] text-white px-8 py-4 text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#2a2a2a] transition-colors" onClick={() => setPage("shop")}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted onView={onView} />
          ))}
        </div>
      )}
    </main>
  );
}
 
function AuthPage({
  mode,
  onSubmit,
  onSwitchMode,
  setPage,
}: {
  mode: 'login' | 'register';
  onSubmit: (name: string, email: string, password: string) => Promise<void>;
  onSwitchMode: () => void;
  setPage: (page: Page) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await onSubmit(name, email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-[720px] mx-auto px-6 lg:px-12 py-20" style={sans}>
      <div className="bg-white border border-[#E8E8E8] rounded-3xl p-10 shadow-sm">
        <h1 className="text-3xl font-normal mb-4" style={serif}>{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
        <p className="text-sm text-muted-foreground mb-8">
          {mode === 'login'
            ? 'Sign in to access your profile, order history, and saved deals.'
            : 'Create a new account to start shopping, save favorites, and receive deal alerts.'}
        </p>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="grid gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none"
                required
              />
            </div>
          )}
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Email</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none"
              required
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Password</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none"
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full bg-[#111] text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a] transition-colors"
            disabled={loading}
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <div className="mt-6 text-sm text-center text-muted-foreground">
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button className="text-[#111] underline" onClick={() => onSwitchMode()} type="button">
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button className="text-[#111] underline" onClick={() => onSwitchMode()} type="button">
                Sign in
              </button>
            </>
          )}
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <button className="underline" onClick={() => setPage('home')} type="button">
            Back to shop
          </button>
        </div>
      </div>
    </main>
  );
}
 
// ─── AccountPage ──────────────────────────────────────────────────────────────

function AccountPage({ user, orders, deals, onToggleNotifications }: { user: User | null; orders: Order[]; deals: Deal[]; onToggleNotifications: (notifyDeals: boolean) => Promise<User | null>; }) {
  const [section, setSection] = useState("overview");

  const navItems = [
    { key: "overview", label: "Overview", Icon: User },
    { key: "orders", label: "Orders", Icon: Package },
    { key: "addresses", label: "Addresses", Icon: MapPin },
    { key: "notifications", label: "Notifications", Icon: Bell },
    { key: "settings", label: "Settings", Icon: Settings },
  ];

  const lastOrder = orders[0];
  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  const wishlistItems = user?.wishlist.length ?? 0;
  const notificationEnabled = user?.notifyDeals ?? false;
  const lastOrderTotal = lastOrder?.total ?? 0;
  const lastOrderSummary = lastOrder
    ? `${lastOrder.items.length} item${lastOrder.items.length !== 1 ? 's' : ''} · ${new Date(lastOrder.createdAt).toLocaleDateString()}`
    : 'No previous orders yet.';

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12" style={sans}>
      <div className="grid lg:grid-cols-[240px,1fr] gap-10">
        {/* Sidebar */}
        <aside>
          <div className="mb-6 pb-6 border-b border-[#E8E8E8]">
            <div className="w-14 h-14 bg-[#111] text-white flex items-center justify-center text-base font-bold rounded-full mb-3">
              {user?.name?.split(" ").map((part) => part[0]).join("") || "JD"}
            </div>
            <p className="font-semibold">{user?.name ?? 'Guest User'}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{user?.email ?? 'guest@example.com'}</p>
            <span className="mt-2 inline-block text-[8px] font-bold tracking-[0.25em] uppercase text-[#D4C5B0] bg-[#111] px-2.5 py-1">
              {wishlistItems > 0 ? 'Inner Circle Member' : 'Member'}
            </span>
          </div>
          <nav className="space-y-0.5">
            {navItems.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setSection(key)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors text-left",
                  section === key ? "bg-[#F0EDE8] text-[#111]" : "text-muted-foreground hover:text-foreground hover:bg-[#F5F3F0]"
                )}
              >
                <Icon style={{ width: 15, height: 15 }} />
                {label}
              </button>
            ))}
            <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <LogOut style={{ width: 15, height: 15 }} /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Content */}
        <div>
          {section === "overview" && (
            <div>
              <h2 className="text-2xl font-normal mb-8" style={serif}>Welcome back, {user?.name?.split(' ')[0] ?? 'Guest'}</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {[
                [totalOrders.toString(), "Total Orders"],
                [`$${totalSpent.toLocaleString()}`, "Total Spent"],
                [wishlistItems.toString(), "Wishlist Items"],
                [`$${lastOrderTotal.toLocaleString()}`, "Last Order Total"],
                ].map(([val, label]) => (
                <div key={label} className="bg-[#F5F3F0] p-6">
                  <p className="text-2xl font-bold" style={serif}>{val}</p>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground mt-1">{label}</p>
                </div>
                ))}
              </div>
              <h3 className="text-base font-semibold mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {orders.slice(0, 2).map((order) => (
                  <div key={order.id} className="border border-[#E8E8E8] p-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-sm">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{order.items.map((item) => item.product.name).slice(0, 2).join(', ')}{order.items.length > 2 ? '...' : ''}</p>
                      {order.shippingMethodName && (
                        <p className="text-xs text-blue-600 mt-1">📦 {order.shippingMethodName}</p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-[9px] font-bold tracking-wider uppercase text-green-700 bg-green-50 px-2 py-1">{order.status}</span>
                      <p className="font-bold mt-2">${order.total.toLocaleString()}</p>
                      {order.shipping > 0 && (
                        <p className="text-xs text-muted-foreground">+${order.shipping.toFixed(2)} shipping</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 rounded-3xl bg-[#F5F3F0] p-6">
                <p className="text-sm font-semibold">Deal Alert</p>
                {deals.length > 0 ? (
                  <p className="text-sm text-muted-foreground mt-2">{deals[0].title}: {deals[0].description}</p>
                ) : (
                  <p className="text-sm text-muted-foreground mt-2">New deals coming soon — enable deal alerts to receive email updates when the next promotion goes live.</p>
                )}
              </div>
            </div>
          )}

          {section === "orders" && (
            <div>
              <h2 className="text-2xl font-normal mb-8" style={serif}>Order History</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-[#E8E8E8] p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-semibold">{order.orderNumber}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</p>
                        {order.shippingMethodName && (
                          <p className="text-xs text-blue-600 mt-1">
                            📦 {order.shippingMethodName} (${order.shipping.toFixed(2)})
                          </p>
                        )}
                      </div>
                      <span className="text-[9px] font-bold tracking-wider uppercase text-green-700 bg-green-50 px-2 py-1">{order.status}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{order.items.map((item) => item.product.name).join(', ')}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#E8E8E8]">
                      <div>
                        <p className="font-bold">${order.total.toLocaleString()}</p>
                        {order.shipping > 0 && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Includes ${order.shipping.toFixed(2)} shipping
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button className="text-[10px] font-bold tracking-[0.15em] uppercase border border-[#E0E0E0] px-4 py-2 hover:border-[#111] transition-colors">Track Order</button>
                        <button className="text-[10px] font-bold tracking-[0.15em] uppercase border border-[#E0E0E0] px-4 py-2 hover:border-[#111] transition-colors">Invoice</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === "addresses" && (
            <div>
              <h2 className="text-2xl font-normal mb-8" style={serif}>Saved Addresses</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border border-[#111] p-6 relative">
                  <span className="absolute top-3 right-3 text-[8px] font-bold tracking-[0.2em] uppercase text-white bg-[#111] px-2 py-0.5">Default</span>
                  <p className="font-semibold mb-2">Home</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Jane Doe<br />123 Madison Avenue, Apt 4B<br />New York, NY 10016<br />United States
                  </p>
                  <div className="flex gap-4 mt-4">
                    <button className="text-[11px] font-semibold underline underline-offset-2">Edit</button>
                    <button className="text-[11px] font-semibold underline underline-offset-2 text-red-600">Remove</button>
                  </div>
                </div>
                <button className="border border-dashed border-[#CCC] p-6 flex flex-col items-center justify-center gap-2.5 hover:border-[#111] transition-colors min-h-[180px]">
                  <Plus style={{ width: 18, height: 18 }} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground font-medium">Add New Address</span>
                </button>
              </div>
            </div>
          )}

          {section === "notifications" && (
            <div>
              <h2 className="text-2xl font-normal mb-8" style={serif}>Notification Preferences</h2>
              <div className="space-y-0">
                <div className="flex items-center justify-between py-4 border-b border-[#E8E8E8]">
                  <div>
                    <p className="text-sm font-medium">Deal alerts</p>
                    <p className="text-xs text-muted-foreground">Get notified when a new deal is live.</p>
                  </div>
                  <button
                    onClick={async () => {
                      await onToggleNotifications(!notificationEnabled);
                    }}
                    className={cn(
                      "relative w-11 h-6 rounded-full transition-colors flex-shrink-0",
                      notificationEnabled ? "bg-[#111]" : "bg-[#DDD]"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200",
                        notificationEnabled ? "translate-x-5" : "translate-x-0.5"
                      )}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-[#E8E8E8]">
                  <p className="text-sm font-medium">Order updates</p>
                  <span className="text-[10px] font-semibold text-muted-foreground">Enabled</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-[#E8E8E8]">
                  <p className="text-sm font-medium">Price drop alerts</p>
                  <span className="text-[10px] font-semibold text-muted-foreground">Enabled</span>
                </div>
              </div>
            </div>
          )}

          {section === "settings" && (
            <div>
              <h2 className="text-2xl font-normal mb-8" style={serif}>Account Settings</h2>
              <div className="space-y-0">
                {["Email address", "Password", "Phone number", "Two-factor authentication", "Delete account"].map((item) => (
                  <div key={item} className="flex items-center justify-between py-4 border-b border-[#E8E8E8]">
                    <p className="text-sm font-medium">{item}</p>
                    <button className={cn("text-[10px] font-bold tracking-[0.15em] uppercase border px-4 py-2 hover:border-[#111] transition-colors", item === "Delete account" ? "border-red-200 text-red-600 hover:border-red-600" : "border-[#E0E0E0]")}>
                      {item === "Delete account" ? "Delete" : "Edit"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

// ─── AdminPage ─────────────────────────────────────────────────────────────────

function AdminPage({ refreshProducts, deals, onDealSaved, authHeaders }: { refreshProducts: () => Promise<void>; deals: Deal[]; onDealSaved: () => void; authHeaders?: Record<string, string> }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    price: 0,
    originalPrice: 0,
    image: '',
    category: '',
    gender: 'Women' as Product['gender'],
    isNew: false,
    isBestseller: false,
    isTrending: false,
    rating: 4.5,
    reviews: 0,
    colors: '#111111,#D4C5B0,#8B7355',
    sizes: 'XS,S,M,L,XL',
    description: '',
    material: '',
  });
  const [message, setMessage] = useState<string | null>(null);
  const [sendingDeal, setSendingDeal] = useState(false);

  const products = PRODUCTS;

  const resetForm = () => {
    setSelectedId(null);
    setFormState({
      name: '',
      price: 0,
      originalPrice: 0,
      image: '',
      category: '',
      gender: 'Women',
      isNew: false,
      isBestseller: false,
      isTrending: false,
      rating: 4.5,
      reviews: 0,
      colors: '#111111,#D4C5B0,#8B7355',
      sizes: 'XS,S,M,L,XL',
      description: '',
      material: '',
    });
  };

  const fillForm = (product: Product) => {
    setSelectedId(product.id);
    setFormState({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice ?? 0,
      image: product.image,
      category: product.category,
      gender: product.gender,
      isNew: Boolean(product.isNew),
      isBestseller: Boolean(product.isBestseller),
      isTrending: Boolean(product.isTrending),
      rating: product.rating,
      reviews: product.reviews,
      colors: product.colors.join(','),
      sizes: product.sizes.join(','),
      description: product.description,
      material: product.material,
    });
  };

  const saveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);

    try {
      const payload = {
        ...formState,
        originalPrice: formState.originalPrice || null,
        colors: formState.colors.split(',').map((color) => color.trim()),
        sizes: formState.sizes.split(',').map((size) => size.trim()),
      };

      const method = selectedId ? 'PUT' : 'POST';
      const url = selectedId ? `${API_BASE}/api/products/${selectedId}` : `${API_BASE}/api/products`;
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...(authHeaders ?? {}) },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const json = await response.json();
        throw new Error(json?.error || 'Unable to save product');
      }

      await refreshProducts();
      resetForm();
      setMessage('Product saved successfully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save product';
      setMessage(message);
    }
  };

  const deleteProduct = async (productId: number) => {
    try {
      const response = await fetch(`${API_BASE}/api/products/${productId}`, { method: 'DELETE', headers: { ...(authHeaders ?? {}) } });
      if (!response.ok) {
        const json = await response.json();
        throw new Error(json?.error || 'Unable to delete product');
      }
      await refreshProducts();
      setMessage('Product removed.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to remove product');
    }
  };

  const sendDeal = async () => {
    setSendingDeal(true);
    setMessage(null);

    try {
      const response = await fetch(`${API_BASE}/api/deals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(authHeaders ?? {}) },
        body: JSON.stringify({
          title: 'New member deal',
          description: 'A limited-time discount has been created by the admin team. All subscribers will receive an email alert.',
          notify: true,
        }),
      });

      if (!response.ok) {
        const json = await response.json();
        throw new Error(json?.error || 'Unable to send deal notifications');
      }

      onDealSaved();
      setMessage('Deal created and email notifications queued.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to send deal notifications');
    } finally {
      setSendingDeal(false);
    }
  };

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12" style={sans}>
      <div className="flex flex-col gap-10">
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-normal" style={serif}>Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
                Manage inventory, pricing, promotions and send deal alerts to subscribed customers.
              </p>
            </div>
            <button
              className="inline-flex items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] border border-[#111] hover:bg-[#111] hover:text-white transition-colors"
              onClick={() => setSelectedId(null)}
            >
              Add New Product
            </button>
          </div>

          <div className="grid lg:grid-cols-[1fr,380px] gap-10">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-3xl border border-[#E8E8E8]">
                <div className="bg-[#F5F3F0] px-6 py-5">
                  <h2 className="text-lg font-semibold">Product Catalog</h2>
                </div>
                <div className="divide-y divide-[#E8E8E8]">
                  {products.map((product) => (
                    <div key={product.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          ${product.price.toLocaleString()} {product.originalPrice ? `(was $${product.originalPrice.toLocaleString()})` : ''}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                        <button className="text-[10px] font-semibold uppercase tracking-[0.2em] border border-[#111] px-3 py-2 hover:bg-[#111] hover:text-white transition-colors" onClick={() => fillForm(product)}>
                          Edit
                        </button>
                        <button className="text-[10px] font-semibold uppercase tracking-[0.2em] border border-red-200 text-red-600 px-3 py-2 hover:bg-red-50 transition-colors" onClick={() => deleteProduct(product.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E8E8] p-6 bg-[#F5F3F0]">
                <h2 className="text-lg font-semibold mb-4">Live promotion</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Create deals that update product pricing and notify members automatically.
                </p>
                <button
                  className="inline-flex items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] bg-[#111] text-white hover:bg-[#2a2a2a] transition-colors"
                  onClick={sendDeal}
                  disabled={sendingDeal}
                >
                  {sendingDeal ? 'Sending deal...' : 'Send deal email to subscribers'}
                </button>
              </div>
            </div>

            <form className="rounded-3xl border border-[#E8E8E8] p-6 bg-white" onSubmit={saveProduct}>
              <h2 className="text-lg font-semibold mb-4">{selectedId ? 'Edit product' : 'Add new product'}</h2>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Name</label>
                  <input value={formState.name} onChange={(event) => setFormState({ ...formState, name: event.target.value })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" required />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Price</label>
                    <input type="number" value={formState.price} onChange={(event) => setFormState({ ...formState, price: Number(event.target.value) })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" required />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Original Price</label>
                    <input type="number" value={formState.originalPrice} onChange={(event) => setFormState({ ...formState, originalPrice: Number(event.target.value) })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Image URL</label>
                  <input value={formState.image} onChange={(event) => setFormState({ ...formState, image: event.target.value })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" required />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Category</label>
                    <input value={formState.category} onChange={(event) => setFormState({ ...formState, category: event.target.value })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" required />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Gender</label>
                    <select value={formState.gender} onChange={(event) => setFormState({ ...formState, gender: event.target.value as Product['gender'] })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none">
                      <option>Women</option>
                      <option>Men</option>
                      <option>Unisex</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Description</label>
                  <textarea value={formState.description} onChange={(event) => setFormState({ ...formState, description: event.target.value })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none min-h-[120px]" required />
                </div>
                <div className="grid gap-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Material</label>
                  <input value={formState.material} onChange={(event) => setFormState({ ...formState, material: event.target.value })} className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" required />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Colors</label>
                    <input value={formState.colors} onChange={(event) => setFormState({ ...formState, colors: event.target.value })} placeholder="#111111,#D4C5B0" className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Sizes</label>
                    <input value={formState.sizes} onChange={(event) => setFormState({ ...formState, sizes: event.target.value })} placeholder="XS,S,M,L,XL" className="border border-[#E8E8E8] px-4 py-3 text-sm outline-none" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" checked={formState.isNew} onChange={(event) => setFormState({ ...formState, isNew: event.target.checked })} />
                    New
                  </label>
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" checked={formState.isBestseller} onChange={(event) => setFormState({ ...formState, isBestseller: event.target.checked })} />
                    Bestseller
                  </label>
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" checked={formState.isTrending} onChange={(event) => setFormState({ ...formState, isTrending: event.target.checked })} />
                    Trending
                  </label>
                </div>
                <button type="submit" className="w-full bg-[#111] text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a] transition-colors">
                  {selectedId ? 'Update product' : 'Create product'}
                </button>
                {message && <p className="text-sm text-center text-[#111]">{message}</p>}
              </div>
            </form>
          </div>
        </section>

        <section>
          <div className="rounded-3xl border border-[#E8E8E8] bg-[#F5F3F0] p-6">
            <h2 className="text-lg font-semibold mb-4">Latest active deals</h2>
            <div className="space-y-4">
              {deals.length > 0 ? deals.map((deal) => (
                <div key={deal.id} className="rounded-3xl bg-white p-5">
                  <p className="text-sm font-semibold">{deal.title}</p>
                  <p className="text-sm text-muted-foreground mt-2">{deal.description}</p>
                </div>
              )) : (
                <p className="text-sm text-muted-foreground">No active deals at the moment.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

// ─── About Us Page ────────────────────────────────────────────────────────────

function AboutPage() {
  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero Section */}
      <section className="w-full h-96 bg-[#F5F3F0] flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-6xl lg:text-7xl font-bold tracking-tight mb-4" style={serif}>About MU-Commerce</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Redefining luxury fashion through curated collections and timeless craftsmanship</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-tight" style={serif}>Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded on the belief that fashion should transcend seasons and trends, MU-Commerce emerged from a vision to democratize access to luxury. We work directly with emerging designers and established houses to bring you pieces that matter.
              </p>
              <p>
                Every product in our collection is handpicked by our curatorial team. We don't just sell clothes—we celebrate craftsmanship, support artisans, and champion sustainable practices across every step of production.
              </p>
              <p>
                Our customers aren't just buyers; they're partners in our mission to redefine what luxury means in the modern era.
              </p>
            </div>
          </div>
          <div className="bg-[#F5F3F0] aspect-square rounded-sm"></div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-[#F5F3F0] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-bold mb-16 tracking-tight" style={serif}>Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Curation', desc: 'Each piece is thoughtfully selected for quality, design, and cultural relevance.' },
              { title: 'Craftsmanship', desc: 'We celebrate artisanal techniques and premium materials in every collection.' },
              { title: 'Sustainability', desc: 'Ethical production, responsible sourcing, and circular fashion practices.' },
              { title: 'Innovation', desc: 'Blending timeless aesthetics with contemporary design perspectives.' },
            ].map((value, i) => (
              <div key={i}>
                <h3 className="text-lg font-bold mb-3 tracking-tight">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { Icon: TrendingUp, title: '500+ Designer Partners', desc: 'Collaborating with emerging and established designers' },
            { Icon: Users, title: '10k+ Happy Customers', desc: 'A growing community of fashion enthusiasts' },
            { Icon: Check, title: '100% Satisfaction', desc: 'Hassle-free returns and dedicated support' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <item.Icon className="w-12 h-12 mx-auto mb-4" />
              <p className="font-bold mb-2">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Vision */}
      <section className="bg-[#111] text-white py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-bold mb-8 tracking-tight" style={serif}>The MU-Commerce Difference</h2>
          <div className="max-w-3xl">
            <p className="text-lg leading-relaxed mb-6">
              We're more than an e-commerce platform. We're a movement toward mindful consumption, celebrating designers who push boundaries, and building a community of fashion enthusiasts who value quality over quantity.
            </p>
            <p className="text-lg leading-relaxed">
              Every purchase supports sustainable practices, fair wages, and the preservation of traditional craftsmanship in an industry increasingly defined by speed and volume.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─── Contact Page ─────────────────────────────────────────────────────────────

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero */}
      <section className="h-64 bg-[#F5F3F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Get in Touch</h1>
          <p className="text-muted-foreground mt-4">We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-12">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Email</p>
                <a href="mailto:hello@mu-commerce.com" className="text-lg font-semibold hover:text-muted-foreground transition">
                  hello@mu-commerce.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Phone</p>
                <a href="tel:+15551234567" className="text-lg font-semibold hover:text-muted-foreground transition">
                  +1 (555) 123-4567
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Hours</p>
                <div className="space-y-1">
                  <p className="font-semibold">Monday–Friday</p>
                  <p className="text-muted-foreground text-sm">9:00 AM – 6:00 PM EST</p>
                  <p className="font-semibold mt-3">Saturday–Sunday</p>
                  <p className="text-muted-foreground text-sm">Closed</p>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Follow Us</p>
                <div className="flex gap-4">
                  {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                    <a key={social} href="#" className="text-sm font-semibold hover:text-muted-foreground transition">
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground block mb-3">Name</label>
                  <input
                    type="text"
                    placeholder="First and last name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#F5F3F0] border border-[#E0E0E0] px-4 py-4 text-sm outline-none focus:border-[#111]"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground block mb-3">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#F5F3F0] border border-[#E0E0E0] px-4 py-4 text-sm outline-none focus:border-[#111]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground block mb-3">Subject</label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#F5F3F0] border border-[#E0E0E0] px-4 py-4 text-sm outline-none focus:border-[#111]"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground block mb-3">Message</label>
                <textarea
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#F5F3F0] border border-[#E0E0E0] px-4 py-4 text-sm outline-none focus:border-[#111] h-40 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#111] text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a] transition"
              >
                Send Message
              </button>
              {submitted && (
                <p className="text-center text-sm font-semibold text-green-600">✓ Message sent successfully. We'll be in touch soon.</p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F5F3F0] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-bold mb-16 tracking-tight" style={serif}>Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { q: 'What are your return policies?', a: 'We offer 30-day hassle-free returns on unworn items with original tags. See our Returns page for details.' },
              { q: 'Do you ship internationally?', a: 'Yes, we ship to over 100 countries. Duties and customs may apply. See our Shipping Info for rates.' },
              { q: 'How can I track my order?', a: 'You will receive a tracking link via email. You can also track from your account dashboard.' },
              { q: 'Do you offer gift cards?', a: 'Yes! Gift cards are available in any amount. Contact us for corporate gifting options.' },
            ].map((faq, i) => (
              <div key={i}>
                <h3 className="font-semibold mb-3">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ─── Shipping Info Page ───────────────────────────────────────────────────────

function ShippingInfoPage() {
  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero */}
      <section className="h-64 bg-[#111] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Shipping & Delivery</h1>
          <p className="text-white/70 mt-4">Fast, reliable delivery to your door</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-8 tracking-tight">Delivery Options</h2>
              {[
                { name: 'Standard Shipping', time: '5–7 business days', cost: '$15', desc: 'Free on orders over $150' },
                { name: 'Express Shipping', time: '2–3 business days', cost: '$25', desc: 'Priority handling' },
                { name: 'Next Day Delivery', time: '1 business day', cost: '$49', desc: 'Available Mon–Fri' },
              ].map((option, i) => (
                <div key={i} className="pb-8 border-b border-[#E0E0E0] last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold">{option.name}</h3>
                    <span className="font-bold text-[#111]">{option.cost}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{option.time}</p>
                  <p className="text-xs text-muted-foreground">{option.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">Domestic Shipping</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All US orders ship via UPS Ground with full tracking. You'll receive a tracking number via email within 24 hours of order confirmation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Orders are typically processed and shipped within 1–2 business days. Orders placed on weekends or holidays will ship on the next business day.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">International Shipping</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We ship to over 140 countries worldwide. International shipping rates are calculated at checkout based on destination and weight.
              </p>
              <div className="bg-[#F5F3F0] p-6">
                <p className="text-sm mb-4">
                  <strong>Important:</strong> International orders may be subject to customs duties, taxes, and fees which are the responsibility of the recipient.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">Order Tracking</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Track your shipment in real-time using the link sent to your email. You can also access tracking information from your account dashboard.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For packages not yet delivered or tracking issues, contact our support team at hello@mu-commerce.com.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">Delivery Confirmation</h2>
              <p className="text-muted-foreground leading-relaxed">
                All packages are signature-required for orders over $500. Delivery is attempted during business hours. If you're unavailable, a notice will be left.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-[#F5F3F0] py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { Icon: Package2, title: 'Real-Time Tracking', desc: 'Monitor your package every step of the way' },
              { Icon: Globe, title: 'Global Reach', desc: 'Reliable delivery to over 140 countries' },
              { Icon: Check, title: '100% Guaranteed', desc: 'Safe delivery or your money back' },
            ].map((item, i) => (
              <div key={i}>
                <item.Icon className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ─── Returns Page ─────────────────────────────────────────────────────────────

function ReturnsPage() {
  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero */}
      <section className="h-64 bg-[#F5F3F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Returns & Exchanges</h1>
          <p className="text-muted-foreground mt-4">Shop with confidence—30-day guarantee</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        {/* Promise Section */}
        <div className="max-w-3xl mx-auto mb-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6 tracking-tight" style={serif}>Our Return Promise</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              If an item doesn't meet your expectations, we'll make it right. Our 30-day return guarantee means you can shop with complete confidence. No questions asked.
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* How to Return */}
          <div>
            <h2 className="text-2xl font-bold mb-8 tracking-tight">How to Return</h2>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Initiate Return', desc: 'Log into your account and request a return from your order history' },
                { step: '2', title: 'Get Label', desc: 'Print your prepaid UPS label or arrange a pickup' },
                { step: '3', title: 'Ship Item', desc: 'Pack securely in original packaging and drop off at UPS' },
                { step: '4', title: 'Receive Refund', desc: 'Refund processed within 5–7 business days of delivery' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 bg-[#111] text-white rounded-full">
                      <span className="text-sm font-bold">{item.step}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conditions & Exchanges */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">Return Conditions</h2>
              <ul className="space-y-4">
                {[
                  'Items must be unworn and unwashed',
                  'Original tags must be attached and intact',
                  'Returns initiated within 30 days of delivery',
                  'Final sale items are non-returnable',
                  'Refund applied to original payment method',
                ].map((condition, i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="w-5 h-5 text-[#111] flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{condition}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 tracking-tight">Exchanges</h2>
              <p className="text-muted-foreground leading-relaxed">
                Need a different size or color? Exchange any eligible item for another within 30 days of delivery. We'll cover the exchange shipping at no extra cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F5F3F0] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold mb-12 tracking-tight">Questions?</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { q: 'What if my item arrived damaged?', a: 'Contact us immediately at hello@mu-commerce.com with photos. We will arrange a replacement or refund.' },
              { q: 'Can I return items purchased on sale?', a: 'Sale items are eligible for return within 30 days if unworn with original tags attached.' },
              { q: 'When will I get my refund?', a: 'Refunds are processed 5–7 business days after we receive your return. You will receive confirmation via email.' },
              { q: 'What about international returns?', a: 'International customers are responsible for return shipping costs. Contact support for a prepaid label option.' },
            ].map((faq, i) => (
              <div key={i}>
                <h3 className="font-bold mb-3">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
        <p className="text-muted-foreground mb-8">Our customer service team is here to help</p>
        <a href="mailto:hello@mu-commerce.com" className="inline-block bg-[#111] text-white px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a]">
          Contact Support
        </a>
      </section>
    </main>
  );
}

// ─── Size Guide Page ───────────────────────────────────────────────────────────

function SizeGuidePage() {
  const [tab, setTab] = useState<'women' | 'men'>('women');

  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero */}
      <section className="h-64 bg-[#111] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Find Your Perfect Fit</h1>
          <p className="text-white/70 mt-4">Detailed size information and measurement guide</p>
        </div>
      </section>

      {/* Size Guide */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        {/* Tabs */}
        <div className="flex gap-8 mb-12 border-b border-[#E0E0E0]">
          {['women', 'men'].map((category) => (
            <button
              key={category}
              onClick={() => setTab(category as 'women' | 'men')}
              className={`pb-4 text-sm font-bold uppercase tracking-wider transition ${
                tab === category ? 'text-[#111] border-b-2 border-[#111]' : 'text-muted-foreground'
              }`}
            >
              {category === 'women' ? "Women's" : "Men's"}
            </button>
          ))}
        </div>

        {/* Women's Sizes */}
        {tab === 'women' && (
          <div className="space-y-12">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-[#111]">
                  <tr>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">US</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">EU</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">UK</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Bust</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Waist</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Hips</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                  {[
                    { us: 'XS', eu: '32', uk: '4', bust: '32–34"', waist: '24–26"', hips: '34–36"' },
                    { us: 'S', eu: '34', uk: '6–8', bust: '34–36"', waist: '26–28"', hips: '36–38"' },
                    { us: 'M', eu: '36', uk: '10–12', bust: '36–38"', waist: '28–30"', hips: '38–40"' },
                    { us: 'L', eu: '38', uk: '14', bust: '38–40"', waist: '30–32"', hips: '40–42"' },
                    { us: 'XL', eu: '40', uk: '16', bust: '40–42"', waist: '32–34"', hips: '42–44"' },
                  ].map((size, i) => (
                    <tr key={i}>
                      <td className="py-4 px-4 font-semibold">{size.us}</td>
                      <td className="py-4 px-4">{size.eu}</td>
                      <td className="py-4 px-4">{size.uk}</td>
                      <td className="py-4 px-4">{size.bust}</td>
                      <td className="py-4 px-4">{size.waist}</td>
                      <td className="py-4 px-4">{size.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Men's Sizes */}
        {tab === 'men' && (
          <div className="space-y-12">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-[#111]">
                  <tr>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">US</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">EU</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Chest</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Waist</th>
                    <th className="py-4 px-4 font-bold text-xs uppercase tracking-widest">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                  {[
                    { us: 'XS', eu: '44', chest: '34–36"', waist: '28–30"', sleeve: '31–32"' },
                    { us: 'S', eu: '46', chest: '36–38"', waist: '30–32"', sleeve: '32–33"' },
                    { us: 'M', eu: '48', chest: '38–40"', waist: '32–34"', sleeve: '33–34"' },
                    { us: 'L', eu: '50', chest: '40–42"', waist: '34–36"', sleeve: '34–35"' },
                    { us: 'XL', eu: '52', chest: '42–44"', waist: '36–38"', sleeve: '35–36"' },
                  ].map((size, i) => (
                    <tr key={i}>
                      <td className="py-4 px-4 font-semibold">{size.us}</td>
                      <td className="py-4 px-4">{size.eu}</td>
                      <td className="py-4 px-4">{size.chest}</td>
                      <td className="py-4 px-4">{size.waist}</td>
                      <td className="py-4 px-4">{size.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Measurement Guide */}
      <section className="bg-[#F5F3F0] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold mb-12 tracking-tight" style={serif}>How to Measure</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { label: 'Bust / Chest', guide: 'Measure around the fullest part of your chest with arms relaxed' },
              { label: 'Waist', guide: 'Measure at your natural waistline, keeping tape parallel to ground' },
              { label: 'Hips', guide: 'Measure around the fullest part of your hips' },
              { label: 'Sleeve Length', guide: 'Measure from center back neck, over shoulder, down to wrist' },
              { label: 'Inseam', guide: 'Measure inside seam from top of inseam to ankle' },
              { label: 'Length', guide: 'Measure from top shoulder down to hem' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-sm">
                <h3 className="font-bold mb-2">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.guide}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro Tips */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <h2 className="text-3xl font-bold mb-8 tracking-tight" style={serif}>Pro Tips</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Truck className="w-5 h-5" /> Measure accurately
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Use a soft tape measure, not a ruler. Keep the tape snug but not tight—you should be able to fit one finger underneath. Measure over light clothing or without clothing for best results.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Package className="w-5 h-5" /> Compare to garments you own
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Lay a favorite fitting item flat and measure across the chest. Compare those measurements to our size guide. This is often more reliable than relying on size labels.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Search className="w-5 h-5" /> Check product descriptions
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Each product page includes a fit note and material composition. Look for details about fit (slim, relaxed, oversize) to find the perfect item for your style.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Bell className="w-5 h-5" /> Contact our team
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Not sure? Reach out to hello@mu-commerce.com with your measurements and preferences. We'll recommend the right size for you personally.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─── Sustainability Page ──────────────────────────────────────────────────────

function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-white" style={sans}>
      {/* Hero */}
      <section className="h-80 bg-[#111] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Sustainability</h1>
          <p className="text-white/70 mt-4 text-lg">Responsible fashion for a better future</p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <p className="text-lg leading-relaxed text-muted-foreground">
            At MU-Commerce, sustainability isn't a marketing claim—it's embedded in everything we do. We believe that luxury and responsibility are inseparable. Our commitment to ethical practices, environmental stewardship, and social impact guides every decision we make.
          </p>
        </div>

        {/* Four Pillars */}
        <div className="grid lg:grid-cols-4 gap-8">
          {[
            { Icon: Leaf, title: 'Ethical Sourcing', desc: 'Working with suppliers who maintain fair labor practices, safe working conditions, and transparent supply chains.' },
            { Icon: Recycle, title: 'Sustainable Materials', desc: 'Prioritizing certified organic, recycled, and innovative eco-friendly materials from responsible producers.' },
            { Icon: Package2, title: 'Responsible Packaging', desc: '100% recyclable packaging made from recycled materials with minimal waste and compostable options.' },
            { Icon: Users, title: 'Community Impact', desc: 'Supporting artisan communities, fair-trade partnerships, and preservation of traditional craftsmanship.' },
          ].map((pillar, i) => (
            <div key={i} className="text-center">
              <pillar.Icon className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-3 text-lg">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section className="bg-[#F5F3F0] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-bold mb-16 tracking-tight" style={serif}>Our Initiatives</h2>
          <div className="grid lg:grid-cols-2 gap-16">
            {[
              {
                title: 'Carbon Neutral Shipping',
                desc: 'All orders ship with carbon-neutral packaging and offset emissions through verified environmental projects.'
              },
              {
                title: 'Circular Fashion Program',
                desc: 'Our take-back program allows customers to return worn items for recycling or refurbishment. We have diverted over 50,000 pieces from landfills.'
              },
              {
                title: 'Transparent Supply Chain',
                desc: 'Detailed information on production locations, material origins, and maker stories available for every collection.'
              },
              {
                title: 'Education & Advocacy',
                desc: 'Annual reports on sustainability practices, partnerships with NGOs, and advocacy for industry-wide reform.'
              },
              {
                title: 'Water Conservation',
                desc: 'Supporting production methods that reduce water consumption by up to 90% compared to conventional manufacturing.'
              },
              {
                title: 'Fair Compensation',
                desc: 'All partners pay living wages, support healthcare and education benefits, and maintain safe working conditions.'
              },
            ].map((initiative, i) => (
              <div key={i}>
                <h3 className="font-bold text-lg mb-3">{initiative.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{initiative.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <h2 className="text-4xl font-bold mb-16 tracking-tight" style={serif}>By the Numbers</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            { number: '85%', label: 'Orders use sustainable packaging' },
            { number: '500+', label: 'Ethical supplier partners' },
            { number: '10M lbs', label: 'Water saved annually' },
            { number: '0', label: 'Items in landfills from our take-back program' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-5xl font-bold mb-3">{stat.number}</p>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Material Spotlight */}
      <section className="bg-[#111] text-white py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-bold mb-16 tracking-tight" style={serif}>Our Materials</h2>
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { name: 'Organic Cotton', impact: 'Uses 91% less water than conventional cotton. Free from harmful pesticides.' },
              { name: 'Recycled Polyester', impact: 'Reduces landfill waste and uses 32% less energy than virgin polyester production.' },
              { name: 'Vegetable-Tanned Leather', impact: 'Biodegradable tanning process eliminates toxic chemicals from waterways.' },
              { name: 'Linen', impact: 'Biodegradable and durable. Flax grows with minimal pesticides and regenerates soil.' },
              { name: 'Tencel™ Lyocell', impact: 'Made from sustainably managed forests with 99% of solvents recovered and reused.' },
              { name: 'Peace Silk', impact: 'Ethical silk production that prioritizes silkworm welfare and sustainable practices.' },
            ].map((material, i) => (
              <div key={i}>
                <h3 className="font-bold text-lg mb-2">{material.name}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{material.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 text-center">
        <h2 className="text-3xl font-bold mb-6" style={serif}>Join the Movement</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Every purchase supports sustainable practices and ethical production. Together, we're redefining what luxury means in the 21st century.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#" className="bg-[#111] text-white px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a]">
            Read Our Impact Report
          </a>
          <a href="mailto:hello@mu-commerce.com" className="border border-[#111] text-[#111] px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#F5F3F0]">
            Get Involved
          </a>
        </div>
      </section>
    </main>
  );
}

// ─── Shipping Methods Page ────────────────────────────────────────────────────

function ShippingMethodsPage({ cart, onSelectShipping }: { cart: CartItem[]; onSelectShipping: (method: any) => void }) {
  const [shippingMethods, setShippingMethods] = useState<any[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [loading, setLoading] = useState(cart.length > 0);

  useEffect(() => {
    const fetchShippingRates = async () => {
      try {
        setLoading(true);
        // Default shipping methods if cart is empty
        if (cart.length === 0) {
          const defaultMethods = [
            { id: 'usps_standard', carrier: 'USPS', service: 'Priority Mail', estimatedDays: '2-3', price: 8.99, description: 'Standard USPS Priority Mail' },
            { id: 'usps_express', carrier: 'USPS', service: 'Priority Mail Express', estimatedDays: '1-2', price: 24.99, description: 'Express USPS Priority Mail Express' },
            { id: 'ups_ground', carrier: 'UPS', service: 'Ground', estimatedDays: '3-5', price: 12.50, description: 'Standard UPS Ground Shipping' },
            { id: 'ups_2day', carrier: 'UPS', service: '2-Day Air', estimatedDays: '2', price: 34.99, description: 'Fast UPS 2-Day Air' },
            { id: 'fedex_ground', carrier: 'FedEx', service: 'Ground', estimatedDays: '3-5', price: 13.99, description: 'Standard FedEx Ground' },
            { id: 'fedex_overnight', carrier: 'FedEx', service: 'Overnight', estimatedDays: '1', price: 49.99, description: 'FedEx Overnight Delivery' },
          ];
          setShippingMethods(defaultMethods);
          setSelectedMethod(defaultMethods[0].id);
          setLoading(false);
          return;
        }

        const response = await fetch(`${API_BASE}/api/shipping/rates`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cartItems: cart,
            postalCode: '10001',
            country: 'US'
          })
        });

        if (!response.ok) throw new Error('Failed to fetch shipping rates');
        const rates = await response.json();
        setShippingMethods(rates);
        if (rates.length > 0) setSelectedMethod(rates[0].id);
      } catch (error) {
        console.error('Error fetching shipping rates:', error);
        // Fallback to default methods
        const defaultMethods = [
          { id: 'usps_standard', carrier: 'USPS', service: 'Priority Mail', estimatedDays: '2-3', price: 8.99, description: 'Standard USPS Priority Mail' },
          { id: 'usps_express', carrier: 'USPS', service: 'Priority Mail Express', estimatedDays: '1-2', price: 24.99, description: 'Express USPS Priority Mail Express' },
          { id: 'ups_ground', carrier: 'UPS', service: 'Ground', estimatedDays: '3-5', price: 12.50, description: 'Standard UPS Ground Shipping' },
          { id: 'ups_2day', carrier: 'UPS', service: '2-Day Air', estimatedDays: '2', price: 34.99, description: 'Fast UPS 2-Day Air' },
          { id: 'fedex_ground', carrier: 'FedEx', service: 'Ground', estimatedDays: '3-5', price: 13.99, description: 'Standard FedEx Ground' },
          { id: 'fedex_overnight', carrier: 'FedEx', service: 'Overnight', estimatedDays: '1', price: 49.99, description: 'FedEx Overnight Delivery' },
        ];
        setShippingMethods(defaultMethods);
        setSelectedMethod(defaultMethods[0].id);
      } finally {
        setLoading(false);
      }
    };

    fetchShippingRates();
  }, [cart]);

  const handleConfirm = () => {
    const selected = shippingMethods.find(m => m.id === selectedMethod);
    if (selected) {
      onSelectShipping(selected);
    }
  };

  return (
    <main className="min-h-screen bg-white" style={sans}>
      <section className="h-64 bg-[#111] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" style={serif}>Select Shipping Method</h1>
          <p className="text-white/70 mt-4">Choose the carrier and speed that works best for you</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-24">
        {loading ? (
          <p className="text-center text-muted-foreground">Loading shipping options...</p>
        ) : shippingMethods.length === 0 ? (
          <p className="text-center text-muted-foreground">No shipping methods available</p>
        ) : (
          <div className="space-y-6">
            {shippingMethods.map((method) => (
              <label key={method.id} className="flex items-start p-6 border-2 border-[#E0E0E0] rounded-lg cursor-pointer hover:border-[#111] transition" style={sans}>
                <input
                  type="radio"
                  name="shipping"
                  value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="mt-1 w-5 h-5"
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{method.carrier} - {method.service}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{method.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">Estimated delivery: {method.estimatedDays} business days</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${method.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </label>
            ))}

            <div className="flex gap-4 mt-8">
              <button
                onClick={handleConfirm}
                className="flex-1 bg-[#111] text-white py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a]"
              >
                Continue with Selected Shipping
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="bg-[#111] text-white" style={sans}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <button onClick={() => setPage("home")} className="mb-5 block flex items-baseline gap-1.5">
              <span className="text-xl font-bold tracking-[0.18em] uppercase" style={serif}>MU</span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-white/35 font-semibold ml-1">Commerce</span>
            </button>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs mb-8">
              Timeless fashion for the modern wardrobe. Crafted with purpose, designed to endure.
            </p>
            <div className="flex gap-2.5">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-white/50 hover:bg-white/10 transition-all">
                  <Icon style={{ width: 14, height: 14 }} />
                </button>
              ))}
            </div>
          </div>

          {[
            { title: "Shop", links: [["Women", "shop"], ["Men", "shop"], ["New Arrivals", "shop"], ["Accessories", "shop"], ["Footwear", "shop"], ["Sale", "shop"]] },
            { title: "Help", links: [["About Us", "about"], ["Contact", "contact"], ["Shipping Info", "shipping-info"], ["Returns", "returns"], ["Size Guide", "size-guide"], ["Sustainability", "sustainability"]] },
            { title: "Account", links: [["My Account", "account"], ["Orders", "account"], ["Wishlist", "wishlist"], ["Notifications", "account"], ["Sign In", "account"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/35 mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(([link, target]) => (
                  <li key={link}>
                    <button
                      className="text-sm text-white/55 hover:text-white transition-colors"
                      onClick={() => setPage(target as Page)}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[10px] text-white/25">© 2026 MU-Commerce. All rights reserved.</p>
          <div className="flex items-center gap-5 text-[10px] text-white/25">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((t) => (
              <button key={t} className="hover:text-white/55 transition-colors">{t}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[9px] text-white/25 font-bold tracking-wider">
            {["VISA", "MC", "AMEX", "PAYPAL"].map((p, i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span className="w-px h-3 bg-white/15" />}
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPageState] = useState<Page>(() => {
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path === '' || path === '/') return 'home';
    if (path === '/user') return 'account';
    if (path === '/admin') return 'admin';
    const pageName = path.slice(1) as Page;
    if (['home', 'shop', 'product', 'account', 'wishlist', 'admin', 'login', 'register', 'about', 'contact', 'shipping-info', 'returns', 'size-guide', 'sustainability', 'shipping-methods'].includes(pageName)) {
      return pageName as Page;
    }
    return 'home';
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [backendReady, setBackendReady] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>('standard');
  const [selectedRateObject, setSelectedRateObject] = useState<any>(null);
  const [homeReviews, setHomeReviews] = useState(REVIEWS);
  const [shippingAddress, setShippingAddress] = useState({ name: 'John Doe', line1: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', postalCode: '62704', country: 'US' });
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('mui-commerce-auth-token'));
  const setPage = (nextPage: Page, replace = false) => {
    setPageState(nextPage);
    const nextPath = nextPage === 'home' ? '/' : 
                     nextPage === 'account' ? '/user' : 
                     nextPage === 'admin' ? '/admin' : 
                     `/${nextPage}`;
    if (window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState(null, '', nextPath);
      } else {
        window.history.pushState(null, '', nextPath);
      }
    }
  };
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/\/+$/, "");
      if (path === "" || path === "/") {
        setPageState("home");
        return;
      }
      if (path === "/user") {
        setPageState("account");
        return;
      }
      if (path === "/admin") {
        setPageState("admin");
        return;
      }
      const pageName = path.slice(1) as Page;
      if (["home", "shop", "product", "account", "wishlist", "admin", "login", "register", "about", "contact", "shipping-info", "returns", "size-guide", "sustainability", "shipping-methods"].includes(pageName)) {
        setPageState(pageName as Page);
        return;
      }
      setPageState("home");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
        const [productsResponse, categoriesResponse, reviewsResponse, userResponse, ordersResponse, dealsResponse, wishlistResponse, cartResponse] = await Promise.all([
          fetch(`${API_BASE}/api/products`),
          fetch(`${API_BASE}/api/categories`),
          fetch(`${API_BASE}/api/reviews`),
          fetch(`${API_BASE}/api/user`, { headers }),
          fetch(`${API_BASE}/api/orders`, { headers }),
          fetch(`${API_BASE}/api/deals`),
          headers ? fetch(`${API_BASE}/api/wishlist`, { headers }) : Promise.resolve({ ok: false }),
          headers ? fetch(`${API_BASE}/api/cart`, { headers }) : Promise.resolve({ ok: false }),
        ]);

        if (!productsResponse.ok || !categoriesResponse.ok || !reviewsResponse.ok) {
          throw new Error('Backend responded with an error');
        }

        const [products, categories, reviews, userData, ordersData, dealsData, wishlistData, cartData] = await Promise.all([
          productsResponse.json(),
          categoriesResponse.json(),
          reviewsResponse.json(),
          userResponse.ok ? userResponse.json() : Promise.resolve(null),
          ordersResponse.ok ? ordersResponse.json() : Promise.resolve([]),
          dealsResponse.ok ? dealsResponse.json() : Promise.resolve([]),
          wishlistResponse.ok ? wishlistResponse.json() : Promise.resolve({ wishlist: [] }),
          cartResponse.ok ? cartResponse.json() : Promise.resolve({ items: [] }),
        ]);

        PRODUCTS = products;
        CATEGORIES = categories;
        REVIEWS = reviews;
        setHomeReviews(reviews);
        if (userResponse.status === 401 && token) {
          localStorage.removeItem('mui-commerce-auth-token');
          setToken(null);
          setUser(null);
          setWishlist([]);
        } else if (userData) {
          setUser(userData);
          setWishlist(userData.wishlist || []);
        }
        setOrders(ordersData);
        setDeals(dealsData);
        setBackendReady(true);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to connect to backend API';
        console.error(message);
        setApiError(message);
      }
    };

    loadData();
  }, [refreshKey, token]);

  const addToCart: AddToCartFn = (product, size, color) => {
    const resolvedSize = size ?? product.sizes[0] ?? "M";
    const resolvedColor = color ?? product.colors[0];
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === resolvedSize && i.color === resolvedColor
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === resolvedSize && i.color === resolvedColor
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size: resolvedSize, color: resolvedColor, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const toggleWishlist = async (productId: number) => {
    if (!token || !user) {
      // If not logged in, show login page
      setPage('login');
      return;
    }

    try {
      const nextWishlist = wishlist.includes(productId)
        ? wishlist.filter((id) => id !== productId)
        : [...wishlist, productId];

      // Update local state immediately for better UX
      setWishlist(nextWishlist);
      setUser((prevUser) =>
        prevUser ? { ...prevUser, wishlist: nextWishlist } : prevUser
      );

      // Save to database
      const response = await fetch(`${API_BASE}/api/wishlist`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ wishlist: nextWishlist })
      });

      if (!response.ok) {
        throw new Error('Failed to update wishlist');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      // Revert local state on error
      setWishlist(wishlist); // Revert to previous state
      if (user) {
        setUser({ ...user, wishlist }); // Revert user state
      }
    }
  };

  const updateQty = (productId: number, size: string, color: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((i) => {
        if (i.product.id !== productId || i.size !== size || i.color !== color) return [i];
        const qty = i.quantity + delta;
        return qty <= 0 ? [] : [{ ...i, quantity: qty }];
      })
    );
  };

  const removeItem = (productId: number, size: string, color: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size && i.color === color)));
  };

  const authHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

  const loginUser = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await parseAPIResponse(response);
      throw new Error(typeof error === 'string' ? error : error?.error || 'Unable to sign in');
    }

    const data = await parseAPIResponse(response) as { token: string; user: User };
    localStorage.setItem('mui-commerce-auth-token', data.token);
    setToken(data.token);
    setUser(data.user);
    setPage('account');
  };

  const registerUser = async (name: string, email: string, password: string) => {
    const response = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) {
      const error = await parseAPIResponse(response);
      throw new Error(typeof error === 'string' ? error : error?.error || 'Unable to register');
    }

    const data = await parseAPIResponse(response) as { token: string; user: User };
    localStorage.setItem('mui-commerce-auth-token', data.token);
    setToken(data.token);
    setUser(data.user);
    setPage('account');
  };

  const logout = () => {
    localStorage.removeItem('mui-commerce-auth-token');
    setToken(null);
    setUser(null);
    setPage('home');
  };

  const parseAPIResponse = async (response: Response) => {
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  };

  const refreshProducts = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/products`);
      if (!response.ok) throw new Error('Unable to refresh products');
      const products = await response.json();
      PRODUCTS = products;
      setRefreshKey((value) => value + 1);
      if (selectedProduct) {
        const updated = products.find((product: Product) => product.id === selectedProduct.id);
        if (updated) setSelectedProduct(updated);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateUserPreferences = async (notifyDeals: boolean) => {
    try {
      const response = await fetch(`${API_BASE}/api/user/preferences`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...(authHeaders ?? {}) },
        body: JSON.stringify({ notifyDeals }),
      });
      if (!response.ok) {
        const error = await parseAPIResponse(response);
        throw new Error(typeof error === 'string' ? error : error?.error || 'Unable to save notification preferences');
      }
      const updatedUser = await parseAPIResponse(response) as User;
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const handleCheckout = async () => {
    setCheckoutLoading(true);
    setCheckoutMessage(null);

    const items = cart.map((item) => ({
      quantity: item.quantity,
      product: {
        id: item.product.id,
        name: item.product.name,
        image: item.product.image,
        price: item.product.price,
      },
    }));

    try {
      const response = await fetch(`${API_BASE}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { 'Authorization': `Bearer ${token}` } : {}) },
        body: JSON.stringify({
          items,
          shippingMethodId: selectedShippingMethod,
          shippingAddress: {
            name: shippingAddress.name,
            street: shippingAddress.line1,
            city: shippingAddress.city,
            state: shippingAddress.state,
            postalCode: shippingAddress.postalCode,
            country: shippingAddress.country,
          },
          shippingRate: selectedRateObject ? {
            amount: selectedRateObject.amount,
            provider: selectedRateObject.provider || selectedRateObject.carrier,
            service: selectedRateObject.service,
            estimatedDelivery: selectedRateObject.estimatedDelivery,
            estimatedDays: selectedRateObject.estimatedDays,
            shippoRateId: selectedRateObject.shippoRateId || selectedRateObject.id,
          } : null,
        }),
      });

      const responseText = await response.text();
      let data: { url?: string; error?: string } | null = null;
      try {
        data = JSON.parse(responseText);
      } catch {
        data = null;
      }

      if (!response.ok) {
        throw new Error(data?.error || responseText || 'Checkout failed');
      }

      if (data?.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error(data?.error || 'Checkout session unavailable');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Checkout failed';
      console.error(message);
      setCheckoutMessage(message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shared = {
    onAddToCart: addToCart,
    onToggleWishlist: toggleWishlist,
    wishlist,
    onView: navigateToProduct,
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={sans}>
      {page !== "admin" && <Navbar page={page} setPage={setPage} cart={cart} setCartOpen={setCartOpen} wishlist={wishlist} user={user} />}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        setPage={setPage}
        onCheckout={handleCheckout}
        checkoutLoading={checkoutLoading}
        checkoutMessage={checkoutMessage}
        selectedShippingMethod={selectedShippingMethod}
        setSelectedShippingMethod={setSelectedShippingMethod}
        selectedRateObject={selectedRateObject}
        setSelectedRateObject={setSelectedRateObject}
        shippingAddress={shippingAddress}
        setShippingAddress={setShippingAddress}
      />

      {(apiError || !backendReady) && (
        <div className={apiError ? "bg-red-50 border-red-200 text-red-900" : "bg-[#F5F3F0] text-[#111]"}>
          <div className="max-w-[1440px] mx-auto px-6 py-3 text-xs text-center">
            {apiError
              ? `Unable to connect to backend API: ${apiError}. Using local product data fallback.`
              : "Loading product data from backend..."}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {page === "home" && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <HomePage setPage={setPage} {...shared} reviews={homeReviews} />
          </motion.div>
        )}
        {page === "shop" && (
          <motion.div key="shop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ShopPage {...shared} />
          </motion.div>
        )}
        {page === "product" && selectedProduct && (
          <motion.div key={`product-${selectedProduct.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ProductPage
              product={selectedProduct}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              isWishlisted={wishlist.includes(selectedProduct.id)}
              setPage={setPage}
              onView={navigateToProduct}
              wishlist={wishlist}
            />
          </motion.div>
        )}
        {page === "product" && !selectedProduct && (
          <motion.div key="product-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div className="min-h-screen flex flex-col items-center justify-center">
              <Package style={{ width: 48, height: 48 }} className="text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No Product Selected</h2>
              <p className="text-muted-foreground mb-6">Please select a product from the shop</p>
              <button
                onClick={() => setPage('shop')}
                className="bg-[#111] text-white px-6 py-3 text-sm font-bold tracking-[0.2em] uppercase hover:bg-[#2a2a2a]"
              >
                Back to Shop
              </button>
            </div>
          </motion.div>
        )}
        {page === "account" && (
          <motion.div key="account" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {user ? (
              <AccountPage user={user} orders={orders} deals={deals} onToggleNotifications={updateUserPreferences} />
            ) : (
              <AuthPage
                mode="login"
                setPage={setPage}
                onSubmit={async (_name, email, password) => loginUser(email, password)}
                onSwitchMode={() => setPage('register')}
              />
            )}
          </motion.div>
        )}
        {page === "admin" && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {user?.role === 'admin' ? (
              <AdminDashboard
                onLogout={() => {
                  localStorage.removeItem('mui-commerce-auth-token');
                  setToken(null);
                  setUser(null);
                  setPage('login');
                }}
                onNavigation={(p) => setPage(p as any)}
              />
            ) : (
              <AuthPage
                mode="login"
                setPage={setPage}
                onSubmit={async (_name, email, password) => loginUser(email, password)}
                onSwitchMode={() => setPage('register')}
              />
            )}
          </motion.div>
        )}
        {page === "login" && (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <AuthPage
              mode="login"
              setPage={setPage}
              onSubmit={async (_name, email, password) => loginUser(email, password)}
              onSwitchMode={() => setPage('register')}
            />
          </motion.div>
        )}
        {page === "register" && (
          <motion.div key="register" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <AuthPage
              mode="register"
              setPage={setPage}
              onSubmit={async (name, email, password) => registerUser(name, email, password)}
              onSwitchMode={() => setPage('login')}
            />
          </motion.div>
        )}
        {page === "wishlist" && (
          <motion.div key="wishlist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <WishlistPage wishlist={wishlist} {...shared} setPage={setPage} />
          </motion.div>
        )}
        {page === "about" && (
          <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <AboutPage />
          </motion.div>
        )}
        {page === "contact" && (
          <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ContactPage />
          </motion.div>
        )}
        {page === "shipping-info" && (
          <motion.div key="shipping-info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ShippingInfoPage />
          </motion.div>
        )}
        {page === "returns" && (
          <motion.div key="returns" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ReturnsPage />
          </motion.div>
        )}
        {page === "size-guide" && (
          <motion.div key="size-guide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <SizeGuidePage />
          </motion.div>
        )}
        {page === "sustainability" && (
          <motion.div key="sustainability" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <SustainabilityPage />
          </motion.div>
        )}
        {page === "shipping-methods" && (
          <motion.div key="shipping-methods" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ShippingMethodsPage cart={cart} onSelectShipping={(method) => {
              console.log('Selected shipping method:', method);
              // You can add logic here to store the selected shipping method
              setPage('home');
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {(page === "home" || page === "shop" || page === "wishlist" || page === "about" || page === "contact" || page === "shipping-info" || page === "returns" || page === "size-guide" || page === "sustainability" || page === "product") && <Footer setPage={setPage} />}
    </div>
  );
}




