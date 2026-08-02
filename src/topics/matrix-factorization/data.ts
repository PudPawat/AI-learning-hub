/**
 * Mini storefront for collaborative filtering demos.
 * Catalog + images from DummyJSON (educational sample data).
 */

import { CATALOG, CATEGORIES as CATALOG_CATEGORIES } from "./catalog";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  short: string;
  price: number;
  blurb: string;
  accent: string;
  image: string;
  images: string[];
}

export interface Shopper {
  id: string;
  name: string;
}

export const PRODUCTS: Product[] = CATALOG;
export const CATEGORIES: string[] = [...CATALOG_CATEGORIES];

export const SHOPPERS: Shopper[] = [
  { id: "maya", name: "Maya" },
  { id: "liam", name: "Liam" },
  { id: "sofia", name: "Sofia" },
  { id: "noah", name: "Noah" },
  { id: "aria", name: "Aria" },
  { id: "kai", name: "Kai" },
];

/** You = live session shopper (extra row appended in the store experience). */
export const YOU: Shopper = { id: "you", name: "You" };

/** Category affinity 0–1 per shopper persona (drives sparse seed ratings). */
const PERSONA_AFFINITY: Record<string, number>[] = [
  // Maya — beauty / fragrance / tech
  {
    Beauty: 0.95,
    Fragrances: 0.85,
    "Skin Care": 0.8,
    Smartphones: 0.7,
    Tablets: 0.55,
    Laptops: 0.5,
    "Mobile Accessories": 0.6,
    Sunglasses: 0.45,
    "Womens Watches": 0.5,
    "Womens Bags": 0.55,
    Furniture: 0.25,
    Groceries: 0.3,
  },
  // Liam — tech / vehicles / sports
  {
    Laptops: 0.95,
    Smartphones: 0.9,
    Tablets: 0.8,
    "Mobile Accessories": 0.75,
    Motorcycle: 0.85,
    Vehicle: 0.8,
    "Sports Accessories": 0.7,
    "Mens Watches": 0.55,
    "Mens Shoes": 0.5,
    Furniture: 0.2,
    Beauty: 0.1,
    Groceries: 0.25,
  },
  // Sofia — fashion / jewellery / bags
  {
    "Womens Dresses": 0.95,
    Tops: 0.9,
    "Womens Shoes": 0.9,
    "Womens Bags": 0.95,
    "Womens Jewellery": 0.9,
    "Womens Watches": 0.85,
    Sunglasses: 0.75,
    Fragrances: 0.7,
    Beauty: 0.65,
    "Skin Care": 0.6,
    Furniture: 0.35,
    Groceries: 0.3,
  },
  // Noah — home / kitchen / groceries
  {
    Furniture: 0.95,
    "Home Decoration": 0.9,
    "Kitchen Accessories": 0.95,
    Groceries: 0.85,
    "Skin Care": 0.35,
    Laptops: 0.3,
    Smartphones: 0.25,
    "Mens Shirts": 0.4,
    Vehicle: 0.35,
    Beauty: 0.2,
  },
  // Aria — sports / mens fashion / watches
  {
    "Sports Accessories": 0.95,
    "Mens Shoes": 0.9,
    "Mens Shirts": 0.8,
    "Mens Watches": 0.85,
    Sunglasses: 0.6,
    Motorcycle: 0.55,
    Vehicle: 0.5,
    Smartphones: 0.45,
    Groceries: 0.35,
    Furniture: 0.25,
    Beauty: 0.15,
  },
  // Kai — beauty / skin / fragrances / accessories
  {
    Beauty: 0.9,
    "Skin Care": 0.95,
    Fragrances: 0.85,
    Sunglasses: 0.7,
    "Womens Jewellery": 0.55,
    "Mobile Accessories": 0.5,
    Tablets: 0.45,
    Groceries: 0.55,
    Furniture: 0.3,
    Laptops: 0.35,
  },
];

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Build sparse 1–5 ratings from personas (~25–35% filled). */
function buildInitialRatings(): (number | null)[][] {
  return SHOPPERS.map((_, u) => {
    const rng = mulberry32(1000 + u * 97);
    const aff = PERSONA_AFFINITY[u];
    return PRODUCTS.map((p) => {
      const a = aff[p.category] ?? 0.28;
      const rateProb = 0.1 + a * 0.32;
      if (rng() > rateProb) return null;
      const base = 2.2 + a * 2.4 + (rng() - 0.5) * 1.6;
      return Math.max(1, Math.min(5, Math.round(base)));
    });
  });
}

/** rows = shoppers, cols = products; null = not rated yet */
export const INITIAL_RATINGS: (number | null)[][] = buildInitialRatings();

export function cloneRatings(src: (number | null)[][] = INITIAL_RATINGS) {
  return src.map((row) => [...row]);
}

export function emptyYouRatings(): (number | null)[] {
  return PRODUCTS.map(() => null);
}

export type StoreEventType = "view" | "click" | "like" | "recommend_shown";

export interface StoreEvent {
  id: number;
  type: StoreEventType;
  productIndex: number;
  at: number;
  detail?: string;
}
