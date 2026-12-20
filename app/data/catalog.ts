export type CatalogGroup =
  | "smart-furniture"
  | "container-packages"
  | "living-room-furniture"
  | "bedroom-furniture"
  | "dining-room-furniture"
  | "luxury-kitchen-cabinets"
  | "smart-home-furniture"
  | "walk-in-closets"
  | "bathroom-vanities"
  | "home-office-furniture"
  | "luxury-home-decor";

export type LuxuryPriceTier = 9000 | 20000 | 35000;

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  group: CatalogGroup;
  priceUsd?: LuxuryPriceTier;
}

export interface LuxuryCategorySpec {
  id: string;
  category: string;
  group: CatalogGroup;
  prefix: string;
  styles: string[];
  pieces: string[];
}

const PRICE_TIERS: LuxuryPriceTier[] = [9000, 20000, 35000];

export const LUXURY_CATEGORY_SPECS: LuxuryCategorySpec[] = [
  {
    id: "living-room",
    category: "Living Room Furniture",
    group: "living-room-furniture",
    prefix: "liv",
    styles: ["Milanese", "Como", "Verona", "Venetian", "Foshan Reserve"],
    pieces: [
      "Curved Boucle Sofa",
      "Saddle Leather Sectional",
      "Travertine Lounge Set",
      "Onyx Media Suite",
      "Fluted Walnut Sofa",
      "Atelier Loveseat Pair",
      "Sculpted Chaise Lounge",
      "Grand Salon Modular",
      "Velvet Pit Sofa",
      "Architectural Daybed",
    ],
  },
  {
    id: "bedroom",
    category: "Bedroom Furniture",
    group: "bedroom-furniture",
    prefix: "bed",
    styles: ["Obsidian", "Milano", "Bellagio", "Siena", "Imperial"],
    pieces: [
      "Velvet King Canopy",
      "Walnut Wing Bed",
      "Leather Panel Suite",
      "Floating Platform Bed",
      "Sculpted Boucle Bed",
      "Master Suite Ensemble",
      "Low-Profile Silk Bed",
      "Architectural Headboard Set",
      "Penthouse Bed & Bench",
      "Reserve Poster Bed",
    ],
  },
  {
    id: "dining-room",
    category: "Dining Room Furniture",
    group: "dining-room-furniture",
    prefix: "din",
    styles: ["Calacatta", "Carrara", "Nero Marquina", "Travertine", "Palazzo"],
    pieces: [
      "Marble 8-Seater Table",
      "Sintered Stone Banquet",
      "Onyx Dining Set",
      "Sculpted Pedestal Table",
      "Couture Chair Dining Set",
      "Extended Villa Table",
      "Fluted Glass Dining Suite",
      "Brass Inlay Banquet",
      "Gallery Dining Collection",
      "Grand Estate Table",
    ],
  },
  {
    id: "kitchen-cabinets",
    category: "Luxury Kitchen Cabinets",
    group: "luxury-kitchen-cabinets",
    prefix: "kit",
    styles: ["Modena", "Brera", "Smoked Oak", "Matte Lacquer", "Atelier"],
    pieces: [
      "Handleless Island System",
      "Waterfall Stone Kitchen",
      "Tall Pantry Wall",
      "Pocket-Door Chef Suite",
      "Brushed Brass Kitchen",
      "Fluted Veneer Cabinetry",
      "Wine Wall Kitchen Set",
      "Minimalist Peninsula Suite",
      "Double Island Kitchen",
      "Estate Culinary System",
    ],
  },
  {
    id: "smart-home",
    category: "Smart Home Furniture",
    group: "smart-home-furniture",
    prefix: "smh",
    styles: ["Aether", "Volt", "Aura", "Nexus", "Chronos"],
    pieces: [
      "Motorized Cloud Sofa",
      "Voice-Lift Bed Frame",
      "AI Recliner Lounge",
      "Auto-Tilt Media Console",
      "Biometric Safe Credenza",
      "Climate Smart Suite",
      "Wireless Desk System",
      "Cinema Row Seating",
      "App-Synced Vanity",
      "Command Lounge Bundle",
    ],
  },
  {
    id: "walk-in-closets",
    category: "Walk-In Closets",
    group: "walk-in-closets",
    prefix: "clt",
    styles: ["Boutique", "Showroom", "Vogue", "Lumiere", "Sovereign"],
    pieces: [
      "Bronze Glass Wardrobe",
      "Center Island Dressing",
      "LED Jewelry System",
      "L-Shape Walnut Closet",
      "Watch Winder Cabinet",
      "Motorized Valet Suite",
      "Tinted Mirror Dressing",
      "Full-Wall Closet System",
      "Atelier Shoe Gallery",
      "Penthouse Dressing Room",
    ],
  },
  {
    id: "bathroom-vanities",
    category: "Bathroom Vanities",
    group: "bathroom-vanities",
    prefix: "van",
    styles: ["Spa", "Thermal", "Monolith", "Riva", "Amalfi"],
    pieces: [
      "Floating Marble Vanity",
      "Onyx Double Sink Set",
      "Stone Tub & Vanity",
      "Fluted Glass Console",
      "Backlit Mirror Vanity",
      "Sculpted Basin Suite",
      "Brushed Gold Vanity",
      "Travertine Spa Counter",
      "Corner Suite Vanity",
      "Master Bath Ensemble",
    ],
  },
  {
    id: "home-office",
    category: "Home Office Furniture",
    group: "home-office-furniture",
    prefix: "off",
    styles: ["Executive", "Boardroom", "Atelier", "Monarch", "Vanguard"],
    pieces: [
      "Curved Veneer Desk",
      "Leather Inlay Suite",
      "Acoustic Wall Office",
      "Motorized Sit-Stand Desk",
      "Library Credenza Set",
      "Founder Corner Desk",
      "Conference Study Suite",
      "Marble Top Desk Set",
      "Private Lounge Office",
      "Chairman Office Pack",
    ],
  },
  {
    id: "home-decor",
    category: "Luxury Home Decor",
    group: "luxury-home-decor",
    prefix: "dec",
    styles: ["Gallery", "Solstice", "Sculpta", "Vermeil", "Maison"],
    pieces: [
      "Chandelier & Plinth Set",
      "Bronze Sculpture Trio",
      "Silk Rug Collection",
      "Curated Art Wall Set",
      "Travertine Vessel Pair",
      "Architectural Mirrors",
      "Brass Sconce Suite",
      "Foyer Statement Pack",
      "Collector Object Set",
      "Turnkey Styling Kit",
    ],
  },
];

