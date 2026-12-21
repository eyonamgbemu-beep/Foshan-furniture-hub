export interface CatalogProduct {
  priceUSD?: number;
  promoPriceUSD?: number | null;
  wholesalePriceUSD?: number;
  id: string;
  name: string;
  category: string;
  subCategory: string;
  priceUsd: number;
  images: string[];
  colours: string[];
  description: string;
  leadTime: string;
  moq: string;
  isSample: boolean;
  available: boolean;
  inStock: boolean;
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    "id": "ffh-001",
    "name": "Luxury Smart Kitchens — Essential Edition #1",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 10000,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-002",
    "name": "Luxury Smart Kitchens — Signature Series #2",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 11200,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-003",
    "name": "Luxury Smart Kitchens — Atelier Pro #3",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 12400,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-004",
    "name": "Luxury Smart Kitchens — Architectural Line #4",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 13600,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-005",
    "name": "Luxury Smart Kitchens — Bespoke Foshan Spec #5",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 14800,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-006",
    "name": "Luxury Smart Kitchens — Executive Suite #6",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 16000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-007",
    "name": "Luxury Smart Kitchens — Pavilion Edition #7",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 17200,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-008",
    "name": "Luxury Smart Kitchens — Grand Villa Spec #8",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 18400,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-009",
    "name": "Luxury Smart Kitchens — Minimalist Matte #9",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 19600,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-010",
    "name": "Luxury Smart Kitchens — Heritage Veneer #10",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 20800,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-011",
    "name": "Luxury Smart Kitchens — Dual-Zone Smart #11",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 22000,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-012",
    "name": "Luxury Smart Kitchens — Voice & App Ready #12",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 23200,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-013",
    "name": "Luxury Smart Kitchens — Custom Width 2.4m #13",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 24400,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-014",
    "name": "Luxury Smart Kitchens — Custom Width 3.2m #14",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 25600,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-015",
    "name": "Luxury Smart Kitchens — Full Island Layout #15",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 26800,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-016",
    "name": "Luxury Smart Kitchens — Turnkey Export Pack #16",
    "category": "Luxury Smart Kitchens",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 28000,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart kitchens (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-017",
    "name": "Automated Kitchen Cabinets — Essential Edition #1",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 6050,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-018",
    "name": "Automated Kitchen Cabinets — Signature Series #2",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 6750,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-019",
    "name": "Automated Kitchen Cabinets — Atelier Pro #3",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 7450,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-020",
    "name": "Automated Kitchen Cabinets — Architectural Line #4",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8150,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-021",
    "name": "Automated Kitchen Cabinets — Bespoke Foshan Spec #5",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8850,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-022",
    "name": "Automated Kitchen Cabinets — Executive Suite #6",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 9550,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-023",
    "name": "Automated Kitchen Cabinets — Pavilion Edition #7",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 10250,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-024",
    "name": "Automated Kitchen Cabinets — Grand Villa Spec #8",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 10900,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-025",
    "name": "Automated Kitchen Cabinets — Minimalist Matte #9",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 11600,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-026",
    "name": "Automated Kitchen Cabinets — Heritage Veneer #10",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 12300,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-027",
    "name": "Automated Kitchen Cabinets — Dual-Zone Smart #11",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 13000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-028",
    "name": "Automated Kitchen Cabinets — Voice & App Ready #12",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 13700,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-029",
    "name": "Automated Kitchen Cabinets — Custom Width 2.4m #13",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 14400,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-030",
    "name": "Automated Kitchen Cabinets — Custom Width 3.2m #14",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 15100,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-031",
    "name": "Automated Kitchen Cabinets — Full Island Layout #15",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 15800,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-032",
    "name": "Automated Kitchen Cabinets — Turnkey Export Pack #16",
    "category": "Automated Kitchen Cabinets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 16500,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated kitchen cabinets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-033",
    "name": "Luxury Walk-in Closets — Essential Edition #1",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8300,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-034",
    "name": "Luxury Walk-in Closets — Signature Series #2",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 9300,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-035",
    "name": "Luxury Walk-in Closets — Atelier Pro #3",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 10350,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-036",
    "name": "Luxury Walk-in Closets — Architectural Line #4",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 11400,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-037",
    "name": "Luxury Walk-in Closets — Bespoke Foshan Spec #5",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 12450,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-038",
    "name": "Luxury Walk-in Closets — Executive Suite #6",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 13500,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-039",
    "name": "Luxury Walk-in Closets — Pavilion Edition #7",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 14550,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-040",
    "name": "Luxury Walk-in Closets — Grand Villa Spec #8",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 15600,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-041",
    "name": "Luxury Walk-in Closets — Minimalist Matte #9",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 16650,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-042",
    "name": "Luxury Walk-in Closets — Heritage Veneer #10",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 17700,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-043",
    "name": "Luxury Walk-in Closets — Dual-Zone Smart #11",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 18750,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-044",
    "name": "Luxury Walk-in Closets — Voice & App Ready #12",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 19800,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-045",
    "name": "Luxury Walk-in Closets — Custom Width 2.4m #13",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 20850,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-046",
    "name": "Luxury Walk-in Closets — Custom Width 3.2m #14",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 21900,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-047",
    "name": "Luxury Walk-in Closets — Full Island Layout #15",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 22950,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-048",
    "name": "Luxury Walk-in Closets — Turnkey Export Pack #16",
    "category": "Luxury Walk-in Closets",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 24000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury walk-in closets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-049",
    "name": "Smart Wardrobes — Essential Edition #1",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-050",
    "name": "Smart Wardrobes — Signature Series #2",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 3950,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-051",
    "name": "Smart Wardrobes — Atelier Pro #3",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 4350,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-052",
    "name": "Smart Wardrobes — Architectural Line #4",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 4750,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-053",
    "name": "Smart Wardrobes — Bespoke Foshan Spec #5",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 5200,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-054",
    "name": "Smart Wardrobes — Executive Suite #6",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 5600,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-055",
    "name": "Smart Wardrobes — Pavilion Edition #7",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 6050,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-056",
    "name": "Smart Wardrobes — Grand Villa Spec #8",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 6450,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-057",
    "name": "Smart Wardrobes — Minimalist Matte #9",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 6850,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-058",
    "name": "Smart Wardrobes — Heritage Veneer #10",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 7300,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-059",
    "name": "Smart Wardrobes — Dual-Zone Smart #11",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 7700,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-060",
    "name": "Smart Wardrobes — Voice & App Ready #12",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8100,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-061",
    "name": "Smart Wardrobes — Custom Width 2.4m #13",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8550,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-062",
    "name": "Smart Wardrobes — Custom Width 3.2m #14",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 8950,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-063",
    "name": "Smart Wardrobes — Full Island Layout #15",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 9400,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-064",
    "name": "Smart Wardrobes — Turnkey Export Pack #16",
    "category": "Smart Wardrobes",
    "subCategory": "Kitchen & Wardrobes",
    "priceUsd": 9800,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wardrobes (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-065",
    "name": "Motorised Shoe Cabinets — Essential Edition #1",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 1400,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-066",
    "name": "Motorised Shoe Cabinets — Signature Series #2",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 1550,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-067",
    "name": "Motorised Shoe Cabinets — Atelier Pro #3",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 1700,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-068",
    "name": "Motorised Shoe Cabinets — Architectural Line #4",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 1850,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-069",
    "name": "Motorised Shoe Cabinets — Bespoke Foshan Spec #5",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-070",
    "name": "Motorised Shoe Cabinets — Executive Suite #6",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2200,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-071",
    "name": "Motorised Shoe Cabinets — Pavilion Edition #7",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2350,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-072",
    "name": "Motorised Shoe Cabinets — Grand Villa Spec #8",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2500,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-073",
    "name": "Motorised Shoe Cabinets — Minimalist Matte #9",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2650,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-074",
    "name": "Motorised Shoe Cabinets — Heritage Veneer #10",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2850,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-075",
    "name": "Motorised Shoe Cabinets — Dual-Zone Smart #11",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-076",
    "name": "Motorised Shoe Cabinets — Voice & App Ready #12",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3150,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-077",
    "name": "Motorised Shoe Cabinets — Custom Width 2.4m #13",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3300,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-078",
    "name": "Motorised Shoe Cabinets — Custom Width 3.2m #14",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-079",
    "name": "Motorised Shoe Cabinets — Full Island Layout #15",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3650,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-080",
    "name": "Motorised Shoe Cabinets — Turnkey Export Pack #16",
    "category": "Motorised Shoe Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3800,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised shoe cabinets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-081",
    "name": "Luxury Smart Bathrooms — Essential Edition #1",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 6950,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-082",
    "name": "Luxury Smart Bathrooms — Signature Series #2",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 7750,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-083",
    "name": "Luxury Smart Bathrooms — Atelier Pro #3",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 8550,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-084",
    "name": "Luxury Smart Bathrooms — Architectural Line #4",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 9350,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-085",
    "name": "Luxury Smart Bathrooms — Bespoke Foshan Spec #5",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 10150,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-086",
    "name": "Luxury Smart Bathrooms — Executive Suite #6",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 10950,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-087",
    "name": "Luxury Smart Bathrooms — Pavilion Edition #7",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 11750,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-088",
    "name": "Luxury Smart Bathrooms — Grand Villa Spec #8",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 12550,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-089",
    "name": "Luxury Smart Bathrooms — Minimalist Matte #9",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 13350,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-090",
    "name": "Luxury Smart Bathrooms — Heritage Veneer #10",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 14150,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-091",
    "name": "Luxury Smart Bathrooms — Dual-Zone Smart #11",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 15000,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-092",
    "name": "Luxury Smart Bathrooms — Voice & App Ready #12",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 15800,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-093",
    "name": "Luxury Smart Bathrooms — Custom Width 2.4m #13",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 16600,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-094",
    "name": "Luxury Smart Bathrooms — Custom Width 3.2m #14",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 17400,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-095",
    "name": "Luxury Smart Bathrooms — Full Island Layout #15",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 18200,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-096",
    "name": "Luxury Smart Bathrooms — Turnkey Export Pack #16",
    "category": "Luxury Smart Bathrooms",
    "subCategory": "Bath & Wellness",
    "priceUsd": 19000,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bathrooms (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-097",
    "name": "Smart Toilets — Essential Edition #1",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 1200,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-098",
    "name": "Smart Toilets — Signature Series #2",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 1350,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-099",
    "name": "Smart Toilets — Atelier Pro #3",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 1500,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-100",
    "name": "Smart Toilets — Architectural Line #4",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 1650,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-101",
    "name": "Smart Toilets — Bespoke Foshan Spec #5",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 1800,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-102",
    "name": "Smart Toilets — Executive Suite #6",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2000,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-103",
    "name": "Smart Toilets — Pavilion Edition #7",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2150,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-104",
    "name": "Smart Toilets — Grand Villa Spec #8",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2300,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-105",
    "name": "Smart Toilets — Minimalist Matte #9",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2450,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-106",
    "name": "Smart Toilets — Heritage Veneer #10",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2650,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-107",
    "name": "Smart Toilets — Dual-Zone Smart #11",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2800,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-108",
    "name": "Smart Toilets — Voice & App Ready #12",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2950,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-109",
    "name": "Smart Toilets — Custom Width 2.4m #13",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3100,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-110",
    "name": "Smart Toilets — Custom Width 3.2m #14",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3300,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-111",
    "name": "Smart Toilets — Full Island Layout #15",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3450,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-112",
    "name": "Smart Toilets — Turnkey Export Pack #16",
    "category": "Smart Toilets",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3600,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart toilets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-113",
    "name": "Luxury Bathroom Vanities — Essential Edition #1",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2450,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-114",
    "name": "Luxury Bathroom Vanities — Signature Series #2",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 2800,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-115",
    "name": "Luxury Bathroom Vanities — Atelier Pro #3",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3150,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-116",
    "name": "Luxury Bathroom Vanities — Architectural Line #4",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3450,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-117",
    "name": "Luxury Bathroom Vanities — Bespoke Foshan Spec #5",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 3800,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-118",
    "name": "Luxury Bathroom Vanities — Executive Suite #6",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 4100,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-119",
    "name": "Luxury Bathroom Vanities — Pavilion Edition #7",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 4450,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-120",
    "name": "Luxury Bathroom Vanities — Grand Villa Spec #8",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 4750,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-121",
    "name": "Luxury Bathroom Vanities — Minimalist Matte #9",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 5100,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-122",
    "name": "Luxury Bathroom Vanities — Heritage Veneer #10",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 5450,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-123",
    "name": "Luxury Bathroom Vanities — Dual-Zone Smart #11",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 5750,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-124",
    "name": "Luxury Bathroom Vanities — Voice & App Ready #12",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 6100,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-125",
    "name": "Luxury Bathroom Vanities — Custom Width 2.4m #13",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 6400,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-126",
    "name": "Luxury Bathroom Vanities — Custom Width 3.2m #14",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 6750,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-127",
    "name": "Luxury Bathroom Vanities — Full Island Layout #15",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 7050,
    "images": [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-128",
    "name": "Luxury Bathroom Vanities — Turnkey Export Pack #16",
    "category": "Luxury Bathroom Vanities",
    "subCategory": "Bath & Wellness",
    "priceUsd": 7400,
    "images": [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury bathroom vanities (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-129",
    "name": "Smart Wine Cabinets — Essential Edition #1",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 2750,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-130",
    "name": "Smart Wine Cabinets — Signature Series #2",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 3100,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-131",
    "name": "Smart Wine Cabinets — Atelier Pro #3",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-132",
    "name": "Smart Wine Cabinets — Architectural Line #4",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 3850,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-133",
    "name": "Smart Wine Cabinets — Bespoke Foshan Spec #5",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 4200,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-134",
    "name": "Smart Wine Cabinets — Executive Suite #6",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 4550,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-135",
    "name": "Smart Wine Cabinets — Pavilion Edition #7",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 4950,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-136",
    "name": "Smart Wine Cabinets — Grand Villa Spec #8",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 5300,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-137",
    "name": "Smart Wine Cabinets — Minimalist Matte #9",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 5650,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-138",
    "name": "Smart Wine Cabinets — Heritage Veneer #10",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 6000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-139",
    "name": "Smart Wine Cabinets — Dual-Zone Smart #11",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 6400,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-140",
    "name": "Smart Wine Cabinets — Voice & App Ready #12",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 6750,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-141",
    "name": "Smart Wine Cabinets — Custom Width 2.4m #13",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 7100,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-142",
    "name": "Smart Wine Cabinets — Custom Width 3.2m #14",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 7450,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-143",
    "name": "Smart Wine Cabinets — Full Island Layout #15",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 7850,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-144",
    "name": "Smart Wine Cabinets — Turnkey Export Pack #16",
    "category": "Smart Wine Cabinets",
    "subCategory": "Storage & Bars",
    "priceUsd": 8200,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart wine cabinets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-145",
    "name": "Luxury Home Bars — Essential Edition #1",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 4900,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-146",
    "name": "Luxury Home Bars — Signature Series #2",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 5550,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-147",
    "name": "Luxury Home Bars — Atelier Pro #3",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 6200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-148",
    "name": "Luxury Home Bars — Architectural Line #4",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 6800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-149",
    "name": "Luxury Home Bars — Bespoke Foshan Spec #5",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 7450,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-150",
    "name": "Luxury Home Bars — Executive Suite #6",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 8100,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-151",
    "name": "Luxury Home Bars — Pavilion Edition #7",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 8750,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-152",
    "name": "Luxury Home Bars — Grand Villa Spec #8",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 9400,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-153",
    "name": "Luxury Home Bars — Minimalist Matte #9",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 10000,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-154",
    "name": "Luxury Home Bars — Heritage Veneer #10",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 10650,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-155",
    "name": "Luxury Home Bars — Dual-Zone Smart #11",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 11300,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-156",
    "name": "Luxury Home Bars — Voice & App Ready #12",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 11950,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-157",
    "name": "Luxury Home Bars — Custom Width 2.4m #13",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 12600,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-158",
    "name": "Luxury Home Bars — Custom Width 3.2m #14",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 13200,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-159",
    "name": "Luxury Home Bars — Full Island Layout #15",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 13850,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-160",
    "name": "Luxury Home Bars — Turnkey Export Pack #16",
    "category": "Luxury Home Bars",
    "subCategory": "Storage & Bars",
    "priceUsd": 14500,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home bars (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-161",
    "name": "Smart Electric Sofas — Essential Edition #1",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 3950,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-162",
    "name": "Smart Electric Sofas — Signature Series #2",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 4450,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-163",
    "name": "Smart Electric Sofas — Atelier Pro #3",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 4950,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-164",
    "name": "Smart Electric Sofas — Architectural Line #4",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 5450,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-165",
    "name": "Smart Electric Sofas — Bespoke Foshan Spec #5",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 5950,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-166",
    "name": "Smart Electric Sofas — Executive Suite #6",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 6450,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-167",
    "name": "Smart Electric Sofas — Pavilion Edition #7",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 6950,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-168",
    "name": "Smart Electric Sofas — Grand Villa Spec #8",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 7450,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-169",
    "name": "Smart Electric Sofas — Minimalist Matte #9",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 7950,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-170",
    "name": "Smart Electric Sofas — Heritage Veneer #10",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 8450,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-171",
    "name": "Smart Electric Sofas — Dual-Zone Smart #11",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 9000,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-172",
    "name": "Smart Electric Sofas — Voice & App Ready #12",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 9500,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-173",
    "name": "Smart Electric Sofas — Custom Width 2.4m #13",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 10000,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-174",
    "name": "Smart Electric Sofas — Custom Width 3.2m #14",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 10500,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-175",
    "name": "Smart Electric Sofas — Full Island Layout #15",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 11000,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-176",
    "name": "Smart Electric Sofas — Turnkey Export Pack #16",
    "category": "Smart Electric Sofas",
    "subCategory": "Living Room",
    "priceUsd": 11500,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart electric sofas (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-177",
    "name": "Luxury Living Room Furniture — Essential Edition #1",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 7150,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-178",
    "name": "Luxury Living Room Furniture — Signature Series #2",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 8100,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-179",
    "name": "Luxury Living Room Furniture — Atelier Pro #3",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 9100,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-180",
    "name": "Luxury Living Room Furniture — Architectural Line #4",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 10100,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-181",
    "name": "Luxury Living Room Furniture — Bespoke Foshan Spec #5",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 11100,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-182",
    "name": "Luxury Living Room Furniture — Executive Suite #6",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 12100,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-183",
    "name": "Luxury Living Room Furniture — Pavilion Edition #7",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 13100,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-184",
    "name": "Luxury Living Room Furniture — Grand Villa Spec #8",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 14050,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-185",
    "name": "Luxury Living Room Furniture — Minimalist Matte #9",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 15050,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-186",
    "name": "Luxury Living Room Furniture — Heritage Veneer #10",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 16050,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-187",
    "name": "Luxury Living Room Furniture — Dual-Zone Smart #11",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 17050,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-188",
    "name": "Luxury Living Room Furniture — Voice & App Ready #12",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 18050,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-189",
    "name": "Luxury Living Room Furniture — Custom Width 2.4m #13",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 19050,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-190",
    "name": "Luxury Living Room Furniture — Custom Width 3.2m #14",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 20000,
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-191",
    "name": "Luxury Living Room Furniture — Full Island Layout #15",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 21000,
    "images": [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-192",
    "name": "Luxury Living Room Furniture — Turnkey Export Pack #16",
    "category": "Luxury Living Room Furniture",
    "subCategory": "Living Room",
    "priceUsd": 22000,
    "images": [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury living room furniture (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-193",
    "name": "Smart Coffee Tables — Essential Edition #1",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 1300,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-194",
    "name": "Smart Coffee Tables — Signature Series #2",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 1500,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-195",
    "name": "Smart Coffee Tables — Atelier Pro #3",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 1650,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-196",
    "name": "Smart Coffee Tables — Architectural Line #4",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 1850,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-197",
    "name": "Smart Coffee Tables — Bespoke Foshan Spec #5",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2000,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-198",
    "name": "Smart Coffee Tables — Executive Suite #6",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2150,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-199",
    "name": "Smart Coffee Tables — Pavilion Edition #7",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2350,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-200",
    "name": "Smart Coffee Tables — Grand Villa Spec #8",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2500,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-201",
    "name": "Smart Coffee Tables — Minimalist Matte #9",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2700,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-202",
    "name": "Smart Coffee Tables — Heritage Veneer #10",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 2850,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-203",
    "name": "Smart Coffee Tables — Dual-Zone Smart #11",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3050,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-204",
    "name": "Smart Coffee Tables — Voice & App Ready #12",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3200,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-205",
    "name": "Smart Coffee Tables — Custom Width 2.4m #13",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3400,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-206",
    "name": "Smart Coffee Tables — Custom Width 3.2m #14",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3550,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-207",
    "name": "Smart Coffee Tables — Full Island Layout #15",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3750,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-208",
    "name": "Smart Coffee Tables — Turnkey Export Pack #16",
    "category": "Smart Coffee Tables",
    "subCategory": "Smart Furniture",
    "priceUsd": 3900,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart coffee tables (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-209",
    "name": "Luxury Smart Bedrooms — Essential Edition #1",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 7550,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-210",
    "name": "Luxury Smart Bedrooms — Signature Series #2",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 8450,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-211",
    "name": "Luxury Smart Bedrooms — Atelier Pro #3",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 9350,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-212",
    "name": "Luxury Smart Bedrooms — Architectural Line #4",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 10250,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-213",
    "name": "Luxury Smart Bedrooms — Bespoke Foshan Spec #5",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 11150,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-214",
    "name": "Luxury Smart Bedrooms — Executive Suite #6",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 12050,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-215",
    "name": "Luxury Smart Bedrooms — Pavilion Edition #7",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 12950,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-216",
    "name": "Luxury Smart Bedrooms — Grand Villa Spec #8",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 13850,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-217",
    "name": "Luxury Smart Bedrooms — Minimalist Matte #9",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 14750,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-218",
    "name": "Luxury Smart Bedrooms — Heritage Veneer #10",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 15650,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-219",
    "name": "Luxury Smart Bedrooms — Dual-Zone Smart #11",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 16500,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-220",
    "name": "Luxury Smart Bedrooms — Voice & App Ready #12",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 17400,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-221",
    "name": "Luxury Smart Bedrooms — Custom Width 2.4m #13",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 18300,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-222",
    "name": "Luxury Smart Bedrooms — Custom Width 3.2m #14",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 19200,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-223",
    "name": "Luxury Smart Bedrooms — Full Island Layout #15",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 20100,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-224",
    "name": "Luxury Smart Bedrooms — Turnkey Export Pack #16",
    "category": "Luxury Smart Bedrooms",
    "subCategory": "Bedroom",
    "priceUsd": 21000,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury smart bedrooms (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-225",
    "name": "Adjustable Smart Beds — Essential Edition #1",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 2950,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-226",
    "name": "Adjustable Smart Beds — Signature Series #2",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 3350,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-227",
    "name": "Adjustable Smart Beds — Atelier Pro #3",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 3700,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-228",
    "name": "Adjustable Smart Beds — Architectural Line #4",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 4100,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-229",
    "name": "Adjustable Smart Beds — Bespoke Foshan Spec #5",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 4500,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-230",
    "name": "Adjustable Smart Beds — Executive Suite #6",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 4900,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-231",
    "name": "Adjustable Smart Beds — Pavilion Edition #7",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 5300,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-232",
    "name": "Adjustable Smart Beds — Grand Villa Spec #8",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 5650,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-233",
    "name": "Adjustable Smart Beds — Minimalist Matte #9",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 6050,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-234",
    "name": "Adjustable Smart Beds — Heritage Veneer #10",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 6450,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-235",
    "name": "Adjustable Smart Beds — Dual-Zone Smart #11",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 6850,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-236",
    "name": "Adjustable Smart Beds — Voice & App Ready #12",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 7250,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-237",
    "name": "Adjustable Smart Beds — Custom Width 2.4m #13",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 7650,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-238",
    "name": "Adjustable Smart Beds — Custom Width 3.2m #14",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 8000,
    "images": [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-239",
    "name": "Adjustable Smart Beds — Full Island Layout #15",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 8400,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-240",
    "name": "Adjustable Smart Beds — Turnkey Export Pack #16",
    "category": "Adjustable Smart Beds",
    "subCategory": "Bedroom",
    "priceUsd": 8800,
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for adjustable smart beds (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-241",
    "name": "Luxury Dining Room Furniture — Essential Edition #1",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 5300,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-242",
    "name": "Luxury Dining Room Furniture — Signature Series #2",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 6000,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-243",
    "name": "Luxury Dining Room Furniture — Atelier Pro #3",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 6700,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-244",
    "name": "Luxury Dining Room Furniture — Architectural Line #4",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 7450,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-245",
    "name": "Luxury Dining Room Furniture — Bespoke Foshan Spec #5",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 8150,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-246",
    "name": "Luxury Dining Room Furniture — Executive Suite #6",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 8850,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-247",
    "name": "Luxury Dining Room Furniture — Pavilion Edition #7",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 9550,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-248",
    "name": "Luxury Dining Room Furniture — Grand Villa Spec #8",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 10300,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-249",
    "name": "Luxury Dining Room Furniture — Minimalist Matte #9",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 11000,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-250",
    "name": "Luxury Dining Room Furniture — Heritage Veneer #10",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 11700,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-251",
    "name": "Luxury Dining Room Furniture — Dual-Zone Smart #11",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 12450,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-252",
    "name": "Luxury Dining Room Furniture — Voice & App Ready #12",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 13150,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-253",
    "name": "Luxury Dining Room Furniture — Custom Width 2.4m #13",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 13850,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-254",
    "name": "Luxury Dining Room Furniture — Custom Width 3.2m #14",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 14550,
    "images": [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-255",
    "name": "Luxury Dining Room Furniture — Full Island Layout #15",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 15300,
    "images": [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-256",
    "name": "Luxury Dining Room Furniture — Turnkey Export Pack #16",
    "category": "Luxury Dining Room Furniture",
    "subCategory": "Dining",
    "priceUsd": 16000,
    "images": [
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury dining room furniture (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-257",
    "name": "Motorised TV Cabinets — Essential Edition #1",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2100,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-258",
    "name": "Motorised TV Cabinets — Signature Series #2",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2400,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-259",
    "name": "Motorised TV Cabinets — Atelier Pro #3",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2650,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-260",
    "name": "Motorised TV Cabinets — Architectural Line #4",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 2950,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-261",
    "name": "Motorised TV Cabinets — Bespoke Foshan Spec #5",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3200,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-262",
    "name": "Motorised TV Cabinets — Executive Suite #6",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-263",
    "name": "Motorised TV Cabinets — Pavilion Edition #7",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 3750,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-264",
    "name": "Motorised TV Cabinets — Grand Villa Spec #8",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 4000,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-265",
    "name": "Motorised TV Cabinets — Minimalist Matte #9",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 4300,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-266",
    "name": "Motorised TV Cabinets — Heritage Veneer #10",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 4550,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-267",
    "name": "Motorised TV Cabinets — Dual-Zone Smart #11",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 4850,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-268",
    "name": "Motorised TV Cabinets — Voice & App Ready #12",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 5100,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-269",
    "name": "Motorised TV Cabinets — Custom Width 2.4m #13",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 5400,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-270",
    "name": "Motorised TV Cabinets — Custom Width 3.2m #14",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 5650,
    "images": [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-271",
    "name": "Motorised TV Cabinets — Full Island Layout #15",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 5950,
    "images": [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-272",
    "name": "Motorised TV Cabinets — Turnkey Export Pack #16",
    "category": "Motorised TV Cabinets",
    "subCategory": "Smart Furniture",
    "priceUsd": 6200,
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for motorised tv cabinets (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-273",
    "name": "Private Home Cinema Rooms — Essential Edition #1",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 17400,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-274",
    "name": "Private Home Cinema Rooms — Signature Series #2",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 19450,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-275",
    "name": "Private Home Cinema Rooms — Atelier Pro #3",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 21500,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-276",
    "name": "Private Home Cinema Rooms — Architectural Line #4",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 23500,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-277",
    "name": "Private Home Cinema Rooms — Bespoke Foshan Spec #5",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 25550,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-278",
    "name": "Private Home Cinema Rooms — Executive Suite #6",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 27600,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-279",
    "name": "Private Home Cinema Rooms — Pavilion Edition #7",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 29650,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-280",
    "name": "Private Home Cinema Rooms — Grand Villa Spec #8",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 31700,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-281",
    "name": "Private Home Cinema Rooms — Minimalist Matte #9",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 33700,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-282",
    "name": "Private Home Cinema Rooms — Heritage Veneer #10",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 35750,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-283",
    "name": "Private Home Cinema Rooms — Dual-Zone Smart #11",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 37800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-284",
    "name": "Private Home Cinema Rooms — Voice & App Ready #12",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 39850,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-285",
    "name": "Private Home Cinema Rooms — Custom Width 2.4m #13",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 41900,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-286",
    "name": "Private Home Cinema Rooms — Custom Width 3.2m #14",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 43900,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-287",
    "name": "Private Home Cinema Rooms — Full Island Layout #15",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 45950,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-288",
    "name": "Private Home Cinema Rooms — Turnkey Export Pack #16",
    "category": "Private Home Cinema Rooms",
    "subCategory": "Smart Home",
    "priceUsd": 48000,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for private home cinema rooms (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-289",
    "name": "Luxury Home Office Furniture — Essential Edition #1",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-290",
    "name": "Luxury Home Office Furniture — Signature Series #2",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 4000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-291",
    "name": "Luxury Home Office Furniture — Atelier Pro #3",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 4500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-292",
    "name": "Luxury Home Office Furniture — Architectural Line #4",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 5000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-293",
    "name": "Luxury Home Office Furniture — Bespoke Foshan Spec #5",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 5500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-294",
    "name": "Luxury Home Office Furniture — Executive Suite #6",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 6000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-295",
    "name": "Luxury Home Office Furniture — Pavilion Edition #7",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 6500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-296",
    "name": "Luxury Home Office Furniture — Grand Villa Spec #8",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 7000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-297",
    "name": "Luxury Home Office Furniture — Minimalist Matte #9",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 7500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-298",
    "name": "Luxury Home Office Furniture — Heritage Veneer #10",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 8000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-299",
    "name": "Luxury Home Office Furniture — Dual-Zone Smart #11",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 8500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-300",
    "name": "Luxury Home Office Furniture — Voice & App Ready #12",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 9000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-301",
    "name": "Luxury Home Office Furniture — Custom Width 2.4m #13",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 9500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-302",
    "name": "Luxury Home Office Furniture — Custom Width 3.2m #14",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 10000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-303",
    "name": "Luxury Home Office Furniture — Full Island Layout #15",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 10500,
    "images": [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-304",
    "name": "Luxury Home Office Furniture — Turnkey Export Pack #16",
    "category": "Luxury Home Office Furniture",
    "subCategory": "Office & Study",
    "priceUsd": 11000,
    "images": [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury home office furniture (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-305",
    "name": "Smart Storage Systems — Essential Edition #1",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 2300,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-306",
    "name": "Smart Storage Systems — Signature Series #2",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 2600,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-307",
    "name": "Smart Storage Systems — Atelier Pro #3",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 2900,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-308",
    "name": "Smart Storage Systems — Architectural Line #4",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 3200,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-309",
    "name": "Smart Storage Systems — Bespoke Foshan Spec #5",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 3500,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-310",
    "name": "Smart Storage Systems — Executive Suite #6",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 3800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-311",
    "name": "Smart Storage Systems — Pavilion Edition #7",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 4100,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-312",
    "name": "Smart Storage Systems — Grand Villa Spec #8",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 4400,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-313",
    "name": "Smart Storage Systems — Minimalist Matte #9",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 4700,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-314",
    "name": "Smart Storage Systems — Heritage Veneer #10",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 5000,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-315",
    "name": "Smart Storage Systems — Dual-Zone Smart #11",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 5300,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-316",
    "name": "Smart Storage Systems — Voice & App Ready #12",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 5600,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-317",
    "name": "Smart Storage Systems — Custom Width 2.4m #13",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 5900,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-318",
    "name": "Smart Storage Systems — Custom Width 3.2m #14",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 6200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-319",
    "name": "Smart Storage Systems — Full Island Layout #15",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 6500,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-320",
    "name": "Smart Storage Systems — Turnkey Export Pack #16",
    "category": "Smart Storage Systems",
    "subCategory": "Storage & Bars",
    "priceUsd": 6800,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart storage systems (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-321",
    "name": "Luxury Staircase Storage — Essential Edition #1",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 4250,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-322",
    "name": "Luxury Staircase Storage — Signature Series #2",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 4800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-323",
    "name": "Luxury Staircase Storage — Atelier Pro #3",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 5350,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-324",
    "name": "Luxury Staircase Storage — Architectural Line #4",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 5900,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-325",
    "name": "Luxury Staircase Storage — Bespoke Foshan Spec #5",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 6450,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-326",
    "name": "Luxury Staircase Storage — Executive Suite #6",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 7000,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-327",
    "name": "Luxury Staircase Storage — Pavilion Edition #7",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 7550,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-328",
    "name": "Luxury Staircase Storage — Grand Villa Spec #8",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 8100,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-329",
    "name": "Luxury Staircase Storage — Minimalist Matte #9",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 8650,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-330",
    "name": "Luxury Staircase Storage — Heritage Veneer #10",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 9200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-331",
    "name": "Luxury Staircase Storage — Dual-Zone Smart #11",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 9750,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-332",
    "name": "Luxury Staircase Storage — Voice & App Ready #12",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 10300,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-333",
    "name": "Luxury Staircase Storage — Custom Width 2.4m #13",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 10850,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-334",
    "name": "Luxury Staircase Storage — Custom Width 3.2m #14",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 11400,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-335",
    "name": "Luxury Staircase Storage — Full Island Layout #15",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 11950,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-336",
    "name": "Luxury Staircase Storage — Turnkey Export Pack #16",
    "category": "Luxury Staircase Storage",
    "subCategory": "Storage & Bars",
    "priceUsd": 12500,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for luxury staircase storage (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-337",
    "name": "Smart Lighting Systems — Essential Edition #1",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 2150,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-338",
    "name": "Smart Lighting Systems — Signature Series #2",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 2500,
    "images": [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-339",
    "name": "Smart Lighting Systems — Atelier Pro #3",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 2850,
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-340",
    "name": "Smart Lighting Systems — Architectural Line #4",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 3200,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-341",
    "name": "Smart Lighting Systems — Bespoke Foshan Spec #5",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 3550,
    "images": [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-342",
    "name": "Smart Lighting Systems — Executive Suite #6",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 3950,
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-343",
    "name": "Smart Lighting Systems — Pavilion Edition #7",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 4300,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-344",
    "name": "Smart Lighting Systems — Grand Villa Spec #8",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 4650,
    "images": [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-345",
    "name": "Smart Lighting Systems — Minimalist Matte #9",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 5000,
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-346",
    "name": "Smart Lighting Systems — Heritage Veneer #10",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 5350,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-347",
    "name": "Smart Lighting Systems — Dual-Zone Smart #11",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 5700,
    "images": [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-348",
    "name": "Smart Lighting Systems — Voice & App Ready #12",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 6050,
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-349",
    "name": "Smart Lighting Systems — Custom Width 2.4m #13",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 6450,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-350",
    "name": "Smart Lighting Systems — Custom Width 3.2m #14",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 6800,
    "images": [
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-351",
    "name": "Smart Lighting Systems — Full Island Layout #15",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 7150,
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-352",
    "name": "Smart Lighting Systems — Turnkey Export Pack #16",
    "category": "Smart Lighting Systems",
    "subCategory": "Smart Home",
    "priceUsd": 7500,
    "images": [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart lighting systems (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-353",
    "name": "Automated Curtains and Blinds — Essential Edition #1",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 1450,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-354",
    "name": "Automated Curtains and Blinds — Signature Series #2",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 1650,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-355",
    "name": "Automated Curtains and Blinds — Atelier Pro #3",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 1850,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-356",
    "name": "Automated Curtains and Blinds — Architectural Line #4",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 2100,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-357",
    "name": "Automated Curtains and Blinds — Bespoke Foshan Spec #5",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 2300,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-358",
    "name": "Automated Curtains and Blinds — Executive Suite #6",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 2500,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-359",
    "name": "Automated Curtains and Blinds — Pavilion Edition #7",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 2700,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-360",
    "name": "Automated Curtains and Blinds — Grand Villa Spec #8",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 2900,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-361",
    "name": "Automated Curtains and Blinds — Minimalist Matte #9",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 3150,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-362",
    "name": "Automated Curtains and Blinds — Heritage Veneer #10",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 3350,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-363",
    "name": "Automated Curtains and Blinds — Dual-Zone Smart #11",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 3550,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-364",
    "name": "Automated Curtains and Blinds — Voice & App Ready #12",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 3750,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-365",
    "name": "Automated Curtains and Blinds — Custom Width 2.4m #13",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 3950,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-366",
    "name": "Automated Curtains and Blinds — Custom Width 3.2m #14",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 4200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-367",
    "name": "Automated Curtains and Blinds — Full Island Layout #15",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 4400,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-368",
    "name": "Automated Curtains and Blinds — Turnkey Export Pack #16",
    "category": "Automated Curtains and Blinds",
    "subCategory": "Smart Home",
    "priceUsd": 4600,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for automated curtains and blinds (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-369",
    "name": "Smart Home Automation Systems — Essential Edition #1",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 6900,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-370",
    "name": "Smart Home Automation Systems — Signature Series #2",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 8150,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-371",
    "name": "Smart Home Automation Systems — Atelier Pro #3",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 9450,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-372",
    "name": "Smart Home Automation Systems — Architectural Line #4",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 10700,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-373",
    "name": "Smart Home Automation Systems — Bespoke Foshan Spec #5",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 12000,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-374",
    "name": "Smart Home Automation Systems — Executive Suite #6",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 13250,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-375",
    "name": "Smart Home Automation Systems — Pavilion Edition #7",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 14550,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-376",
    "name": "Smart Home Automation Systems — Grand Villa Spec #8",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 15800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-377",
    "name": "Smart Home Automation Systems — Minimalist Matte #9",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 17100,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-378",
    "name": "Smart Home Automation Systems — Heritage Veneer #10",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 18350,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-379",
    "name": "Smart Home Automation Systems — Dual-Zone Smart #11",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 19650,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-380",
    "name": "Smart Home Automation Systems — Voice & App Ready #12",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 20900,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-381",
    "name": "Smart Home Automation Systems — Custom Width 2.4m #13",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 22200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-382",
    "name": "Smart Home Automation Systems — Custom Width 3.2m #14",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 23450,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-383",
    "name": "Smart Home Automation Systems — Full Island Layout #15",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 24750,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-384",
    "name": "Smart Home Automation Systems — Turnkey Export Pack #16",
    "category": "Smart Home Automation Systems",
    "subCategory": "Smart Home",
    "priceUsd": 26000,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for smart home automation systems (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "25-40 days",
    "moq": "1 unit",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-385",
    "name": "Complete Luxury Villa Furnishing — Essential Edition #1",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 54050,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (essential edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-386",
    "name": "Complete Luxury Villa Furnishing — Signature Series #2",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 60100,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (signature series). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-387",
    "name": "Complete Luxury Villa Furnishing — Atelier Pro #3",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 66200,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (atelier pro). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-388",
    "name": "Complete Luxury Villa Furnishing — Architectural Line #4",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 72250,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (architectural line). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-389",
    "name": "Complete Luxury Villa Furnishing — Bespoke Foshan Spec #5",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 78300,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (bespoke foshan spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-390",
    "name": "Complete Luxury Villa Furnishing — Executive Suite #6",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 84350,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (executive suite). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-391",
    "name": "Complete Luxury Villa Furnishing — Pavilion Edition #7",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 90450,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (pavilion edition). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-392",
    "name": "Complete Luxury Villa Furnishing — Grand Villa Spec #8",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 96500,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (grand villa spec). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-393",
    "name": "Complete Luxury Villa Furnishing — Minimalist Matte #9",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 102550,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (minimalist matte). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-394",
    "name": "Complete Luxury Villa Furnishing — Heritage Veneer #10",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 108600,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (heritage veneer). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-395",
    "name": "Complete Luxury Villa Furnishing — Dual-Zone Smart #11",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 114700,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (dual-zone smart). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-396",
    "name": "Complete Luxury Villa Furnishing — Voice & App Ready #12",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 120750,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (voice & app ready). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-397",
    "name": "Complete Luxury Villa Furnishing — Custom Width 2.4m #13",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 126800,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (custom width 2.4m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-398",
    "name": "Complete Luxury Villa Furnishing — Custom Width 3.2m #14",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 132850,
    "images": [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (custom width 3.2m). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-399",
    "name": "Complete Luxury Villa Furnishing — Full Island Layout #15",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 138950,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (full island layout). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  },
  {
    "id": "ffh-400",
    "name": "Complete Luxury Villa Furnishing — Turnkey Export Pack #16",
    "category": "Complete Luxury Villa Furnishing",
    "subCategory": "Packages",
    "priceUsd": 145000,
    "images": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    ],
    "colours": [
      "Warm Ivory",
      "Smoked Walnut",
      "Matte Obsidian"
    ],
    "description": "Direct Foshan factory sourcing for complete luxury villa furnishing (turnkey export pack). Indicative FOB/wholesale USD pricing; final quote includes crating & freight.",
    "leadTime": "45-65 days",
    "moq": "1 villa set",
    "isSample": false,
    "available": true,
    "inStock": true
  }
];
