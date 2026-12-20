import { CATALOG } from "./catalog";

export const CATALOG_PRODUCTS = CATALOG.map((item, idx) => ({
  id: item.id,
  name: item.name,
  category: item.category,
  subCategory: item.group,
  priceUsd: item.priceUsd ?? 4500 + (idx % 12) * 1200,
  images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80"],
  colours: ["Ivory", "Walnut", "Matte Black"],
  description: "Foshan factory sourcing item (" + item.category + ").",
  leadTime: "25-35 days",
  moq: "1 unit",
  isSample: false,
}));