export function buildLuxuryCatalog(): CatalogItem[] {
  const items: CatalogItem[] = [];

  for (const spec of LUXURY_CATEGORY_SPECS) {
    for (let i = 0; i < 50; i++) {
      const style = spec.styles[i % spec.styles.length];
      const piece = spec.pieces[Math.floor(i / spec.styles.length) % spec.pieces.length];
      const edition = i >= spec.styles.length * spec.pieces.length ? ` Edition ${Math.floor(i / 50) + 1}` : "";
      const priceUsd = PRICE_TIERS[i % PRICE_TIERS.length];

      items.push({
        id: `${spec.prefix}-${String(i + 1).padStart(2, "0")}`,
        name: `${style} ${piece}${edition}`.trim(),
        category: spec.category,
        group: spec.group,
        priceUsd,
      });
    }
  }

  return items;
}

export const LUXURY_CATALOG: CatalogItem[] = buildLuxuryCatalog();

const SMART_NAMES = [
  "Motorized Cloud Sofa",
  "Voice-Controlled Sectional",
  "Smart Lift Coffee Table",
  "AI Massage Recliner",
  "Wireless Charging Bed Frame",
  "Auto-Adjusting Ergonomic Desk",
  "Smart Mirror Vanity",
  "Motion-Sensor Wardrobe",
  "Climate-Controlled Mattress",
  "Automated Dining Table",
  "Smart Bookshelf Lighting",
  "Motorized TV Console",
  "App-Controlled Bar Stools",
  "Smart Shoe Cabinet",
  "Heated Spa Loveseat",
  "Acoustic Pod Chair",
  "Smart Nursery Crib",
  "Biometric Nightstand",
  "Solar Patio Lounger",
  "Smart Wine Credenza",
  "Foldable Smart Desk",
  "LED Floating Bed",
  "Smart Kitchen Island",
  "Auto-Tilt Reading Chair",
  "Humidity-Control Sideboard",
  "Smart Entryway Bench",
  "Motorized Drafting Table",
  "Ambient Gaming Desk",
  "Smart Tea Table",
  "App-Synced Daybed",
  "Infrared Sauna Chair",
  "Smart Media Wall Unit",
  "Auto-Reclining Theater Row",
  "Smart Pet Lounge",
  "Touch-Dimming Console",
  "Smart Hallway Locker",
  "Modular Smart Ottoman",
  "Smart Dressing Stool",
  "Automated Linen Chest",
  "Smart Balcony Set",
  "Voice-Lift Standing Desk",
  "Smart Study Hutch",
  "Cushioned Smart Bench",
  "Smart Corner Sofa",
  "Integrated Sound Sofa",
  "Smart Cabinet Safe",
  "Auto-Closing Pantry Rack",
  "Smart Loft Bunk",
  "Adaptive Lounge Chair",
  "Smart Executive Suite",
];

