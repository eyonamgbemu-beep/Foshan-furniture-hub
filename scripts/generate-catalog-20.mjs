import fs from "fs";

const CATEGORIES = [
  {
    category: "Kitchen & Wardrobes",
    subCategory: "Luxury Smart Kitchens",
    baseUSD: 4800,
    stepUSD: 360,
    images: ["/catalog/kitchen-marble.jpg", "/catalog/kitchen-blue.jpg", "/catalog/kitchen-steel.jpg"],
    models: [
      "Calacatta Waterfall Island", "Fluted Oak Peninsula", "Matte Graphite Galley", "Brushed Steel Chef Suite",
      "Navy Lacquer Tall Pantry", "Travertine Double Island", "Smoked Walnut U-Shape", "Minimalist Concealed Cooktop",
      "Quartzite Breakfast Bar", "Anodized Alu Modular Set", "Pietra Grey Prep Station", "Warm Linen Shaker Line",
      "Onyx Backlit Countertop", "European Handleless Block", "Sintered Stone Atrium Set", "Copper Trim Island Suite",
      "Espresso Veneer Kitchen", "Glass-Front Beverage Wall", "Monolith Concrete Island", "Foshan Flagship Smart Kitchen"
    ]
  },
  {
    category: "Bedroom",
    subCategory: "Integrated Suites",
    baseUSD: 2600,
    stepUSD: 210,
    images: ["/catalog/bedroom-wardrobe.jpg", "/catalog/closet-glass.jpg"],
    models: [
      "King Marble Headboard Bed", "LED Cove Platform Suite", "Walnut Wingback Canopy", "Nubuck Leather Low Bed",
      "Floating Nightstand Set", "Travertine Accent Bed", "Acoustic Slat Master Bed", "Boucle Upholstered Frame",
      "Charcoal Timber Storage Bed", "Duet Wardrobe Wall Bed", "Amber Glass Bedside Suite", "Architectural Panel Bed",
      "Ivory Linen Resort Bed", "Bronze Trim King Frame", "Modular Loft Bedroom", "Silk Velvet Suite",
      "Hidden Safe Platform Bed", "Nordic Ash Master Set", "Penthouse Suite Bed", "Foshan Signature Bedroom"
    ]
  },
  {
    category: "Living Room",
    subCategory: "Recliners & Sofas",
    baseUSD: 2200,
    stepUSD: 190,
    images: ["/catalog/living-recliner.jpg", "/catalog/cinema-room.jpg"],
    models: [
      "Prescott Power Recliner Set", "Cloud Modular Sectional", "Full-Grain Cognac Sofa", "Curved Boucle Lounge",
      "Theater Row 4-Seat", "Marble Coffee Table Set", "Deep Seat Chaise Sofa", "Suede Media Loveseat",
      "Obsidian Leather Sectional", "Cove-Lit Lounge Suite", "Rotating Barrel Trio", "Executive Reception Sofa",
      "Low-Profile Daybed Set", "Oatmeal Linen Pit Sofa", "Brushed Steel Sofa Frame", "Dual-Motor Cinema Set",
      "Gallery Atrium Sofa", "Camel Saddle Lounge", "Acoustic Wing Sofa", "Foshan Flagship Living"
    ]
  },
  {
    category: "Luxury Interiors",
    subCategory: "Closets, Cellars & Baths",
    baseUSD: 3400,
    stepUSD: 320,
    images: ["/catalog/closet-glass.jpg", "/catalog/bath-smart.jpg", "/catalog/wine-cellar.jpg", "/catalog/villa-ffne.jpg"],
    models: [
      "Glass Walk-In Dressing Room", "Smart Mirror Spa Bath", "Backlit Wine Tasting Room", "Full Villa FF&E Package",
      "Jewelry Island Closet", "Freestanding Stone Tub Suite", "Climate Cedar Cellar", "Penthouse Turnkey Bundle",
      "Smoked Glass Vanity Wall", "Dual Rain Shower Suite", "Tasting Bar & Racking", "Boutique Hotel FF&E Kit",
      "LED Shoe Gallery Wall", "Floating Timber Vanity", "Private Cigar Lounge Set", "Showroom Concept Pack",
      "Mirror Dressing Atrium", "Marble Wetroom System", "Collector Vault Racking", "Foshan Bespoke Interior"
    ]
  }
];

const products = [];
let seq = 1001;

for (const group of CATEGORIES) {
  for (let i = 0; i < 20; i++) {
    const title = group.models[i];
    const priceUSD = group.baseUSD + i * group.stepUSD;
    const wholesalePriceUSD = Math.round(priceUSD * 0.72);
    const promoPriceUSD = i % 3 === 0 ? Math.round(priceUSD * 0.9) : undefined;
    const image = group.images[i % group.images.length];

    products.push({
      id: `ffh-${seq++}`,
      sku: `FFH-${group.category.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(2, "0")}`,
      name: title,
      category: group.category,
      subCategory: group.subCategory,
      priceUSD,
      priceUsd: priceUSD,
      wholesalePriceUSD,
      wholesalePriceUsd: wholesalePriceUSD,
      ...(promoPriceUSD ? { promoPriceUSD, promoPriceUsd: promoPriceUSD } : {}),
      available: true,
      customQuoteOnly: false,
      isSample: false,
      image,
      images: [image],
      materials: ["Foshan Grade-A Finish", "Hardware Soft-Close", "Moisture-Sealed Core"],
      description: `${title} sourced directly from Foshan partner factories with FOB export documentation.`
    });
  }
}

const output = `export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  subCategory: string;
  priceUSD: number;
  priceUsd: number;
  wholesalePriceUSD: number;
  wholesalePriceUsd: number;
  promoPriceUSD?: number;
  promoPriceUsd?: number;
  available: boolean;
  customQuoteOnly: boolean;
  isSample?: boolean;
  image: string;
  images: string[];
  materials: string[];
  description: string;
}

export const CATALOG_PRODUCTS: CatalogProduct[] = ${JSON.stringify(products, null, 2)};
export const INITIAL_PRODUCTS = CATALOG_PRODUCTS;
export default CATALOG_PRODUCTS;
`;

fs.writeFileSync("app/data/catalog-products.ts", output);
console.log(`Generated ${products.length} products (${CATEGORIES.length} categories x 20).`);
