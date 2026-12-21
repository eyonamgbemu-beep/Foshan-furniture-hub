export interface CatalogProduct {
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

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    "id": "ffh-1001",
    "sku": "FFH-KIT-01",
    "name": "Calacatta Waterfall Island",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 4800,
    "priceUsd": 4800,
    "wholesalePriceUSD": 3456,
    "wholesalePriceUsd": 3456,
    "promoPriceUSD": 4320,
    "promoPriceUsd": 4320,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Calacatta Waterfall Island sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1002",
    "sku": "FFH-KIT-02",
    "name": "Fluted Oak Peninsula",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 5160,
    "priceUsd": 5160,
    "wholesalePriceUSD": 3715,
    "wholesalePriceUsd": 3715,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Fluted Oak Peninsula sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1003",
    "sku": "FFH-KIT-03",
    "name": "Matte Graphite Galley",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 5520,
    "priceUsd": 5520,
    "wholesalePriceUSD": 3974,
    "wholesalePriceUsd": 3974,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Matte Graphite Galley sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1004",
    "sku": "FFH-KIT-04",
    "name": "Brushed Steel Chef Suite",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 5880,
    "priceUsd": 5880,
    "wholesalePriceUSD": 4234,
    "wholesalePriceUsd": 4234,
    "promoPriceUSD": 5292,
    "promoPriceUsd": 5292,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Brushed Steel Chef Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1005",
    "sku": "FFH-KIT-05",
    "name": "Navy Lacquer Tall Pantry",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 6240,
    "priceUsd": 6240,
    "wholesalePriceUSD": 4493,
    "wholesalePriceUsd": 4493,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Navy Lacquer Tall Pantry sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1006",
    "sku": "FFH-KIT-06",
    "name": "Travertine Double Island",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 6600,
    "priceUsd": 6600,
    "wholesalePriceUSD": 4752,
    "wholesalePriceUsd": 4752,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Travertine Double Island sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1007",
    "sku": "FFH-KIT-07",
    "name": "Smoked Walnut U-Shape",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 6960,
    "priceUsd": 6960,
    "wholesalePriceUSD": 5011,
    "wholesalePriceUsd": 5011,
    "promoPriceUSD": 6264,
    "promoPriceUsd": 6264,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Smoked Walnut U-Shape sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1008",
    "sku": "FFH-KIT-08",
    "name": "Minimalist Concealed Cooktop",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 7320,
    "priceUsd": 7320,
    "wholesalePriceUSD": 5270,
    "wholesalePriceUsd": 5270,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Minimalist Concealed Cooktop sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1009",
    "sku": "FFH-KIT-09",
    "name": "Quartzite Breakfast Bar",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 7680,
    "priceUsd": 7680,
    "wholesalePriceUSD": 5530,
    "wholesalePriceUsd": 5530,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Quartzite Breakfast Bar sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1010",
    "sku": "FFH-KIT-10",
    "name": "Anodized Alu Modular Set",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 8040,
    "priceUsd": 8040,
    "wholesalePriceUSD": 5789,
    "wholesalePriceUsd": 5789,
    "promoPriceUSD": 7236,
    "promoPriceUsd": 7236,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Anodized Alu Modular Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1011",
    "sku": "FFH-KIT-11",
    "name": "Pietra Grey Prep Station",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 8400,
    "priceUsd": 8400,
    "wholesalePriceUSD": 6048,
    "wholesalePriceUsd": 6048,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Pietra Grey Prep Station sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1012",
    "sku": "FFH-KIT-12",
    "name": "Warm Linen Shaker Line",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 8760,
    "priceUsd": 8760,
    "wholesalePriceUSD": 6307,
    "wholesalePriceUsd": 6307,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Warm Linen Shaker Line sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1013",
    "sku": "FFH-KIT-13",
    "name": "Onyx Backlit Countertop",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 9120,
    "priceUsd": 9120,
    "wholesalePriceUSD": 6566,
    "wholesalePriceUsd": 6566,
    "promoPriceUSD": 8208,
    "promoPriceUsd": 8208,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Onyx Backlit Countertop sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1014",
    "sku": "FFH-KIT-14",
    "name": "European Handleless Block",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 9480,
    "priceUsd": 9480,
    "wholesalePriceUSD": 6826,
    "wholesalePriceUsd": 6826,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "European Handleless Block sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1015",
    "sku": "FFH-KIT-15",
    "name": "Sintered Stone Atrium Set",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 9840,
    "priceUsd": 9840,
    "wholesalePriceUSD": 7085,
    "wholesalePriceUsd": 7085,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Sintered Stone Atrium Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1016",
    "sku": "FFH-KIT-16",
    "name": "Copper Trim Island Suite",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 10200,
    "priceUsd": 10200,
    "wholesalePriceUSD": 7344,
    "wholesalePriceUsd": 7344,
    "promoPriceUSD": 9180,
    "promoPriceUsd": 9180,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Copper Trim Island Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1017",
    "sku": "FFH-KIT-17",
    "name": "Espresso Veneer Kitchen",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 10560,
    "priceUsd": 10560,
    "wholesalePriceUSD": 7603,
    "wholesalePriceUsd": 7603,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Espresso Veneer Kitchen sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1018",
    "sku": "FFH-KIT-18",
    "name": "Glass-Front Beverage Wall",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 10920,
    "priceUsd": 10920,
    "wholesalePriceUSD": 7862,
    "wholesalePriceUsd": 7862,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-steel.jpg",
    "images": [
      "/catalog/kitchen-steel.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Glass-Front Beverage Wall sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1019",
    "sku": "FFH-KIT-19",
    "name": "Monolith Concrete Island",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 11280,
    "priceUsd": 11280,
    "wholesalePriceUSD": 8122,
    "wholesalePriceUsd": 8122,
    "promoPriceUSD": 10152,
    "promoPriceUsd": 10152,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-marble.jpg",
    "images": [
      "/catalog/kitchen-marble.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Monolith Concrete Island sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1020",
    "sku": "FFH-KIT-20",
    "name": "Foshan Flagship Smart Kitchen",
    "category": "Kitchen & Wardrobes",
    "subCategory": "Luxury Smart Kitchens",
    "priceUSD": 11640,
    "priceUsd": 11640,
    "wholesalePriceUSD": 8381,
    "wholesalePriceUsd": 8381,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/kitchen-blue.jpg",
    "images": [
      "/catalog/kitchen-blue.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Foshan Flagship Smart Kitchen sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1021",
    "sku": "FFH-BED-01",
    "name": "King Marble Headboard Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 2600,
    "priceUsd": 2600,
    "wholesalePriceUSD": 1872,
    "wholesalePriceUsd": 1872,
    "promoPriceUSD": 2340,
    "promoPriceUsd": 2340,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "King Marble Headboard Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1022",
    "sku": "FFH-BED-02",
    "name": "LED Cove Platform Suite",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 2810,
    "priceUsd": 2810,
    "wholesalePriceUSD": 2023,
    "wholesalePriceUsd": 2023,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "LED Cove Platform Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1023",
    "sku": "FFH-BED-03",
    "name": "Walnut Wingback Canopy",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 3020,
    "priceUsd": 3020,
    "wholesalePriceUSD": 2174,
    "wholesalePriceUsd": 2174,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Walnut Wingback Canopy sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1024",
    "sku": "FFH-BED-04",
    "name": "Nubuck Leather Low Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 3230,
    "priceUsd": 3230,
    "wholesalePriceUSD": 2326,
    "wholesalePriceUsd": 2326,
    "promoPriceUSD": 2907,
    "promoPriceUsd": 2907,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Nubuck Leather Low Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1025",
    "sku": "FFH-BED-05",
    "name": "Floating Nightstand Set",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 3440,
    "priceUsd": 3440,
    "wholesalePriceUSD": 2477,
    "wholesalePriceUsd": 2477,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Floating Nightstand Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1026",
    "sku": "FFH-BED-06",
    "name": "Travertine Accent Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 3650,
    "priceUsd": 3650,
    "wholesalePriceUSD": 2628,
    "wholesalePriceUsd": 2628,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Travertine Accent Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1027",
    "sku": "FFH-BED-07",
    "name": "Acoustic Slat Master Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 3860,
    "priceUsd": 3860,
    "wholesalePriceUSD": 2779,
    "wholesalePriceUsd": 2779,
    "promoPriceUSD": 3474,
    "promoPriceUsd": 3474,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Acoustic Slat Master Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1028",
    "sku": "FFH-BED-08",
    "name": "Boucle Upholstered Frame",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 4070,
    "priceUsd": 4070,
    "wholesalePriceUSD": 2930,
    "wholesalePriceUsd": 2930,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Boucle Upholstered Frame sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1029",
    "sku": "FFH-BED-09",
    "name": "Charcoal Timber Storage Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 4280,
    "priceUsd": 4280,
    "wholesalePriceUSD": 3082,
    "wholesalePriceUsd": 3082,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Charcoal Timber Storage Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1030",
    "sku": "FFH-BED-10",
    "name": "Duet Wardrobe Wall Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 4490,
    "priceUsd": 4490,
    "wholesalePriceUSD": 3233,
    "wholesalePriceUsd": 3233,
    "promoPriceUSD": 4041,
    "promoPriceUsd": 4041,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Duet Wardrobe Wall Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1031",
    "sku": "FFH-BED-11",
    "name": "Amber Glass Bedside Suite",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 4700,
    "priceUsd": 4700,
    "wholesalePriceUSD": 3384,
    "wholesalePriceUsd": 3384,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Amber Glass Bedside Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1032",
    "sku": "FFH-BED-12",
    "name": "Architectural Panel Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 4910,
    "priceUsd": 4910,
    "wholesalePriceUSD": 3535,
    "wholesalePriceUsd": 3535,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Architectural Panel Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1033",
    "sku": "FFH-BED-13",
    "name": "Ivory Linen Resort Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 5120,
    "priceUsd": 5120,
    "wholesalePriceUSD": 3686,
    "wholesalePriceUsd": 3686,
    "promoPriceUSD": 4608,
    "promoPriceUsd": 4608,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Ivory Linen Resort Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1034",
    "sku": "FFH-BED-14",
    "name": "Bronze Trim King Frame",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 5330,
    "priceUsd": 5330,
    "wholesalePriceUSD": 3838,
    "wholesalePriceUsd": 3838,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Bronze Trim King Frame sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1035",
    "sku": "FFH-BED-15",
    "name": "Modular Loft Bedroom",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 5540,
    "priceUsd": 5540,
    "wholesalePriceUSD": 3989,
    "wholesalePriceUsd": 3989,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Modular Loft Bedroom sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1036",
    "sku": "FFH-BED-16",
    "name": "Silk Velvet Suite",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 5750,
    "priceUsd": 5750,
    "wholesalePriceUSD": 4140,
    "wholesalePriceUsd": 4140,
    "promoPriceUSD": 5175,
    "promoPriceUsd": 5175,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Silk Velvet Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1037",
    "sku": "FFH-BED-17",
    "name": "Hidden Safe Platform Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 5960,
    "priceUsd": 5960,
    "wholesalePriceUSD": 4291,
    "wholesalePriceUsd": 4291,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Hidden Safe Platform Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1038",
    "sku": "FFH-BED-18",
    "name": "Nordic Ash Master Set",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 6170,
    "priceUsd": 6170,
    "wholesalePriceUSD": 4442,
    "wholesalePriceUsd": 4442,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Nordic Ash Master Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1039",
    "sku": "FFH-BED-19",
    "name": "Penthouse Suite Bed",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 6380,
    "priceUsd": 6380,
    "wholesalePriceUSD": 4594,
    "wholesalePriceUsd": 4594,
    "promoPriceUSD": 5742,
    "promoPriceUsd": 5742,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bedroom-wardrobe.jpg",
    "images": [
      "/catalog/bedroom-wardrobe.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Penthouse Suite Bed sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1040",
    "sku": "FFH-BED-20",
    "name": "Foshan Signature Bedroom",
    "category": "Bedroom",
    "subCategory": "Integrated Suites",
    "priceUSD": 6590,
    "priceUsd": 6590,
    "wholesalePriceUSD": 4745,
    "wholesalePriceUsd": 4745,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Foshan Signature Bedroom sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1041",
    "sku": "FFH-LIV-01",
    "name": "Prescott Power Recliner Set",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 2200,
    "priceUsd": 2200,
    "wholesalePriceUSD": 1584,
    "wholesalePriceUsd": 1584,
    "promoPriceUSD": 1980,
    "promoPriceUsd": 1980,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Prescott Power Recliner Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1042",
    "sku": "FFH-LIV-02",
    "name": "Cloud Modular Sectional",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 2390,
    "priceUsd": 2390,
    "wholesalePriceUSD": 1721,
    "wholesalePriceUsd": 1721,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Cloud Modular Sectional sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1043",
    "sku": "FFH-LIV-03",
    "name": "Full-Grain Cognac Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 2580,
    "priceUsd": 2580,
    "wholesalePriceUSD": 1858,
    "wholesalePriceUsd": 1858,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Full-Grain Cognac Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1044",
    "sku": "FFH-LIV-04",
    "name": "Curved Boucle Lounge",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 2770,
    "priceUsd": 2770,
    "wholesalePriceUSD": 1994,
    "wholesalePriceUsd": 1994,
    "promoPriceUSD": 2493,
    "promoPriceUsd": 2493,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Curved Boucle Lounge sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1045",
    "sku": "FFH-LIV-05",
    "name": "Theater Row 4-Seat",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 2960,
    "priceUsd": 2960,
    "wholesalePriceUSD": 2131,
    "wholesalePriceUsd": 2131,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Theater Row 4-Seat sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1046",
    "sku": "FFH-LIV-06",
    "name": "Marble Coffee Table Set",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 3150,
    "priceUsd": 3150,
    "wholesalePriceUSD": 2268,
    "wholesalePriceUsd": 2268,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Marble Coffee Table Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1047",
    "sku": "FFH-LIV-07",
    "name": "Deep Seat Chaise Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 3340,
    "priceUsd": 3340,
    "wholesalePriceUSD": 2405,
    "wholesalePriceUsd": 2405,
    "promoPriceUSD": 3006,
    "promoPriceUsd": 3006,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Deep Seat Chaise Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1048",
    "sku": "FFH-LIV-08",
    "name": "Suede Media Loveseat",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 3530,
    "priceUsd": 3530,
    "wholesalePriceUSD": 2542,
    "wholesalePriceUsd": 2542,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Suede Media Loveseat sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1049",
    "sku": "FFH-LIV-09",
    "name": "Obsidian Leather Sectional",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 3720,
    "priceUsd": 3720,
    "wholesalePriceUSD": 2678,
    "wholesalePriceUsd": 2678,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Obsidian Leather Sectional sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1050",
    "sku": "FFH-LIV-10",
    "name": "Cove-Lit Lounge Suite",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 3910,
    "priceUsd": 3910,
    "wholesalePriceUSD": 2815,
    "wholesalePriceUsd": 2815,
    "promoPriceUSD": 3519,
    "promoPriceUsd": 3519,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Cove-Lit Lounge Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1051",
    "sku": "FFH-LIV-11",
    "name": "Rotating Barrel Trio",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 4100,
    "priceUsd": 4100,
    "wholesalePriceUSD": 2952,
    "wholesalePriceUsd": 2952,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Rotating Barrel Trio sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1052",
    "sku": "FFH-LIV-12",
    "name": "Executive Reception Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 4290,
    "priceUsd": 4290,
    "wholesalePriceUSD": 3089,
    "wholesalePriceUsd": 3089,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Executive Reception Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1053",
    "sku": "FFH-LIV-13",
    "name": "Low-Profile Daybed Set",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 4480,
    "priceUsd": 4480,
    "wholesalePriceUSD": 3226,
    "wholesalePriceUsd": 3226,
    "promoPriceUSD": 4032,
    "promoPriceUsd": 4032,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Low-Profile Daybed Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1054",
    "sku": "FFH-LIV-14",
    "name": "Oatmeal Linen Pit Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 4670,
    "priceUsd": 4670,
    "wholesalePriceUSD": 3362,
    "wholesalePriceUsd": 3362,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Oatmeal Linen Pit Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1055",
    "sku": "FFH-LIV-15",
    "name": "Brushed Steel Sofa Frame",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 4860,
    "priceUsd": 4860,
    "wholesalePriceUSD": 3499,
    "wholesalePriceUsd": 3499,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Brushed Steel Sofa Frame sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1056",
    "sku": "FFH-LIV-16",
    "name": "Dual-Motor Cinema Set",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 5050,
    "priceUsd": 5050,
    "wholesalePriceUSD": 3636,
    "wholesalePriceUsd": 3636,
    "promoPriceUSD": 4545,
    "promoPriceUsd": 4545,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Dual-Motor Cinema Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1057",
    "sku": "FFH-LIV-17",
    "name": "Gallery Atrium Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 5240,
    "priceUsd": 5240,
    "wholesalePriceUSD": 3773,
    "wholesalePriceUsd": 3773,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Gallery Atrium Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1058",
    "sku": "FFH-LIV-18",
    "name": "Camel Saddle Lounge",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 5430,
    "priceUsd": 5430,
    "wholesalePriceUSD": 3910,
    "wholesalePriceUsd": 3910,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Camel Saddle Lounge sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1059",
    "sku": "FFH-LIV-19",
    "name": "Acoustic Wing Sofa",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 5620,
    "priceUsd": 5620,
    "wholesalePriceUSD": 4046,
    "wholesalePriceUsd": 4046,
    "promoPriceUSD": 5058,
    "promoPriceUsd": 5058,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/living-recliner.jpg",
    "images": [
      "/catalog/living-recliner.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Acoustic Wing Sofa sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1060",
    "sku": "FFH-LIV-20",
    "name": "Foshan Flagship Living",
    "category": "Living Room",
    "subCategory": "Recliners & Sofas",
    "priceUSD": 5810,
    "priceUsd": 5810,
    "wholesalePriceUSD": 4183,
    "wholesalePriceUsd": 4183,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/cinema-room.jpg",
    "images": [
      "/catalog/cinema-room.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Foshan Flagship Living sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1061",
    "sku": "FFH-LUX-01",
    "name": "Glass Walk-In Dressing Room",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 3400,
    "priceUsd": 3400,
    "wholesalePriceUSD": 2448,
    "wholesalePriceUsd": 2448,
    "promoPriceUSD": 3060,
    "promoPriceUsd": 3060,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Glass Walk-In Dressing Room sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1062",
    "sku": "FFH-LUX-02",
    "name": "Smart Mirror Spa Bath",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 3720,
    "priceUsd": 3720,
    "wholesalePriceUSD": 2678,
    "wholesalePriceUsd": 2678,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bath-smart.jpg",
    "images": [
      "/catalog/bath-smart.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Smart Mirror Spa Bath sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1063",
    "sku": "FFH-LUX-03",
    "name": "Backlit Wine Tasting Room",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 4040,
    "priceUsd": 4040,
    "wholesalePriceUSD": 2909,
    "wholesalePriceUsd": 2909,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/wine-cellar.jpg",
    "images": [
      "/catalog/wine-cellar.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Backlit Wine Tasting Room sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1064",
    "sku": "FFH-LUX-04",
    "name": "Full Villa FF&E Package",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 4360,
    "priceUsd": 4360,
    "wholesalePriceUSD": 3139,
    "wholesalePriceUsd": 3139,
    "promoPriceUSD": 3924,
    "promoPriceUsd": 3924,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/villa-ffne.jpg",
    "images": [
      "/catalog/villa-ffne.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Full Villa FF&E Package sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1065",
    "sku": "FFH-LUX-05",
    "name": "Jewelry Island Closet",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 4680,
    "priceUsd": 4680,
    "wholesalePriceUSD": 3370,
    "wholesalePriceUsd": 3370,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Jewelry Island Closet sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1066",
    "sku": "FFH-LUX-06",
    "name": "Freestanding Stone Tub Suite",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 5000,
    "priceUsd": 5000,
    "wholesalePriceUSD": 3600,
    "wholesalePriceUsd": 3600,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bath-smart.jpg",
    "images": [
      "/catalog/bath-smart.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Freestanding Stone Tub Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1067",
    "sku": "FFH-LUX-07",
    "name": "Climate Cedar Cellar",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 5320,
    "priceUsd": 5320,
    "wholesalePriceUSD": 3830,
    "wholesalePriceUsd": 3830,
    "promoPriceUSD": 4788,
    "promoPriceUsd": 4788,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/wine-cellar.jpg",
    "images": [
      "/catalog/wine-cellar.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Climate Cedar Cellar sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1068",
    "sku": "FFH-LUX-08",
    "name": "Penthouse Turnkey Bundle",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 5640,
    "priceUsd": 5640,
    "wholesalePriceUSD": 4061,
    "wholesalePriceUsd": 4061,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/villa-ffne.jpg",
    "images": [
      "/catalog/villa-ffne.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Penthouse Turnkey Bundle sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1069",
    "sku": "FFH-LUX-09",
    "name": "Smoked Glass Vanity Wall",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 5960,
    "priceUsd": 5960,
    "wholesalePriceUSD": 4291,
    "wholesalePriceUsd": 4291,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Smoked Glass Vanity Wall sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1070",
    "sku": "FFH-LUX-10",
    "name": "Dual Rain Shower Suite",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 6280,
    "priceUsd": 6280,
    "wholesalePriceUSD": 4522,
    "wholesalePriceUsd": 4522,
    "promoPriceUSD": 5652,
    "promoPriceUsd": 5652,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bath-smart.jpg",
    "images": [
      "/catalog/bath-smart.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Dual Rain Shower Suite sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1071",
    "sku": "FFH-LUX-11",
    "name": "Tasting Bar & Racking",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 6600,
    "priceUsd": 6600,
    "wholesalePriceUSD": 4752,
    "wholesalePriceUsd": 4752,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/wine-cellar.jpg",
    "images": [
      "/catalog/wine-cellar.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Tasting Bar & Racking sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1072",
    "sku": "FFH-LUX-12",
    "name": "Boutique Hotel FF&E Kit",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 6920,
    "priceUsd": 6920,
    "wholesalePriceUSD": 4982,
    "wholesalePriceUsd": 4982,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/villa-ffne.jpg",
    "images": [
      "/catalog/villa-ffne.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Boutique Hotel FF&E Kit sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1073",
    "sku": "FFH-LUX-13",
    "name": "LED Shoe Gallery Wall",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 7240,
    "priceUsd": 7240,
    "wholesalePriceUSD": 5213,
    "wholesalePriceUsd": 5213,
    "promoPriceUSD": 6516,
    "promoPriceUsd": 6516,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "LED Shoe Gallery Wall sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1074",
    "sku": "FFH-LUX-14",
    "name": "Floating Timber Vanity",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 7560,
    "priceUsd": 7560,
    "wholesalePriceUSD": 5443,
    "wholesalePriceUsd": 5443,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bath-smart.jpg",
    "images": [
      "/catalog/bath-smart.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Floating Timber Vanity sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1075",
    "sku": "FFH-LUX-15",
    "name": "Private Cigar Lounge Set",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 7880,
    "priceUsd": 7880,
    "wholesalePriceUSD": 5674,
    "wholesalePriceUsd": 5674,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/wine-cellar.jpg",
    "images": [
      "/catalog/wine-cellar.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Private Cigar Lounge Set sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1076",
    "sku": "FFH-LUX-16",
    "name": "Showroom Concept Pack",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 8200,
    "priceUsd": 8200,
    "wholesalePriceUSD": 5904,
    "wholesalePriceUsd": 5904,
    "promoPriceUSD": 7380,
    "promoPriceUsd": 7380,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/villa-ffne.jpg",
    "images": [
      "/catalog/villa-ffne.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Showroom Concept Pack sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1077",
    "sku": "FFH-LUX-17",
    "name": "Mirror Dressing Atrium",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 8520,
    "priceUsd": 8520,
    "wholesalePriceUSD": 6134,
    "wholesalePriceUsd": 6134,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/closet-glass.jpg",
    "images": [
      "/catalog/closet-glass.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Mirror Dressing Atrium sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1078",
    "sku": "FFH-LUX-18",
    "name": "Marble Wetroom System",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 8840,
    "priceUsd": 8840,
    "wholesalePriceUSD": 6365,
    "wholesalePriceUsd": 6365,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/bath-smart.jpg",
    "images": [
      "/catalog/bath-smart.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Marble Wetroom System sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1079",
    "sku": "FFH-LUX-19",
    "name": "Collector Vault Racking",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 9160,
    "priceUsd": 9160,
    "wholesalePriceUSD": 6595,
    "wholesalePriceUsd": 6595,
    "promoPriceUSD": 8244,
    "promoPriceUsd": 8244,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/wine-cellar.jpg",
    "images": [
      "/catalog/wine-cellar.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Collector Vault Racking sourced directly from Foshan partner factories with FOB export documentation."
  },
  {
    "id": "ffh-1080",
    "sku": "FFH-LUX-20",
    "name": "Foshan Bespoke Interior",
    "category": "Luxury Interiors",
    "subCategory": "Closets, Cellars & Baths",
    "priceUSD": 9480,
    "priceUsd": 9480,
    "wholesalePriceUSD": 6826,
    "wholesalePriceUsd": 6826,
    "available": true,
    "customQuoteOnly": false,
    "isSample": false,
    "image": "/catalog/villa-ffne.jpg",
    "images": [
      "/catalog/villa-ffne.jpg"
    ],
    "materials": [
      "Foshan Grade-A Finish",
      "Hardware Soft-Close",
      "Moisture-Sealed Core"
    ],
    "description": "Foshan Bespoke Interior sourced directly from Foshan partner factories with FOB export documentation."
  }
];
export const INITIAL_PRODUCTS = CATALOG_PRODUCTS;
export default CATALOG_PRODUCTS;