const PACKAGE_NAMES = [
  "20ft Studio Apartment Pack",
  "20ft Compact Villa Bundle",
  "40ft HC Full Home Set",
  "40ft HC Luxury Duplex Pack",
  "Boutique Hotel Room Kit",
  "Serviced Apartment Bundle",
  "Modern Office Floor Pack",
  "Executive Boardroom Set",
  "Co-Working Hub Package",
  "Cafe & Lounge Starter Kit",
  "Restaurant Dining Bundle",
  "Penthouse Terrace Pack",
  "Townhouse 3-Bed Bundle",
  "Townhouse 4-Bed Bundle",
  "Smart Condo Starter Pack",
  "Showroom Display Bundle",
  "Airbnb Turnkey Kit",
  "Student Residence Pack",
  "Clinic Waiting Room Set",
  "Salon & Spa Interior Pack",
  "Minimalist Living Bundle",
  "Nordic Bedroom Suite",
  "Foshan Direct Sofa Pack",
  "Dining & Buffet Container Kit",
  "Outdoor Resort Patio Pack",
  "Kids Room Complete Bundle",
  "Home Cinema Seating Pack",
  "Executive Study Bundle",
  "Storage & Wardrobe Pack",
  "Kitchen & Island Bundle",
  "Coastal Villa Container Kit",
  "Industrial Loft Pack",
  "Compact Flat 1-Bed Kit",
  "Family Home 5-Bed Pack",
  "VIP Suite Furniture Kit",
  "Reception & Lobby Pack",
  "Conference Hall Bundle",
  "Garden Pavilion Set",
  "Rooftop Bar Container Kit",
  "Fitness Studio Locker Pack",
  "Library & Shelving Bundle",
  "Gallery Display Crate",
  "Event Venue Seating Pack",
  "Modular Office Pod Kit",
  "Smart Lighting + Furniture Pack",
  "Export Crate Bedroom Set",
  "Export Crate Living Set",
  "Wholesale Chair Pallet",
  "Wholesale Table Pallet",
  "Complete Container Turnkey",
];

export function buildCatalog(): CatalogItem[] {
  const smartItems: CatalogItem[] = SMART_NAMES.map((rawName, index) => ({
    id: `smart-${String(index + 1).padStart(2, "0")}`,
    name: rawName.trim(),
    category: "Smart Furniture",
    group: "smart-furniture",
  }));

  const packageItems: CatalogItem[] = PACKAGE_NAMES.map((rawName, index) => ({
    id: `pkg-${String(index + 1).padStart(2, "0")}`,
    name: rawName.trim(),
    category: "Container Packages",
    group: "container-packages",
  }));

  return [...smartItems, ...packageItems, ...LUXURY_CATALOG];
}

export const CATALOG: CatalogItem[] = buildCatalog();