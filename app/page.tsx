"use client";

import { CATALOG_PRODUCTS } from "./data/catalog-products";
import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  BarChart2,
  X,
  Menu,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Sparkles,
  Package,
  Truck,
  PhoneCall,
  Mail,
  SlidersHorizontal,
  Lock,
  Plus,
  Edit3,
  Trash2,
  Upload,
  FileText,
  ChevronRight,
  MapPin,
  Layers,
  Award,
  Clock,
  HelpCircle,
} from "lucide-react";

const CURRENCIES = {
  USD: { symbol: "$", rate: 1, label: "USD ($)" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
};

const ORDER_STAGES = [
  "Order received",
  "Payment confirmed",
  "Production started",
  "Production completed",
  "Quality inspection",
  "Ready for shipment",
  "Shipped from China",
  "In international transit",
  "Arrived in destination country",
  "Customs clearance",
  "Out for delivery",
  "Delivered",
];

const INITIAL_PRODUCTS = [
  {
    id: "FFH-LR-001",
    name: "Bellagio Modular Sectional Sofa",
    category: "Living Room",
    subCategory: "Luxury sectional sofas",
    collection: "Luxury Sofas",
    priceUSD: 4850,
    promoPriceUSD: 4390,
    wholesalePriceUSD: 3450,
    moq: 1,
    customQuoteOnly: false,
    available: true,
    leadTime: "25–35 business days (indicative)",
    supplierRef: "FSN-LR-882",
    factoryCostUSD: 2150,
    shippingEstUSD: 980,
    lastUpdated: "2026-12-01",
    colours: ["Warm Ivory", "Champagne Beige", "Charcoal Linen"],
    materials: ["Full-grain top leather & bouclé fabric", "Kiln-dried hardwood frame", "High-resilience multi-density foam"],
    dimensions: "340 cm W × 185 cm D × 76 cm H",
    customisation: "Custom length, chaise orientation, upholstery fabric/leather, and leg finish available on request.",
    description:
      "Sample catalogue item: Sculpted low-profile modular sectional designed for contemporary residences, combining deep lounge seating with tailored piping.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "FFH-DN-002",
    name: "Travertine & Nero Dining Table",
    category: "Dining",
    subCategory: "Marble dining tables",
    collection: "Marble Dining Tables",
    priceUSD: 3600,
    promoPriceUSD: null,
    wholesalePriceUSD: 2550,
    moq: 1,
    customQuoteOnly: false,
    available: true,
    leadTime: "20–30 business days (indicative)",
    supplierRef: "FSN-DN-410",
    factoryCostUSD: 1580,
    shippingEstUSD: 850,
    lastUpdated: "2026-12-03",
    colours: ["Roman Travertine", "Brushed Bronze Base", "Matte Black Base"],
    materials: ["Honed natural stone top", "Powder-coated architectural steel pedestal", "Protective matte sealant"],
    dimensions: "240 cm L × 110 cm W × 75 cm H",
    customisation: "Custom tabletop lengths (200 cm–320 cm), stone slab selection, and metal base finishes.",
    description:
      "Sample catalogue item: Architectural dining table pairing a honed natural stone top with twin sculptural pedestals for formal and open-plan dining spaces.",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "FFH-BD-003",
    name: "Aurelia Winged King Platform Bed",
    category: "Bedroom",
    subCategory: "King-size beds",
    collection: "Designer Beds",
    priceUSD: 3290,
    promoPriceUSD: 2980,
    wholesalePriceUSD: 2290,
    moq: 1,
    customQuoteOnly: false,
    available: true,
    leadTime: "20–30 business days (indicative)",
    supplierRef: "FSN-BD-194",
    factoryCostUSD: 1390,
    shippingEstUSD: 760,
    lastUpdated: "2026-12-02",
    colours: ["Champagne Velvet", "Ivory Bouclé", "Warm Taupe"],
    materials: ["Soft-touch upholstery over solid wood frame", "Slatted support base", "Brushed brass accent trim"],
    dimensions: "215 cm W × 228 cm L × 125 cm H (King)",
    customisation: "Available in King, Super King, and custom headboard heights with optional storage base.",
    description:
      "Sample catalogue item: Generously proportioned upholstered platform bed featuring a wrap-around headboard and quiet luxury detailing.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "FFH-LT-004",
    name: "Solstice Tiered Glass Chandelier",
    category: "Lighting",
    subCategory: "Crystal chandeliers",
    collection: "Designer Lighting",
    priceUSD: 2750,
    promoPriceUSD: null,
    wholesalePriceUSD: 1920,
    moq: 1,
    customQuoteOnly: false,
    available: true,
    leadTime: "18–25 business days (indicative)",
    supplierRef: "FSN-LT-509",
    factoryCostUSD: 1120,
    shippingEstUSD: 420,
    lastUpdated: "2026-12-04",
    colours: ["Warm Champagne Brass", "Smoked Glass", "Clear Crystal"],
    materials: ["Hand-finished brass alloy", "Optical crystal & blown glass diffusers", "LED warm-dimming compatible"],
    dimensions: "95 cm Dia × 68 cm H (Adjustable suspension)",
    customisation: "Custom drop height, diameter sizing, and voltage/fitting specification for destination region.",
    description:
      "Sample catalogue item: Statement chandelier engineered to cast warm, layered illumination over dining tables, double-height foyers, and lounges.",
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "FFH-KT-005",
    name: "Vespera Architectural Kitchen & Island",
    category: "Kitchen",
    subCategory: "Kitchen islands",
    collection: "Kitchen Cabinets",
    priceUSD: 0,
    promoPriceUSD: null,
    wholesalePriceUSD: 0,
    moq: 1,
    customQuoteOnly: true,
    available: true,
    leadTime: "35–45 business days (project dependent)",
    supplierRef: "FSN-KT-771",
    factoryCostUSD: 4200,
    shippingEstUSD: 1650,
    lastUpdated: "2026-12-05",
    colours: ["Warm Ivory Matte", "Espresso Oak", "Brushed Bronze"],
    materials: ["Moisture-resistant engineered cabinetry", "Sintered stone / quartz island surface", "Soft-close hardware"],
    dimensions: "Custom layout per architectural floor plan",
    customisation: "Tailored cabinetry modules, island dimensions, pantry towers, and integrated lighting channels.",
    description:
      "Sample catalogue item: Bespoke kitchen cabinetry and waterfall island system planned around your floor plan, appliance dimensions, and finish palette.",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    id: "FFH-OD-006",
    name: "Riviera Teak & Rope Lounge Set",
    category: "Outdoor",
    subCategory: "Patio sets",
    collection: "Outdoor Furniture",
    priceUSD: 4120,
    promoPriceUSD: 3790,
    wholesalePriceUSD: 2890,
    moq: 1,
    customQuoteOnly: false,
    available: true,
    leadTime: "20–30 business days (indicative)",
    supplierRef: "FSN-OD-318",
    factoryCostUSD: 1750,
    shippingEstUSD: 940,
    lastUpdated: "2026-12-01",
    colours: ["Natural Teak & Sand", "Charcoal & Slate"],
    materials: ["Weather-treated hardwood / aluminum frame", "Outdoor marine-grade olefin cushions", "Quick-dry foam"],
    dimensions: "Sofa 230 cm W × 88 cm D × 74 cm H + Coffee Table",
    customisation: "Cushion fabric shade, modular layout configuration, and protective covers upon request.",
    description:
      "Sample catalogue item: Resort-inspired outdoor lounge and low table set built for terraces, poolside decks, and private garden courtyards.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
    ],
  },
];

const INITIAL_ENQUIRIES = [
  {
    id: "FFH-ENQ-2026-4819",
    date: "2026-12-14",
    type: "Product Quote",
    productName: "Bellagio Modular Sectional Sofa",
    customerName: "Hannah Lindqvist",
    email: "h.lindqvist@nordicstudio.se",
    country: "Sweden",
    cityPostcode: "Stockholm, 114 35",
    quantity: 2,
    customDimensions: "Extend right chaise by +25 cm",
    notes: "Requesting fabric swatches and consolidated sea freight estimate.",
    status: "Quotation Sent",
  },
  {
    id: "FFH-ENQ-2026-4902",
    date: "2026-12-16",
    type: "Luxury Project",
    productName: "Private Villa Full Furnishing (Living, Dining, 4 Bedrooms)",
    customerName: "Tariq Al-Mansoor",
    email: "tariq@almansoor-estates.ae",
    country: "United Arab Emirates",
    cityPostcode: "Dubai, Palm Jumeirah",
    quantity: 1,
    customDimensions: "Per architectural schedule attached",
    notes: "Looking for cohesive warm ivory and bronze pieces with pre-shipment inspection.",
    status: "Under Review",
  },
];

const INITIAL_ORDERS = [
  {
    orderNumber: "FFH-ORD-1001",
    email: "client@example.com",
    customerName: "Claire Beaumont",
    destination: "London, United Kingdom",
    itemsSummary: "1× Bellagio Modular Sectional Sofa, 1× Travertine & Nero Dining Table",
    currentStageIndex: 6,
    carrier: "Maersk / Confirmed Freight Partner",
    trackingNumber: "MAEU-88492014",
    carrierUrl: "https://www.17track.net",
    estimatedDelivery: "2027-01-24",
    activeStages: ORDER_STAGES.map((_, idx) => idx),
    updates: [
      {
        date: "2026-11-18",
        stage: "Order received",
        note: "Order logged and specification sheet verified with sourcing coordinator.",
      },
      {
        date: "2026-11-20",
        stage: "Payment confirmed",
        note: "Initial order payment confirmed; production slot reserved.",
      },
      {
        date: "2026-12-08",
        stage: "Production completed",
        note: "Upholstery and stone fabrication completed; pre-shipment inspection passed.",
      },
      {
        date: "2026-12-15",
        stage: "Shipped from China",
        note: "Container crated and departed port with bill of lading issued.",
      },
    ],
  },
];

const FEATURED_COLLECTIONS = [
  { title: "Luxury Sofas", category: "Living Room", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80" },
  { title: "Designer Beds", category: "Bedroom", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80" },
  { title: "Marble Dining Tables", category: "Dining", img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80" },
  { title: "Luxury Chairs", category: "Living Room", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80" },
  { title: "Coffee Tables", category: "Living Room", img: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80" },
  { title: "Designer Lighting", category: "Lighting", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80" },
  { title: "Kitchen Cabinets", category: "Kitchen", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80" },
  { title: "Walk-in Wardrobes", category: "Bedroom", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80" },
  { title: "Bathroom Vanities", category: "Bathroom", img: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80" },
  { title: "Outdoor Furniture", category: "Outdoor", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80" },
];

const TARGET_MARKETS = [
  "United States", "United Kingdom", "Germany", "France", "Netherlands",
  "Ireland", "Switzerland", "Norway", "Sweden", "Denmark", "United Arab Emirates",
];

const CATEGORIES_TREE = {
  "Living Room": ["Luxury sectional sofas", "Italian-style sofas", "Recliner sofas", "Coffee tables", "TV consoles", "Designer armchairs"],
  "Bedroom": ["King-size beds", "Upholstered beds", "Designer bedside tables", "Wardrobes", "Dressing tables"],
  "Dining": ["Marble dining tables", "Wooden dining tables", "Dining chairs", "Complete dining sets"],
  "Kitchen": ["Custom kitchen cabinets", "Kitchen islands", "Modern storage systems"],
  "Lighting": ["Crystal chandeliers", "Modern pendant lights", "Luxury wall lights"],
  "Bathroom": ["Marble vanities", "Designer bathroom cabinets", "Luxury bathtubs"],
  "Outdoor": ["Garden furniture", "Patio sets", "Outdoor sofas"],
};

const FAQS = [
  {
    q: "How does Foshan Furniture Hub source furniture from China?",
    a: "We help international buyers, homeowners, and design studios identify suitable furniture options from China's manufacturing sector, coordinate specifications and customisation requests, arrange quality inspections where available, and assist with international shipping.",
  },
  {
    q: "Are shipping, customs duties, or VAT included in listed prices?",
    a: "No. Displayed prices cover sample/indicative item pricing only unless explicitly stated otherwise. Shipping, customs duties, and local taxes or VAT vary by destination and are quoted once your delivery address and order details are confirmed.",
  },
  {
    q: "Can I request custom dimensions, fabrics, or full-home packages?",
    a: "Yes. You can submit custom dimensions, finish preferences, reference photos, and whole-property furnishing schedules through our Request a Quote or Luxury Projects forms.",
  },
  {
    q: "How do I track my order?",
    a: "Once an order is created in our system, you can visit Track Your Order and enter your order number and registered email address to view confirmed milestone updates.",
  },
];
type CatalogProduct = {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  collection?: string;
  priceUSD: number;
  promoPriceUSD?: number;
  wholesalePriceUSD: number | null;
  moq?: number;
  customQuoteOnly?: boolean;
  images?: string[];
  [key: string]: unknown;
};

type CartEntry = CatalogProduct & {
  qty: number;
  unitUSD?: number;
};

type DrawerKind = "cart" | "wishlist" | "compare" | null;

export default function App() {
  const [page, setPage] = useState("home");
  const [currency, setCurrency] = useState("USD");
  const [products, setProducts] = useState(CATALOG_PRODUCTS);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(24);

  const [heroHeadline, setHeroHeadline] = useState("Exceptional Living. Sourced From China.");
  const [heroSubtext, setHeroSubtext] = useState(
    "Discover exceptional furniture and interior collections, sourced from China's furniture manufacturing industry and made accessible to customers worldwide."
  );

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceMode, setPriceMode] = useState("retail");
  const [sortBy, setSortBy] = useState("featured");
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(null);


  const [cart, setCart] = useState<CartEntry[]>([]);
const [drawerOpen, setDrawerOpen] = useState<DrawerKind>(null);
const [quoteSubmittedRef, setQuoteSubmittedRef] = useState<string | null>(null);


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDefaultProduct, setQuoteDefaultProduct] = useState("");
  
  const [quoteForm, setQuoteForm] = useState({
    productName: "",
    customerName: "",
    email: "",
    country: "United Kingdom",
    cityPostcode: "",
    quantity: 1,
    customDimensions: "",
    referenceFileName: "",
    notes: "",
  });

  const [projectForm, setProjectForm] = useState({
    projectType: "Luxury residential properties",
    customerName: "",
    email: "",
    country: "United Arab Emirates",
    cityPostcode: "",
    timeline: "",
    customDimensions: "",
    notes: "",
  });
  const [projectRef, setProjectRef] = useState(null);

  const [trackInput, setTrackInput] = useState({ orderNumber: "FFH-ORD-1001", email: "client@example.com" });
  const [trackedOrder, setTrackedOrder] = useState(INITIAL_ORDERS[0]);
  const [trackError, setTrackError] = useState("");

  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [adminPinError, setAdminPinError] = useState("");
  const [adminTab, setAdminTab] = useState("products");
  const [bulkPercent, setBulkPercent] = useState("0");
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Living Room",
    subCategory: "Luxury sectional sofas",
    collection: "Luxury Sofas",
    priceUSD: "2900",
    promoPriceUSD: "",
    wholesalePriceUSD: "2100",
    moq: "1",
    customQuoteOnly: false,
    leadTime: "25–35 business days (indicative)",
    supplierRef: "FSN-NEW-01",
    factoryCostUSD: "1300",
    shippingEstUSD: "750",
    colours: "Warm Ivory, Champagne Beige",
    materials: "Solid wood & upholstery",
    dimensions: "220 cm × 95 cm × 78 cm",
    customisation: "Custom dimensions and finishes available upon request.",
    description: "Sample catalogue entry added via Admin Dashboard.",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
  });

  const [newOrderForm, setNewOrderForm] = useState({
    orderNumber: "FFH-ORD-1002",
    email: "",
    customerName: "",
    destination: "",
    itemsSummary: "",
    carrier: "",
    trackingNumber: "",
    estimatedDelivery: "",
  });
  const [selectedOrderId, setSelectedOrderId] = useState("FFH-ORD-1001");
  const [progressNote, setProgressNote] = useState("");

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    enquiryType: "General Customer Service",
    company: "",
    message: "",
  });
  const [contactSent, setContactSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const navigateTo = (targetPage, opts = {}) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    if (opts.category) {
      setSelectedCategory(opts.category);
      setSelectedSubCategory("All");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openQuoteModal = (productName = "") => {
    setQuoteDefaultProduct(productName);
    setQuoteForm((prev) => ({ ...prev, productName }));
    setQuoteSubmittedRef(null);
    setQuoteModalOpen(true);
  };

  const formatMoney = (usdAmount) => {
    if (usdAmount === null || usdAmount === undefined) return "—";
    const c = CURRENCIES[currency];
    const val = (usdAmount * c.rate).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    return `${c.symbol}${val}`;
  };

  const getDisplayPriceUSD = (product) => {
    if (product.customQuoteOnly) return null;
    if (priceMode === "wholesale" && product.wholesalePriceUSD) return product.wholesalePriceUSD;
    if (product.promoPriceUSD) return product.promoPriceUSD;
    return product.priceUSD;
  };

  useEffect(() => { setVisibleCount(24); }, [searchQuery, selectedCategory, selectedSubCategory]);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const subMatch = selectedSubCategory === "All" || p.subCategory === selectedSubCategory;
      const q = searchQuery.trim().toLowerCase();
      const materialsText = Array.isArray(p?.materials) ? p.materials.join(" ") : String(p?.materials ?? "");
    const searchMatch =
      !q ||
      String(p?.name ?? "").toLowerCase().includes(q) ||
      String(p?.category ?? "").toLowerCase().includes(q) ||
      String(p?.subCategory ?? "").toLowerCase().includes(q) ||
      materialsText.toLowerCase().includes(q) ||
      String(p?.description ?? "").toLowerCase().includes(q);
    return catMatch && subMatch && searchMatch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => (getDisplayPriceUSD(a) ?? 999999) - (getDisplayPriceUSD(b) ?? 999999));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => (getDisplayPriceUSD(b) ?? 0) - (getDisplayPriceUSD(a) ?? 0));
    }
    return list;
  }, [products, selectedCategory, selectedSubCategory, searchQuery, priceMode, sortBy]);

  const addToCart = (product) => {
    if (!product.available) return;
    const unitUSD = getDisplayPriceUSD(product) || product.priceUSD || 0;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          unitUSD,
          customQuoteOnly: product.customQuoteOnly,
          qty: 1,
          image: product.images[0],
        },
      ];
    });
    setDrawerOpen("cart");
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const refCode = `FFH-ENQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: refCode,
      date: new Date().toISOString().slice(0, 10),
      type: "Product Quote",
      productName: quoteForm.productName || quoteDefaultProduct || "General Sourcing Enquiry",
      customerName: quoteForm.customerName,
      email: quoteForm.email,
      country: quoteForm.country,
      cityPostcode: quoteForm.cityPostcode,
      quantity: Number(quoteForm.quantity) || 1,
      customDimensions: quoteForm.customDimensions || "Standard",
      notes: `${quoteForm.notes}${quoteForm.referenceFileName ? ` [Ref file: ${quoteForm.referenceFileName}]` : ""}`,
      status: "New Enquiry",
    };
    setEnquiries((prev) => [record, ...prev]);
    setQuoteSubmittedRef(refCode);
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    const refCode = `FFH-PRJ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: refCode,
      date: new Date().toISOString().slice(0, 10),
      type: "Luxury Project",
      productName: `${projectForm.projectType} (${projectForm.timeline || "Flexible timeline"})`,
      customerName: projectForm.customerName,
      email: projectForm.email,
      country: projectForm.country,
      cityPostcode: projectForm.cityPostcode,
      quantity: 1,
      customDimensions: projectForm.customDimensions || "Architectural schedule",
      notes: projectForm.notes,
      status: "New Project Brief",
    };
    setEnquiries((prev) => [record, ...prev]);
    setProjectRef(refCode);
  };

  const handleTrackOrder = (e) => {
    e.preventDefault();
    const found = orders.find(
      (o) =>
        o.orderNumber.trim().toUpperCase() === trackInput.orderNumber.trim().toUpperCase() &&
        o.email.trim().toLowerCase() === trackInput.email.trim().toLowerCase()
    );
    if (found) {
      setTrackedOrder(found);
      setTrackError("");
    } else {
      setTrackedOrder(null);
      setTrackError("No matching order found for that order number and email address.");
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPinInput === "2026") {
      setAdminAuthenticated(true);
      setAdminPinError("");
    } else {
      setAdminPinError("Invalid administrator PIN. Demo PIN is 2026.");
    }
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const created = {
      id: `FFH-${newProduct.category.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      name: newProduct.name,
      category: newProduct.category,
      subCategory: newProduct.subCategory,
      collection: newProduct.collection,
      priceUSD: Number(newProduct.priceUSD) || 0,
      promoPriceUSD: newProduct.promoPriceUSD ? Number(newProduct.promoPriceUSD) : null,
      wholesalePriceUSD: Number(newProduct.wholesalePriceUSD) || 0,
      moq: Number(newProduct.moq) || 1,
      customQuoteOnly: Boolean(newProduct.customQuoteOnly),
      available: true,
      leadTime: newProduct.leadTime,
      supplierRef: newProduct.supplierRef,
      factoryCostUSD: Number(newProduct.factoryCostUSD) || 0,
      shippingEstUSD: Number(newProduct.shippingEstUSD) || 0,
      lastUpdated: new Date().toISOString().slice(0, 10),
      colours: newProduct.colours.split(",").map((s) => s.trim()).filter(Boolean),
      materials: newProduct.materials.split(",").map((s) => s.trim()).filter(Boolean),
      dimensions: newProduct.dimensions,
      customisation: newProduct.customisation,
      description: newProduct.description,
      images: [newProduct.imageUrl || INITIAL_PRODUCTS[0].images[0]],
    };
    setProducts((prev) => [created, ...prev]);
    setNewProduct({ ...newProduct, name: "" });
  };

  const applyBulkPriceAdjustment = () => {
    const pct = parseFloat(bulkPercent);
    if (isNaN(pct) || pct === 0) return;
    const factor = 1 + pct / 100;
    const today = new Date().toISOString().slice(0, 10);
    setProducts((prev) =>
      prev.map((p) =>
        p.customQuoteOnly
          ? p
          : {
              ...p,
              priceUSD: Math.max(1, Math.round(p.priceUSD * factor)),
              wholesalePriceUSD: p.wholesalePriceUSD ? Math.max(1, Math.round(p.wholesalePriceUSD * factor)) : null,
              lastUpdated: today,
            }
      )
    );
  };

  const updateOrderStage = (orderNum, nextStageIdx) => {
    const stageLabel = ORDER_STAGES[nextStageIdx];
    const today = new Date().toISOString().slice(0, 10);
    setOrders((prev) =>
      prev.map((o) => {
        if (o.orderNumber !== orderNum) return o;
        const updated = {
          ...o,
          currentStageIndex: nextStageIdx,
          updates: [
            {
              date: today,
              stage: stageLabel,
              note: progressNote.trim() || `Confirmed status updated to "${stageLabel}".`,
            },
            ...o.updates,
          ],
        };
        if (trackedOrder && trackedOrder.orderNumber === orderNum) {
          setTrackedOrder(updated);
        }
        return updated;
      })
    );
    setProgressNote("");
  };

  const handleCreateOrder = (e) => {
    e.preventDefault();
    if (!newOrderForm.orderNumber || !newOrderForm.email) return;
    const created = {
      orderNumber: newOrderForm.orderNumber.trim().toUpperCase(),
      email: newOrderForm.email.trim().toLowerCase(),
      customerName: newOrderForm.customerName || "Client",
      destination: newOrderForm.destination || "International Destination",
      itemsSummary: newOrderForm.itemsSummary || "Sourced Furniture Order",
      currentStageIndex: 0,
      carrier: newOrderForm.carrier || "Pending Assignment",
      trackingNumber: newOrderForm.trackingNumber || "Pending",
      carrierUrl: "https://www.17track.net",
      estimatedDelivery: newOrderForm.estimatedDelivery || "To be confirmed",
      activeStages: ORDER_STAGES.map((_, idx) => idx),
      updates: [
        {
          date: new Date().toISOString().slice(0, 10),
          stage: "Order received",
          note: "Order created in Foshan Furniture Hub tracking portal.",
        },
      ],
    };
    setOrders((prev) => [created, ...prev]);
    setSelectedOrderId(created.orderNumber);
    setNewOrderForm({
      orderNumber: `FFH-ORD-${Math.floor(1003 + Math.random() * 899)}`,
      email: "",
      customerName: "",
      destination: "",
      itemsSummary: "",
      carrier: "",
      trackingNumber: "",
      estimatedDelivery: "",
    });
  };

  const cartTotalUSD = cart.reduce((acc, item) => acc + (item.customQuoteOnly ? 0 : item.unitUSD * item.qty), 0);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171614] selection:bg-[#C5A059]/25 selection:text-[#171614] font-sans">
      <div className="bg-[#141311] text-[#EAE4D7] text-xs tracking-wide border-b border-[#2A2723]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <Globe className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span className="truncate">
              Serving US, UK, Europe &amp; UAE · Sample Catalogue Shown · Shipping &amp; Duties Quoted by Destination
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigateTo("track-order")}
              className="hover:text-[#C5A059] transition hidden sm:inline-block"
            >
              Track Your Order
            </button>
            <span className="text-[#4A453E] hidden sm:inline">|</span>
            <div className="flex items-center gap-1">
              {Object.keys(CURRENCIES).map((code) => (
                <button
                  key={code}
                  onClick={() => setCurrency(code)}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                    currency === code
                      ? "bg-[#C5A059] text-[#141311]"
                      : "text-[#D5CEBF] hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E0D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => navigateTo("home")}
            className="text-left group focus:outline-none shrink-0"
          >
            <div className="font-serif text-lg sm:text-xl tracking-[0.18em] font-semibold text-[#171614]">
              FOSHAN FURNITURE HUB
            </div>
            <div className="text-[10px] tracking-[0.22em] uppercase text-[#8C7A5B]">
              International Sourcing &amp; Interiors
            </div>
          </button>

          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#2C2925]">
            <button onClick={() => navigateTo("home")} className="hover:text-[#9E7B3B] transition">
              Home
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "All" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Furniture
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "Living Room" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Living Room
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "Bedroom" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Bedroom
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "Dining" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Dining Room
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "Lighting" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Lighting
            </button>
            <button
              onClick={() => navigateTo("catalogue", { category: "Kitchen" })}
              className="hover:text-[#9E7B3B] transition"
            >
              Kitchen &amp; Wardrobes
            </button>
            <button onClick={() => navigateTo("projects")} className="hover:text-[#9E7B3B] transition">
              Luxury Interiors
            </button>
            <button onClick={() => navigateTo("about")} className="hover:text-[#9E7B3B] transition">
              About Us
            </button>
            <button onClick={() => navigateTo("contact")} className="hover:text-[#9E7B3B] transition">
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setDrawerOpen("wishlist")}
              aria-label="Wishlist"
              className="relative p-2 rounded-full hover:bg-[#EFE9DC] transition text-[#2C2925]"
              title="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9E7B3B] text-white text-[10px] flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setDrawerOpen("compare")}
              aria-label="Compare products"
              className="relative p-2 rounded-full hover:bg-[#EFE9DC] transition text-[#2C2925] hidden sm:flex"
              title="Compare"
            >
              <BarChart2 className="w-4 h-4" />
              {compareIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#171614] text-white text-[10px] flex items-center justify-center">
                  {compareIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setDrawerOpen("cart")}
              aria-label="Shopping cart"
              className="relative p-2 rounded-full hover:bg-[#EFE9DC] transition text-[#2C2925]"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {cart.reduce((s, i) => s + i.qty, 0) > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9E7B3B] text-white text-[10px] flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => openQuoteModal("")}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#171614] hover:bg-[#2E2B27] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase px-4 py-2.5 rounded-sm transition"
            >
              Request a Quote
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="xl:hidden p-2 rounded-sm hover:bg-[#EFE9DC] text-[#171614]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#FAF8F5] border-t border-[#E7E0D3] px-6 py-5 space-y-3 text-sm">
            {[
              ["Home", () => navigateTo("home")],
              ["Furniture Catalogue", () => navigateTo("catalogue", { category: "All" })],
              ["Living Room", () => navigateTo("catalogue", { category: "Living Room" })],
              ["Bedroom", () => navigateTo("catalogue", { category: "Bedroom" })],
              ["Dining Room", () => navigateTo("catalogue", { category: "Dining" })],
              ["Lighting", () => navigateTo("catalogue", { category: "Lighting" })],
              ["Kitchen & Wardrobes", () => navigateTo("catalogue", { category: "Kitchen" })],
              ["Luxury Interiors", () => navigateTo("projects")],
              ["Track Your Order", () => navigateTo("track-order")],
              ["About Us", () => navigateTo("about")],
              ["Contact", () => navigateTo("contact")],
              ["Admin Portal", () => navigateTo("admin")],
            ].map(([label, fn]) => (
              <button
                key={label}
                onClick={fn}
                className="block w-full text-left py-1.5 text-[#2C2925] hover:text-[#9E7B3B] font-medium"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openQuoteModal("");
              }}
              className="w-full mt-2 bg-[#171614] text-[#FAF8F5] py-2.5 text-xs uppercase tracking-wider font-medium rounded-sm"
            >
              Request a Quote
            </button>
          </div>
        )}
      </header>

      {page === "home" && (
        <main>
          <section className="relative h-[82vh] min-h-[560px] max-h-[860px] w-full overflow-hidden bg-[#141311]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
              alt="Contemporary luxury living room interior"
              className="w-full h-full object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#12110F]/85 via-[#12110F]/50 to-transparent" />
            <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 flex flex-col justify-center">
              <div className="max-w-2xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#E5C98B] text-xs tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  Foshan Furniture Hub · International Sourcing
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#FAF8F5] leading-[1.1] tracking-tight">
                  {heroHeadline}
                </h1>
                <p className="text-[#E6E0D4] text-base sm:text-lg leading-relaxed max-w-xl">
                  {heroSubtext}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => navigateTo("catalogue", { category: "All" })}
                    className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#EFE9DC] text-[#171614] px-6 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-wider rounded-sm transition"
                  >
                    Explore Collections
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openQuoteModal("")}
                    className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#B38E46] text-[#141311] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm transition"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
                  Curated Categories
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#171614]">
                  Featured Collections
                </h2>
              </div>
              <p className="text-sm text-[#5C564E] max-w-md">
                Explore core categories sourced through China’s furniture manufacturing sector for residences and hospitality spaces.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {FEATURED_COLLECTIONS.map((item) => (
                <button
                  key={item.title}
                  onClick={() => navigateTo("catalogue", { category: item.category })}
                  className="group text-left bg-white border border-[#EAE3D5] rounded-sm overflow-hidden hover:border-[#C5A059] transition shadow-xs"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFE9DC]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-serif text-base font-medium text-[#171614] group-hover:text-[#9E7B3B] transition">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#736B5F] mt-0.5">{item.category}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#9E7B3B] group-hover:translate-x-1 transition" />
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-[#171614] text-[#FAF8F5] py-20 sm:py-24 border-y border-[#2B2823]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-14">
                <p className="text-xs uppercase tracking-[0.22em] text-[#C5A059] font-medium mb-2">
                  Our Sourcing Approach
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl">
                  Why Choose Foshan Furniture Hub
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: Globe,
                    title: "Access to Chinese Furniture Manufacturers",
                    desc: "Connect with established furniture workshops and production lines across Foshan and wider China.",
                  },
                  {
                    icon: Layers,
                    title: "Product Sourcing Assistance",
                    desc: "We help match design direction, materials, and budget requirements to suitable pieces and suppliers.",
                  },
                  {
                    icon: Sparkles,
                    title: "Custom Furniture Options",
                    desc: "Request tailored dimensions, finishes, upholstery choices, and bespoke layout configurations.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Quality Inspection Arrangements Where Available",
                    desc: "Coordinate pre-shipment checks and condition verification prior to dispatch where available.",
                  },
                  {
                    icon: Truck,
                    title: "International Shipping Coordination",
                    desc: "Structured logistics guidance and freight coordination for deliveries across our target markets.",
                  },
                  {
                    icon: PhoneCall,
                    title: "Personalised Customer Assistance",
                    desc: "Clear communication from initial quotation and sample review through order dispatch.",
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="p-6 bg-[#201E1B] border border-[#312D27] rounded-sm hover:border-[#C5A059]/60 transition"
                    >
                      <Icon className="w-5 h-5 text-[#C5A059] mb-4" />
                      <h3 className="font-serif text-lg text-[#FAF8F5] mb-2">{card.title}</h3>
                      <p className="text-sm text-[#C7C0B2] leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
                  Editorial Spaces
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#171614]">
                  Luxury Interior Inspiration
                </h2>
              </div>
              <button
                onClick={() => navigateTo("projects")}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#9E7B3B] hover:text-[#171614] transition"
              >
                Explore Luxury Projects <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Contemporary Living Spaces",
                  tag: "Living Rooms",
                  img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  title: "Serene Master Suites",
                  tag: "Bedrooms",
                  img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  title: "Architectural Dining & Kitchens",
                  tag: "Dining & Kitchens",
                  img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
                },
              ].map((space) => (
                <div
                  key={space.title}
                  onClick={() => navigateTo("projects")}
                  className="group cursor-pointer relative aspect-[4/3] rounded-sm overflow-hidden bg-[#171614]"
                >
                  <img
                    src={space.img}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12110F]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F5]">
                    <span className="text-[11px] uppercase tracking-widest text-[#E5C98B] block mb-1">
                      {space.tag}
                    </span>
                    <h3 className="font-serif text-xl">{space.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#F2ECE0] border-y border-[#E3DAC8] py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
                  Transparent Process
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#171614]">How It Works</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  ["01", "Discover your preferred furniture", "Browse sample collections or share your design brief and inspiration."],
                  ["02", "Send us your enquiry", "Submit quantities, custom dimensions, reference images, and destination details."],
                  ["03", "Receive product details and a quotation", "Review item specifications, lead-time estimates, and destination pricing."],
                  ["04", "Confirm your order", "Finalise selections, dimensions, and order terms with our team."],
                  ["05", "Production and quality checks", "Manufacturing progresses with inspection arrangements where available."],
                  ["06", "International shipping and delivery coordination", "Coordinate dispatch and follow confirmed milestones through delivery."],
                ].map(([num, title, desc]) => (
                  <div key={num} className="bg-[#FAF8F5] border border-[#E4DAC8] p-6 rounded-sm">
                    <div className="font-serif text-2xl text-[#9E7B3B] mb-3">{num}</div>
                    <h3 className="font-serif text-lg text-[#171614] mb-2">{title}</h3>
                    <p className="text-sm text-[#5C564E] leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-3">
              Bespoke Sourcing &amp; Full Interiors
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#171614] mb-6">
              Let&apos;s Create Something Exceptional.
            </h2>
            <p className="text-base text-[#5C564E] max-w-2xl mx-auto mb-8">
              Whether sourcing a single statement piece or furnishing a residence, villa, or commercial space, start a tailored enquiry with Foshan Furniture Hub.
            </p>
            <button
              onClick={() => openQuoteModal("")}
              className="inline-flex items-center gap-2 bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-wider rounded-sm transition"
            >
              Start Your Furniture Enquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </main>
      )}

      {page === "catalogue" && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="bg-[#F2ECE0] border border-[#E3DAC8] rounded-sm px-4 py-3 mb-8 text-xs text-[#4B453C] flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Sample Catalogue Notice:</strong> Sample products, indicative lead times, and placeholder pricing are displayed for demonstration. Shipping, customs duties, and taxes are quoted per destination.
            </span>
            <button onClick={() => openQuoteModal("")} className="underline font-semibold text-[#9E7B3B]">
              Request Custom Quote
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9E7B3B] font-medium mb-1">
                Product Catalogue
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#171614]">
                {selectedCategory === "All" ? "All Furniture Collections" : selectedCategory}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#7C7468] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search furniture, materials..."
                  className="pl-9 pr-4 py-2 bg-white border border-[#DCD3C3] rounded-sm text-sm focus:outline-none focus:border-[#9E7B3B]"
                />
              </div>

              <div className="inline-flex bg-white border border-[#DCD3C3] rounded-sm p-0.5 text-xs">
                <button
                  onClick={() => setPriceMode("retail")}
                  className={`px-3 py-1.5 rounded-sm font-medium ${
                    priceMode === "retail" ? "bg-[#171614] text-white" : "text-[#4B453C]"
                  }`}
                >
                  Standard / Promo
                </button>
                <button
                  onClick={() => setPriceMode("wholesale")}
                  className={`px-3 py-1.5 rounded-sm font-medium ${
                    priceMode === "wholesale" ? "bg-[#171614] text-white" : "text-[#4B453C]"
                  }`}
                >
                  Wholesale Tier
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-white border border-[#DCD3C3] rounded-sm text-xs font-medium text-[#2C2925]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {["All", ...Object.keys(CATEGORIES_TREE)].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedSubCategory("All");
                }}
                className={`px-4 py-2 rounded-sm text-xs uppercase tracking-wider font-medium transition ${
                  selectedCategory === cat
                    ? "bg-[#171614] text-[#FAF8F5]"
                    : "bg-white border border-[#E2D9C8] text-[#3B362F] hover:border-[#9E7B3B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {selectedCategory !== "All" && CATEGORIES_TREE[selectedCategory] && (
            <div className="flex flex-wrap items-center gap-2 mb-8 text-xs">
              <span className="text-[#736B5F] inline-flex items-center gap-1 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Sub-categories:
              </span>
              <button
                onClick={() => setSelectedSubCategory("All")}
                className={`px-3 py-1 rounded-full border ${
                  selectedSubCategory === "All"
                    ? "bg-[#C5A059]/20 border-[#9E7B3B] text-[#171614] font-medium"
                    : "border-[#DDD4C4] text-[#5C564E]"
                }`}
              >
                All {selectedCategory}
              </button>
              {CATEGORIES_TREE[selectedCategory].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubCategory(sub)}
                  className={`px-3 py-1 rounded-full border ${
                    selectedSubCategory === sub
                      ? "bg-[#C5A059]/20 border-[#9E7B3B] text-[#171614] font-medium"
                      : "border-[#DDD4C4] text-[#5C564E]"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E6DEC8] rounded-sm p-12 text-center space-y-4">
              <p className="font-serif text-xl text-[#171614]">No matching sample products found</p>
              <p className="text-sm text-[#5C564E]">
                Reset your filters or submit a custom sourcing enquiry for the exact piece you need.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedSubCategory("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 bg-[#171614] text-white text-xs uppercase tracking-wider rounded-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.slice(0, visibleCount).map((p) => {
                const displayUSD = getDisplayPriceUSD(p);
                const isWishlisted = wishlist.includes(p.id);
                const isCompared = compareIds.includes(p.id);

                return (
                  <div
                    key={p.id}
                    className="bg-white border border-[#E6DEC8] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#C5A059] transition"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-[#EFE9DC] overflow-hidden">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          onClick={() => setActiveProduct(p)}
                          className="w-full h-full object-cover cursor-pointer hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 bg-[#171614]/85 text-[#FAF8F5] text-[10px] uppercase tracking-wider rounded-xs">
                            Sample Item
                          </span>
                          <span
                            className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-xs font-medium ${
                              p.available
                                ? "bg-[#EFE9DC]/95 text-[#171614]"
                                : "bg-red-900/90 text-white"
                            }`}
                          >
                            {p.available ? "Available for Sourcing" : "Currently Unavailable"}
                          </span>
                        </div>
                        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            aria-label="Save to wishlist"
                            className={`p-2 rounded-full bg-white/90 shadow-xs transition ${
                              isWishlisted ? "text-red-600" : "text-[#2C2925] hover:text-[#9E7B3B]"
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                          </button>
                          <button
                            onClick={() => toggleCompare(p.id)}
                            aria-label="Compare item"
                            className={`p-2 rounded-full bg-white/90 shadow-xs transition ${
                              isCompared ? "text-[#9E7B3B] ring-1 ring-[#9E7B3B]" : "text-[#2C2925]"
                            }`}
                          >
                            <BarChart2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="text-[11px] uppercase tracking-wider text-[#9E7B3B] font-medium">
                          {p.category} · {p.subCategory}
                        </div>
                        <h3
                          onClick={() => setActiveProduct(p)}
                          className="font-serif text-xl text-[#171614] mt-1 cursor-pointer hover:text-[#9E7B3B] transition"
                        >
                          {p.name}
                        </h3>
                        <p className="text-xs text-[#5C564E] mt-2 line-clamp-2 leading-relaxed">
                          {p.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#F0EAE0] text-xs text-[#5C564E] space-y-1">
                          <div>
                            <strong className="text-[#2C2925]">Dimensions:</strong> {p.dimensions}
                          </div>
                          <div>
                            <strong className="text-[#2C2925]">Lead Time:</strong> {p.leadTime}
                          </div>
                          <div>
                            <strong className="text-[#2C2925]">Supplier Ref:</strong> {p.supplierRef} ·{" "}
                            <span className="text-[11px] text-[#7C7468]">Updated {p.lastUpdated}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 border-t border-[#F5F0E6]">
                      <div className="flex items-baseline justify-between mb-3">
                        {p.customQuoteOnly || displayUSD === null ? (
                          <span className="font-serif text-lg text-[#171614]">Custom Quotation</span>
                        ) : (
                          <div>
                            <span className="font-serif text-xl font-semibold text-[#171614]">
                              {formatMoney(displayUSD)}
                            </span>
                            {priceMode === "retail" && p.promoPriceUSD && (
                              <span className="ml-2 text-xs line-through text-[#8A8275]">
                                {formatMoney(p.priceUSD)}
                              </span>
                            )}
                            <span className="block text-[11px] text-[#736B5F]">
                              {priceMode === "wholesale"
                                ? `Wholesale indicative (MOQ: ${p.moq || 1})`
                                : "Excl. shipping, duties & VAT"}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setActiveProduct(p)}
                          className="py-2 px-3 border border-[#D4CBB9] hover:border-[#171614] text-xs font-medium uppercase tracking-wider rounded-sm transition"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => openQuoteModal(p.name)}
                          className="py-2 px-3 bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] text-xs font-medium uppercase tracking-wider rounded-sm transition"
                        >
                          Request a Quote
                        </button>
                      </div>
                      {!p.customQuoteOnly && p.available && (
                        <button
                          onClick={() => addToCart(p)}
                          className="w-full mt-2 py-2 px-3 bg-[#F3ECE0] hover:bg-[#E7DCC7] text-[#171614] text-xs font-medium uppercase tracking-wider rounded-sm transition"
                        >
                          Add to Shopping Bag
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {page === "projects" && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
              Bespoke &amp; Commercial Sourcing
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#171614] mb-4">
              Luxury Projects &amp; Full Furnishing
            </h1>
            <p className="text-base text-[#5C564E] leading-relaxed">
              We support private clients, interior designers, hospitality operators, and property developers sourcing coordinated furniture packages and custom-proportioned pieces from China’s manufacturing hubs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              "Luxury residential properties",
              "Villas",
              "Mansions",
              "Apartments",
              "Hotels",
              "Restaurants",
              "Commercial interiors",
              "Property developers",
            ].map((sector) => (
              <div
                key={sector}
                className="p-5 bg-white border border-[#E6DEC8] rounded-sm font-serif text-base text-[#171614]"
              >
                {sector}
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E4DAC8] rounded-sm p-6 sm:p-10 max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#171614] mb-2">
              Project Furnishing Enquiry
            </h2>
            <p className="text-sm text-[#5C564E] mb-6">
              Share your property type, timeline, custom sizing notes, and destination. Enquiries route to{" "}
              <span className="font-medium text-[#171614]">Sales@foshanfurniturehub.store</span>.
            </p>

            {projectRef ? (
              <div className="p-6 bg-[#F4EFE4] border border-[#C5A059] rounded-sm space-y-3">
                <div className="flex items-center gap-2 text-[#171614] font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#9E7B3B]" />
                  Project Enquiry Logged — Reference: {projectRef}
                </div>
                <p className="text-sm text-[#4B453C]">
                  Your project brief has been recorded and an acknowledgement notice prepared for{" "}
                  <strong>{projectForm.email}</strong> and <strong>Sales@foshanfurniturehub.store</strong>.
                </p>
                <button
                  onClick={() => setProjectRef(null)}
                  className="text-xs uppercase tracking-wider font-semibold text-[#9E7B3B] underline"
                >
                  Submit Another Project Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleProjectSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Project Type
                    </label>
                    <select
                      value={projectForm.projectType}
                      onChange={(e) => setProjectForm({ ...projectForm, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    >
                      {[
                        "Luxury residential properties",
                        "Villas",
                        "Mansions",
                        "Apartments",
                        "Hotels",
                        "Restaurants",
                        "Commercial interiors",
                        "Property developers",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Target Timeline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Q2 2027 handover"
                      value={projectForm.timeline}
                      onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={projectForm.customerName}
                      onChange={(e) => setProjectForm({ ...projectForm, customerName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={projectForm.email}
                      onChange={(e) => setProjectForm({ ...projectForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Destination Country *
                    </label>
                    <select
                      value={projectForm.country}
                      onChange={(e) => setProjectForm({ ...projectForm, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    >
                      {TARGET_MARKETS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                      <option value="Other International">Other International</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Delivery City / Postcode *
                    </label>
                    <input
                      required
                      type="text"
                      value={projectForm.cityPostcode}
                      onChange={(e) => setProjectForm({ ...projectForm, cityPostcode: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Custom Dimensions / Room Schedule
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Living room 3.6m sofa, 8-seat dining table, 3 bedroom sets"
                    value={projectForm.customDimensions}
                    onChange={(e) => setProjectForm({ ...projectForm, customDimensions: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Project Brief &amp; Finish Preferences
                  </label>
                  <textarea
                    rows={4}
                    value={projectForm.notes}
                    onChange={(e) => setProjectForm({ ...projectForm, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] px-7 py-3.5 text-xs uppercase tracking-wider font-medium rounded-sm transition"
                >
                  Submit Luxury Project Enquiry
                </button>
              </form>
            )}
          </div>
        </main>
      )}

      {page === "track-order" && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
              Order &amp; Logistics Portal
            </p>
            <h1 className="font-serif text-4xl text-[#171614] mb-3">Track Your Order</h1>
            <p className="text-sm text-[#5C564E] max-w-2xl">
              Enter your order number and the email address associated with your order to view confirmed status milestones. Only verified updates entered by an administrator or connected shipping feed are displayed.
            </p>
          </div>

          <form
            onSubmit={handleTrackOrder}
            className="bg-white border border-[#E4DAC8] rounded-sm p-6 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
          >
            <div>
              <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                Order Number
              </label>
              <input
                required
                type="text"
                value={trackInput.orderNumber}
                onChange={(e) => setTrackInput({ ...trackInput, orderNumber: e.target.value })}
                placeholder="FFH-ORD-1001"
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                Registered Email
              </label>
              <input
                required
                type="email"
                value={trackInput.email}
                onChange={(e) => setTrackInput({ ...trackInput, email: e.target.value })}
                placeholder="client@example.com"
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 px-5 bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium rounded-sm transition h-[42px]"
            >
              Lookup Order Status
            </button>
          </form>

          {trackError && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm rounded-sm mb-8">
              {trackError}
            </div>
          )}

          {trackedOrder && (
            <div className="space-y-8">
              <div className="bg-white border border-[#E4DAC8] rounded-sm p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#EFE9DC]">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9E7B3B] font-semibold">
                      Order {trackedOrder.orderNumber}
                    </div>
                    <h2 className="font-serif text-2xl text-[#171614] mt-1">
                      Current Status: {ORDER_STAGES[trackedOrder.currentStageIndex]}
                    </h2>
                    <p className="text-sm text-[#5C564E] mt-1">{trackedOrder.itemsSummary}</p>
                  </div>
                  <div className="text-xs text-[#4B453C] space-y-1 bg-[#FAF8F5] p-4 rounded-sm border border-[#EAE2D3]">
                    <div>
                      <strong>Destination:</strong> {trackedOrder.destination}
                    </div>
                    <div>
                      <strong>Carrier:</strong> {trackedOrder.carrier}
                    </div>
                    <div>
                      <strong>Tracking Ref:</strong> {trackedOrder.trackingNumber}
                    </div>
                    <div>
                      <strong>Estimated Delivery:</strong> {trackedOrder.estimatedDelivery}
                    </div>
                    <div>
                      <a
                        href={trackedOrder.carrierUrl || "https://www.17track.net"}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#9E7B3B] underline font-medium inline-block mt-1"
                      >
                        Carrier / 17TRACK Portal →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="font-serif text-lg text-[#171614] mb-5">
                    12-Stage Order Milestone Progression
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {ORDER_STAGES.map((stage, idx) => {
                      const isDone = idx <= trackedOrder.currentStageIndex;
                      const isCurrent = idx === trackedOrder.currentStageIndex;
                      return (
                        <div
                          key={stage}
                          className={`p-3.5 rounded-sm border text-xs ${
                            isCurrent
                              ? "bg-[#171614] text-[#FAF8F5] border-[#171614]"
                              : isDone
                              ? "bg-[#F4EFE4] text-[#171614] border-[#C5A059]"
                              : "bg-[#FAF8F5] text-[#8C8478] border-[#EAE3D5]"
                          }`}
                        >
                          <div className="font-mono text-[10px] opacity-75 mb-1">
                            STAGE {String(idx + 1).padStart(2, "0")}
                          </div>
                          <div className="font-medium">{stage}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-[#EFE9DC]">
                  <h3 className="font-serif text-lg text-[#171614] mb-4">Confirmed Progress Log</h3>
                  <div className="space-y-3">
                    {trackedOrder.updates.map((u, i) => (
                      <div key={i} className="p-4 bg-[#FAF8F5] border border-[#EAE2D3] rounded-sm text-sm">
                        <div className="flex items-center justify-between text-xs text-[#736B5F] mb-1">
                          <span className="font-semibold text-[#171614]">{u.stage}</span>
                          <span>{u.date}</span>
                        </div>
                        <p className="text-[#4B453C]">{u.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EFE9DC] text-xs text-[#5C564E] flex flex-wrap items-center justify-between gap-2">
                  <span>Need assistance with this shipment? Contact Sales@foshanfurniturehub.store</span>
                  <button onClick={() => navigateTo("contact")} className="underline font-medium text-[#171614]">
                    Customer Support
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {page === "about" && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
              About Foshan Furniture Hub
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#171614] mb-6">
              Bridging International Buyers &amp; China’s Furniture Industry
            </h1>
            <p className="text-base text-[#4B453C] leading-relaxed mb-4">
              <strong>Foshan Furniture Hub</strong> (www.foshanfurniturehub.store) helps international homeowners, designers, businesses, and project buyers discover and source furniture and interior pieces manufactured in China.
            </p>
            <p className="text-base text-[#4B453C] leading-relaxed">
              We focus on clear communication, thoughtful product selection, custom specification support, and structured international sourcing assistance—without inflated claims or unverified guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["Transparency", "Clear distinction between sample items, indicative pricing, custom quotations, and destination shipping costs."],
              ["Selection & Customisation", "Helping clients explore styles, materials, dimensions, and finishes suited to their spaces."],
              ["International Coordination", "Supporting clear documentation, inspection arrangements where available, and shipment tracking."],
            ].map(([title, body]) => (
              <div key={title} className="bg-white border border-[#E4DAC8] p-6 rounded-sm">
                <h2 className="font-serif text-xl text-[#171614] mb-2">{title}</h2>
                <p className="text-sm text-[#5C564E] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#F2ECE0] border border-[#E3DAC8] p-6 sm:p-8 rounded-sm">
            <h2 className="font-serif text-2xl text-[#171614] mb-3">Target Markets</h2>
            <p className="text-sm text-[#5C564E] mb-4">
              We support enquiries and shipping coordination across key international markets:
            </p>
            <div className="flex flex-wrap gap-2">
              {TARGET_MARKETS.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 bg-[#FAF8F5] border border-[#DCD2C0] rounded-sm text-xs font-medium text-[#2C2925]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </main>
      )}

      {page === "contact" && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B3B] font-medium mb-2">
                  Get In Touch
                </p>
                <h1 className="font-serif text-4xl text-[#171614] mb-3">Contact Us</h1>
                <p className="text-sm text-[#5C564E] leading-relaxed">
                  Reach out for product sourcing questions, custom dimensions, project furnishing, or business enquiries.
                </p>
              </div>

              <div className="bg-white border border-[#E4DAC8] p-6 rounded-sm space-y-4 text-sm">
                <div className="font-serif text-lg text-[#171614]">Foshan Furniture Hub</div>
                <div className="flex items-center gap-2.5 text-[#3B362F]">
                  <Mail className="w-4 h-4 text-[#9E7B3B]" />
                  <a href="mailto:Sales@foshanfurniturehub.store" className="underline">
                    Sales@foshanfurniturehub.store
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#3B362F]">
                  <Globe className="w-4 h-4 text-[#9E7B3B]" />
                  <span>www.foshanfurniturehub.store</span>
                </div>
                <div className="pt-2 border-t border-[#F0EAE0] text-xs text-[#736B5F]">
                  Customer Service Hours: Monday – Friday, international email response within 1–2 business days.
                </div>
                <div className="pt-2">
                  <div className="text-xs uppercase tracking-wider font-semibold text-[#9E7B3B] mb-1">
                    WhatsApp Business Channel
                  </div>
                  <p className="text-xs text-[#5C564E]">
                    WhatsApp contact integration placeholder — connect your official business WhatsApp link or number once active.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E4DAC8] p-6 sm:p-8 rounded-sm">
              <h2 className="font-serif text-2xl text-[#171614] mb-4">
                General &amp; Business Enquiry Form
              </h2>
              {contactSent ? (
                <div className="p-6 bg-[#F4EFE4] border border-[#C5A059] rounded-sm space-y-3">
                  <div className="font-semibold text-[#171614] flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#9E7B3B]" />
                    Message Recorded for Sales@foshanfurniturehub.store
                  </div>
                  <p className="text-sm text-[#4B453C]">
                    Thank you, {contactForm.name}. Your message has been logged for review.
                  </p>
                  <button
                    onClick={() => {
                      setContactSent(false);
                      setContactForm({ name: "", email: "", enquiryType: "General Customer Service", company: "", message: "" });
                    }}
                    className="text-xs uppercase tracking-wider font-semibold text-[#9E7B3B] underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={contactForm.enquiryType}
                        onChange={(e) => setContactForm({ ...contactForm, enquiryType: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      >
                        <option>General Customer Service</option>
                        <option>Business / Trade / Wholesale Enquiry</option>
                        <option>Shipping &amp; Order Status Question</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                        Company / Studio (Optional)
                      </label>
                      <input
                        type="text"
                        value={contactForm.company}
                        onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] px-7 py-3 text-xs uppercase tracking-wider font-medium rounded-sm transition"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#E4DAC8]">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#171614] mb-6 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#9E7B3B]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="bg-white border border-[#E4DAC8] rounded-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left font-medium text-sm text-[#171614] flex items-center justify-between"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#9E7B3B] text-lg">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-[#5C564E] leading-relaxed border-t border-[#F4EFE4] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {page === "admin" && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          {!adminAuthenticated ? (
            <div className="max-w-md mx-auto bg-white border border-[#E4DAC8] p-8 rounded-sm space-y-5">
              <div className="flex items-center gap-2 text-[#9E7B3B]">
                <Lock className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-semibold">
                  Restricted Administrator Portal
                </span>
              </div>
              <h1 className="font-serif text-2xl text-[#171614]">Admin Sign In</h1>
              <p className="text-xs text-[#5C564E] leading-relaxed">
                Manage products, pricing (including internal factory cost fields kept private from customers), customer enquiries, order tracking milestones, and homepage hero copy. Demo PIN: <strong>2026</strong>.
              </p>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <input
                  type="password"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="Enter Admin PIN (2026)"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                />
                {adminPinError && <p className="text-xs text-red-700">{adminPinError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#171614] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium rounded-sm"
                >
                  Unlock Dashboard
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DAC8] pb-5">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#9E7B3B] font-semibold">
                    Foshan Furniture Hub · Admin Console
                  </span>
                  <h1 className="font-serif text-3xl text-[#171614]">Operations &amp; Catalogue Manager</h1>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    ["products", "Catalogue & Pricing"],
                    ["enquiries", `Enquiries (${enquiries.length})`],
                    ["orders", `Order Tracking (${orders.length})`],
                    ["homepage", "Homepage & Banners"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setAdminTab(id)}
                      className={`px-4 py-2 rounded-sm text-xs uppercase tracking-wider font-medium ${
                        adminTab === id
                          ? "bg-[#171614] text-[#FAF8F5]"
                          : "bg-white border border-[#DCD3C3] text-[#3B362F]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    onClick={() => setAdminAuthenticated(false)}
                    className="px-3 py-2 text-xs text-[#736B5F] hover:text-[#171614]"
                  >
                    Lock
                  </button>
                </div>
              </div>

              {adminTab === "products" && (
                <div className="space-y-8">
                  <div className="bg-white border border-[#E4DAC8] p-5 rounded-sm flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-lg text-[#171614]">Bulk Price Adjustment (%)</h2>
                      <p className="text-xs text-[#5C564E]">
                        Adjust standard &amp; wholesale prices across non-custom-quote items and refresh updated dates.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={bulkPercent}
                        onChange={(e) => setBulkPercent(e.target.value)}
                        className="w-24 px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <button
                        onClick={applyBulkPriceAdjustment}
                        className="px-4 py-2 bg-[#C5A059] text-[#141311] text-xs font-semibold uppercase tracking-wider rounded-sm"
                      >
                        Apply Bulk %
                      </button>
                    </div>
                  </div>

                  <form
                    onSubmit={handleCreateProduct}
                    className="bg-white border border-[#E4DAC8] p-6 rounded-sm space-y-4"
                  >
                    <h2 className="font-serif text-xl text-[#171614] flex items-center gap-2">
                      <Plus className="w-5 h-5 text-[#9E7B3B]" /> Add New Furniture Product
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <input
                        required
                        type="text"
                        placeholder="Product Name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <select
                        value={newProduct.category}
                        onChange={(e) => {
                          const cat = e.target.value;
                          setNewProduct({
                            ...newProduct,
                            category: cat,
                            subCategory: CATEGORIES_TREE[cat]?.[0] || "General",
                          });
                        }}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      >
                        {Object.keys(CATEGORIES_TREE).map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        placeholder="Selling Price (USD)"
                        value={newProduct.priceUSD}
                        onChange={(e) => setNewProduct({ ...newProduct, priceUSD: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Wholesale Price (USD)"
                        value={newProduct.wholesalePriceUSD}
                        onChange={(e) => setNewProduct({ ...newProduct, wholesalePriceUSD: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Internal Factory Cost USD (Private)"
                        value={newProduct.factoryCostUSD}
                        onChange={(e) => setNewProduct({ ...newProduct, factoryCostUSD: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Supplier Ref (e.g. FSN-101)"
                        value={newProduct.supplierRef}
                        onChange={(e) => setNewProduct({ ...newProduct, supplierRef: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Dimensions"
                        value={newProduct.dimensions}
                        onChange={(e) => setNewProduct({ ...newProduct, dimensions: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="url"
                        placeholder="Image URL"
                        value={newProduct.imageUrl}
                        onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <label className="inline-flex items-center gap-2 text-xs text-[#3B362F]">
                        <input
                          type="checkbox"
                          checked={newProduct.customQuoteOnly}
                          onChange={(e) => setNewProduct({ ...newProduct, customQuoteOnly: e.target.checked })}
                        />
                        Hide price &amp; require custom quotation only
                      </label>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#171614] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium rounded-sm"
                      >
                        Add Product to Catalogue
                      </button>
                    </div>
                  </form>

                  <div className="bg-white border border-[#E4DAC8] rounded-sm overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F2ECE0] text-[#2C2925] uppercase tracking-wider">
                        <tr>
                          <th className="p-3.5">Product</th>
                          <th className="p-3.5">Category</th>
                          <th className="p-3.5">Selling (USD)</th>
                          <th className="p-3.5">Promo (USD)</th>
                          <th className="p-3.5">Private Factory Cost</th>
                          <th className="p-3.5">Availability</th>
                          <th className="p-3.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE9DC]">
                        {products.map((p) => (
                          <tr key={p.id}>
                            <td className="p-3.5 font-medium text-[#171614]">{p.name}</td>
                            <td className="p-3.5">{p.category}</td>
                            <td className="p-3.5">
                              <input
                                type="number"
                                value={p.priceUSD}
                                onChange={(e) => {
                                  const val = Number(e.target.value) || 0;
                                  const today = new Date().toISOString().slice(0, 10);
                                  setProducts((prev) =>
                                    prev.map((item) =>
                                      item.id === p.id ? { ...item, priceUSD: val, lastUpdated: today } : item
                                    )
                                  );
                                }}
                                className="w-24 px-2 py-1 border border-[#DDD4C4] rounded-sm"
                              />
                            </td>
                            <td className="p-3.5">
                              <input
                                type="number"
                                placeholder="—"
                                value={p.promoPriceUSD ?? ""}
                                onChange={(e) => {
                                  const val = e.target.value ? Number(e.target.value) : null;
                                  setProducts((prev) =>
                                    prev.map((item) => (item.id === p.id ? { ...item, promoPriceUSD: val } : item))
                                  );
                                }}
                                className="w-24 px-2 py-1 border border-[#DDD4C4] rounded-sm"
                              />
                            </td>
                            <td className="p-3.5 text-[#736B5F]">${p.factoryCostUSD} (Admin only)</td>
                            <td className="p-3.5">
                              <button
                                onClick={() =>
                                  setProducts((prev) =>
                                    prev.map((item) =>
                                      item.id === p.id ? { ...item, available: !item.available } : item
                                    )
                                  )
                                }
                                className={`px-2.5 py-1 rounded-xs font-medium ${
                                  p.available ? "bg-emerald-100 text-emerald-900" : "bg-stone-200 text-stone-700"
                                }`}
                              >
                                {p.available ? "Available" : "Unavailable"}
                              </button>
                            </td>
                            <td className="p-3.5">
                              <button
                                onClick={() => setProducts((prev) => prev.filter((item) => item.id !== p.id))}
                                className="text-red-700 hover:underline inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === "enquiries" && (
                <div className="bg-white border border-[#E4DAC8] rounded-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F2ECE0] text-[#2C2925] uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Ref #</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">Client</th>
                        <th className="p-3.5">Destination</th>
                        <th className="p-3.5">Item / Brief</th>
                        <th className="p-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE9DC]">
                      {enquiries.map((enq) => (
                        <tr key={enq.id}>
                          <td className="p-3.5 font-mono font-semibold">{enq.id}</td>
                          <td className="p-3.5">{enq.date}</td>
                          <td className="p-3.5">
                            <div className="font-medium text-[#171614]">{enq.customerName}</div>
                            <div className="text-[#736B5F]">{enq.email}</div>
                          </td>
                          <td className="p-3.5">
                            {enq.country} · {enq.cityPostcode}
                          </td>
                          <td className="p-3.5 max-w-xs">
                            <div className="font-medium">{enq.productName}</div>
                            <div className="text-[#736B5F] truncate">{enq.notes}</div>
                          </td>
                          <td className="p-3.5">
                            <select
                              value={enq.status}
                              onChange={(e) =>
                                setEnquiries((prev) =>
                                  prev.map((item) =>
                                    item.id === enq.id ? { ...item, status: e.target.value } : item
                                  )
                                )
                              }
                              className="px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm"
                            >
                              <option>New Enquiry</option>
                              <option>New Project Brief</option>
                              <option>Under Review</option>
                              <option>Quotation Sent</option>
                              <option>Confirmed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === "orders" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form
                    onSubmit={handleCreateOrder}
                    className="lg:col-span-5 bg-white border border-[#E4DAC8] p-6 rounded-sm space-y-3"
                  >
                    <h2 className="font-serif text-xl text-[#171614]">Create New Tracked Order</h2>
                    <input
                      required
                      type="text"
                      placeholder="Order Number (e.g. FFH-ORD-1002)"
                      value={newOrderForm.orderNumber}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, orderNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Customer Email"
                      value={newOrderForm.email}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, email: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Customer Name"
                      value={newOrderForm.customerName}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, customerName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Destination (e.g. Berlin, Germany)"
                      value={newOrderForm.destination}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, destination: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Items Summary"
                      value={newOrderForm.itemsSummary}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, itemsSummary: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Carrier"
                        value={newOrderForm.carrier}
                        onChange={(e) => setNewOrderForm({ ...newOrderForm, carrier: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Tracking Number"
                        value={newOrderForm.trackingNumber}
                        onChange={(e) => setNewOrderForm({ ...newOrderForm, trackingNumber: e.target.value })}
                        className="px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Estimated Delivery (when confirmed)"
                      value={newOrderForm.estimatedDelivery}
                      onChange={(e) => setNewOrderForm({ ...newOrderForm, estimatedDelivery: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#171614] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium rounded-sm"
                    >
                      Create Tracked Order
                    </button>
                  </form>

                  <div className="lg:col-span-7 bg-white border border-[#E4DAC8] p-6 rounded-sm space-y-4">
                    <h2 className="font-serif text-xl text-[#171614]">Update Order Status &amp; Milestones</h2>
                    <div className="flex flex-wrap gap-2">
                      {orders.map((o) => (
                        <button
                          key={o.orderNumber}
                          onClick={() => setSelectedOrderId(o.orderNumber)}
                          className={`px-3 py-1.5 rounded-sm text-xs font-mono ${
                            selectedOrderId === o.orderNumber
                              ? "bg-[#171614] text-white"
                              : "bg-[#FAF8F5] border border-[#D8CEBC] text-[#171614]"
                          }`}
                        >
                          {o.orderNumber}
                        </button>
                      ))}
                    </div>

                    {(() => {
                      const activeOrd = orders.find((o) => o.orderNumber === selectedOrderId) || orders[0];
                      if (!activeOrd) return null;
                      return (
                        <div className="space-y-4 pt-2">
                          <div className="text-xs bg-[#FAF8F5] p-3.5 rounded-sm border border-[#EAE2D3]">
                            <div>
                              <strong>Client:</strong> {activeOrd.customerName} ({activeOrd.email})
                            </div>
                            <div>
                              <strong>Current Stage:</strong> {ORDER_STAGES[activeOrd.currentStageIndex]}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                              Progress Note for Customer Timeline
                            </label>
                            <input
                              type="text"
                              value={progressNote}
                              onChange={(e) => setProgressNote(e.target.value)}
                              placeholder="e.g. Inspection photos approved; container booked for departure."
                              className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {ORDER_STAGES.map((st, idx) => (
                              <button
                                key={st}
                                onClick={() => updateOrderStage(activeOrd.orderNumber, idx)}
                                className={`text-left px-3 py-2 rounded-sm text-xs border transition ${
                                  idx === activeOrd.currentStageIndex
                                    ? "bg-[#C5A059] text-[#141311] border-[#9E7B3B] font-semibold"
                                    : "bg-[#FAF8F5] hover:bg-[#EFE9DC] border-[#E2D9C8] text-[#2C2925]"
                                }`}
                              >
                                {idx + 1}. {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {adminTab === "homepage" && (
                <div className="bg-white border border-[#E4DAC8] p-6 rounded-sm max-w-2xl space-y-4">
                  <h2 className="font-serif text-xl text-[#171614]">Homepage Hero Banner Copy</h2>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Main Headline
                    </label>
                    <input
                      type="text"
                      value={heroHeadline}
                      onChange={(e) => setHeroHeadline(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Supporting Text
                    </label>
                    <textarea
                      rows={3}
                      value={heroSubtext}
                      onChange={(e) => setHeroSubtext(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D8CEBC] rounded-sm text-sm"
                    />
                  </div>
                  <p className="text-xs text-[#736B5F]">
                    Changes apply immediately to the homepage preview in this session.
                  </p>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-[#DFD5C3] rounded-sm max-w-4xl w-full overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E0D3] bg-white">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#9E7B3B] font-semibold">
                  {activeProduct.category} · {activeProduct.subCategory} · Sample Item
                </span>
                <h2 className="font-serif text-2xl text-[#171614]">{activeProduct.name}</h2>
              </div>
              <button
                onClick={() => setActiveProduct(null)}
                className="p-2 rounded-full hover:bg-[#EFE9DC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              <div className="space-y-3">
                <img
                  src={activeProduct.images[0]}
                  alt={activeProduct.name}
                  className="w-full aspect-[4/3] object-cover rounded-sm bg-[#EFE9DC]"
                />
                <div className="text-xs text-[#736B5F]">
                  Supplier Ref: <strong>{activeProduct.supplierRef}</strong> · Lead Time:{" "}
                  <strong>{activeProduct.leadTime}</strong> · Updated {activeProduct.lastUpdated}
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <p className="text-[#3B362F] leading-relaxed">{activeProduct.description}</p>

                <div className="space-y-1.5 text-xs border-t border-[#E7E0D3] pt-3">
                  <div>
                    <strong className="text-[#171614]">Materials:</strong>{" "}
                    {activeProduct.materials.join(", ")}
                  </div>
                  <div>
                    <strong className="text-[#171614]">Dimensions:</strong> {activeProduct.dimensions}
                  </div>
                  <div>
                    <strong className="text-[#171614]">Available Colours / Finishes:</strong>{" "}
                    {activeProduct.colours.join(", ")}
                  </div>
                  <div>
                    <strong className="text-[#171614]">Customisation:</strong>{" "}
                    {activeProduct.customisation}
                  </div>
                </div>

                <div className="p-4 bg-[#F2ECE0] rounded-sm border border-[#E2D9C8]">
                  {activeProduct.customQuoteOnly ? (
                    <div className="font-serif text-xl text-[#171614]">Custom Quotation Required</div>
                  ) : (
                    <div>
                      <div className="font-serif text-2xl font-semibold text-[#171614]">
                        {formatMoney(getDisplayPriceUSD(activeProduct) || activeProduct.priceUSD)}
                      </div>
                      {activeProduct.wholesalePriceUSD && (
                        <div className="text-xs text-[#5C564E] mt-1">
                          Wholesale tier reference: {formatMoney(activeProduct.wholesalePriceUSD)} (MOQ:{" "}
                          {activeProduct.moq || 1})
                        </div>
                      )}
                      <div className="text-[11px] text-[#736B5F] mt-1">
                        Shipping, customs duties, and destination VAT are not auto-added; request a delivered quote for your city.
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => {
                      const prodName = activeProduct.name;
                      setActiveProduct(null);
                      openQuoteModal(prodName);
                    }}
                    className="flex-1 py-3 px-4 bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium rounded-sm"
                  >
                    Request a Quote
                  </button>
                  {!activeProduct.customQuoteOnly && activeProduct.available && (
                    <button
                      onClick={() => {
                        addToCart(activeProduct);
                        setActiveProduct(null);
                      }}
                      className="py-3 px-4 border border-[#171614] text-[#171614] text-xs uppercase tracking-wider font-medium rounded-sm hover:bg-[#EFE9DC]"
                    >
                      Add to Bag
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-[#DFD5C3] rounded-sm max-w-2xl w-full p-6 sm:p-8 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E0D3] mb-5">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#9E7B3B] font-semibold">
                  International Sourcing Enquiry
                </span>
                <h2 className="font-serif text-2xl text-[#171614]">Request a Quote</h2>
              </div>
              <button onClick={() => setQuoteModalOpen(false)} className="p-2 rounded-full hover:bg-[#EFE9DC]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {quoteSubmittedRef ? (
              <div className="p-6 bg-white border border-[#C5A059] rounded-sm space-y-3">
                <div className="flex items-center gap-2 text-base font-semibold text-[#171614]">
                  <CheckCircle2 className="w-5 h-5 text-[#9E7B3B]" />
                  Enquiry Submitted — Reference: {quoteSubmittedRef}
                </div>
                <p className="text-sm text-[#4B453C]">
                  Your quote request has been recorded for <strong>Sales@foshanfurniturehub.store</strong> and an acknowledgement summary prepared for <strong>{quoteForm.email}</strong>.
                </p>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setQuoteSubmittedRef(null)}
                    className="px-4 py-2 bg-[#171614] text-white text-xs uppercase tracking-wider rounded-sm"
                  >
                    New Quote
                  </button>
                  <button
                    onClick={() => setQuoteModalOpen(false)}
                    className="px-4 py-2 border border-[#D4CBB9] text-xs uppercase tracking-wider rounded-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4 text-sm">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Select Product or Sourcing Item
                  </label>
                  <select
                    value={quoteForm.productName}
                    onChange={(e) => setQuoteForm({ ...quoteForm, productName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                  >
                    <option value="">General / Custom Furniture Sourcing</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={quoteForm.customerName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, customerName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Country *
                    </label>
                    <select
                      value={quoteForm.country}
                      onChange={(e) => setQuoteForm({ ...quoteForm, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                    >
                      {TARGET_MARKETS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                      <option value="Other International">Other International</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Delivery City / Postcode *
                    </label>
                    <input
                      required
                      type="text"
                      value={quoteForm.cityPostcode}
                      onChange={(e) => setQuoteForm({ ...quoteForm, cityPostcode: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      Quantity *
                    </label>
                    <input
                      required
                      type="number"
                      min={1}
                      value={quoteForm.quantity}
                      onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Custom Dimensions Requested
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Width 280 cm, custom marble finish"
                    value={quoteForm.customDimensions}
                    onChange={(e) => setQuoteForm({ ...quoteForm, customDimensions: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Reference Image Upload
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setQuoteForm({
                        ...quoteForm,
                        referenceFileName: e.target.files?.[0]?.name || "",
                      })
                    }
                    className="w-full text-xs text-[#5C564E] file:mr-3 file:py-2 file:px-3 file:rounded-sm file:border file:border-[#D4CBB9] file:bg-white file:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    Additional Instructions
                  </label>
                  <textarea
                    rows={3}
                    value={quoteForm.notes}
                    onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8CEBC] rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#171614] hover:bg-[#2C2925] text-[#FAF8F5] text-xs uppercase tracking-wider font-semibold rounded-sm transition"
                >
                  Send Quote Enquiry to Sales@foshanfurniturehub.store
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-[#FAF8F5] w-full max-w-md h-full p-6 overflow-y-auto flex flex-col justify-between border-l border-[#E4DAC8]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E7E0D3] mb-5">
                <h2 className="font-serif text-xl text-[#171614] capitalize">
                  {drawerOpen === "cart" && "Shopping Bag"}
                  {drawerOpen === "wishlist" && "Saved Wishlist"}
                  {drawerOpen === "compare" && "Product Comparison"}
                </h2>
                <button onClick={() => setDrawerOpen(null)} className="p-1.5 rounded-full hover:bg-[#EFE9DC]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {drawerOpen === "cart" && (
                <div className="space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-sm text-[#5C564E]">Your shopping bag is currently empty.</p>
                  ) : (
                    <>
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3 bg-white p-3 rounded-sm border border-[#EAE2D3] items-center"
                        >
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xs" />
                          <div className="flex-1 min-w-0">
                            <div className="font-serif text-sm font-medium truncate">{item.name}</div>
                            <div className="text-xs text-[#5C564E]">
                              Qty: {item.qty} · {formatMoney(item.unitUSD * item.qty)}
                            </div>
                          </div>
                          <button
                            onClick={() => setCart((prev) => prev.filter((c) => c.id !== item.id))}
                            className="text-xs text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <div className="pt-4 border-t border-[#E7E0D3] text-sm space-y-2">
                        <div className="flex justify-between font-semibold">
                          <span>Items Subtotal (Excl. Shipping/Tax)</span>
                          <span>{formatMoney(cartTotalUSD)}</span>
                        </div>
                        <p className="text-xs text-[#736B5F]">
                          Payment processing is not active until a payment provider is connected. Submit a quote to confirm final pricing and freight.
                        </p>
                        <button
                          onClick={() => setCheckoutNotice(true)}
                          className="w-full py-2.5 bg-[#171614] text-white text-xs uppercase tracking-wider rounded-sm mt-2"
                        >
                          Proceed to Checkout / Quote
                        </button>
                        {checkoutNotice && (
                          <div className="p-3 bg-[#F2ECE0] border border-[#C5A059] text-xs rounded-sm">
                            Live card checkout will activate once a payment gateway is connected. Use{" "}
                            <button
                              onClick={() => {
                                setDrawerOpen(null);
                                openQuoteModal(cart.map((i) => i.name).join(", "));
                              }}
                              className="underline font-semibold"
                            >
                              Request a Quote
                            </button>{" "}
                            to confirm your order.
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {drawerOpen === "wishlist" && (
                <div className="space-y-3">
                  {wishlist.length === 0 ? (
                    <p className="text-sm text-[#5C564E]">No saved pieces yet.</p>
                  ) : (
                    wishlist.map((id) => {
                      const prod = products.find((p) => p.id === id);
                      if (!prod) return null;
                      return (
                        <div key={id} className="bg-white p-3 rounded-sm border border-[#EAE2D3] flex items-center justify-between gap-2">
                          <div>
                            <div className="font-serif text-sm font-medium">{prod.name}</div>
                            <div className="text-xs text-[#5C564E]">
                              {prod.customQuoteOnly ? "Custom Quote" : formatMoney(prod.priceUSD)}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setDrawerOpen(null);
                              openQuoteModal(prod.name);
                            }}
                            className="px-3 py-1.5 bg-[#171614] text-white text-[11px] uppercase tracking-wider rounded-sm"
                          >
                            Quote
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {drawerOpen === "compare" && (
                <div className="space-y-4">
                  {compareIds.length === 0 ? (
                    <p className="text-sm text-[#5C564E]">Select up to 3 products in the catalogue to compare.</p>
                  ) : (
                    compareIds.map((id) => {
                      const prod = products.find((p) => p.id === id);
                      if (!prod) return null;
                      return (
                        <div key={id} className="bg-white p-4 rounded-sm border border-[#EAE2D3] text-xs space-y-1.5">
                          <div className="flex justify-between items-start">
                            <span className="font-serif text-sm font-semibold text-[#171614]">{prod.name}</span>
                            <button onClick={() => toggleCompare(id)} className="text-[#736B5F]">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div>
                            <strong>Price:</strong>{" "}
                            {prod.customQuoteOnly ? "Custom Quote" : formatMoney(prod.priceUSD)}
                          </div>
                          <div>
                            <strong>Dimensions:</strong> {prod.dimensions}
                          </div>
                          <div>
                            <strong>Materials:</strong> {prod.materials.join(", ")}
                          </div>
                          <div>
                            <strong>Lead Time:</strong> {prod.leadTime}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#141311] text-[#D5CEBF] border-t border-[#2A2723] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
          <div className="space-y-3">
            <div className="font-serif text-lg tracking-[0.16em] text-[#FAF8F5]">
              FOSHAN FURNITURE HUB
            </div>
            <p className="text-[#A8A092] leading-relaxed">
              International furniture sourcing, home interiors, and custom furnishing connecting global buyers with China’s furniture manufacturing sector.
            </p>
            <div className="pt-1 text-[#E5C98B]">Sales@foshanfurniturehub.store</div>
            <div>www.foshanfurniturehub.store</div>
          </div>

          <div className="space-y-2">
            <div className="uppercase tracking-widest text-[#FAF8F5] font-semibold mb-3">
              Navigation
            </div>
            {([
              ["Home", () => navigateTo("home")],
              ["Furniture Catalogue", () => navigateTo("catalogue", { category: "All" })],
              ["Luxury Interiors", () => navigateTo("projects")],
              ["Track Your Order", () => navigateTo("track-order")],
              ["About Us", () => navigateTo("about")],
              ["Contact & FAQ", () => navigateTo("contact")],
              ["Admin Dashboard", () => navigateTo("admin")],
          ] as Array<[string, () => void]>).map(([label, fn]) => (



              <button key={label} onClick={fn} className="block hover:text-[#C5A059] transition">
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="uppercase tracking-widest text-[#FAF8F5] font-semibold mb-3">
              Categories
            </div>
            {Object.keys(CATEGORIES_TREE).map((cat) => (
              <button
                key={cat}
                onClick={() => navigateTo("catalogue", { category: cat })}
                className="block hover:text-[#C5A059] transition"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div className="uppercase tracking-widest text-[#FAF8F5] font-semibold mb-3">
              Markets &amp; Disclosures
            </div>
            <p className="text-[#A8A092] leading-relaxed">
              Serving US, UK, EU &amp; UAE markets. Sample products and indicative figures are shown for demonstration; shipping, duties, and VAT are quoted per destination.
            </p>
            <button
              onClick={() => openQuoteModal("")}
              className="inline-block mt-2 px-4 py-2.5 bg-[#C5A059] text-[#141311] font-semibold uppercase tracking-wider rounded-sm"
            >
              Request a Quote
            </button>
          </div>
        </div>

        <div className="border-t border-[#24211D] py-5 px-4 sm:px-6 text-center text-[11px] text-[#8E8679]">
          © 2026 Foshan Furniture Hub · www.foshanfurniturehub.store · Sales@foshanfurniturehub.store

        </div>
      </footer>
    </div>
  );
}
