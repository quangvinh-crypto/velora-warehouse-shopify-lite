export interface LiteSkuRow {
  Sku: string;
  Title: string;
  Category: string;
  PackSizeLabel: string;
  CentralCartons: number;
  ShopifyBufferCartons: number;
  OnlineWebCartons: number;
  CartonPriceEur: string;
  StatusTone: "healthy" | "low" | "sold_out";
  StatusLabel: string;
  ImageSrc: string;
  ImageAlt: string;
}

export interface LiteBatchRow {
  LotNumber: string;
  Sku: string;
  ProductTitle: string;
  BinLocation: string;
  ExpiryDate: string;
  Cartons: number;
  QcLabel: string;
}

export const LiteCatalogRows: readonly LiteSkuRow[] = [
  {
    Sku: "VB-SOY-500",
    Title: "Velora Brew Artisan Light Soy Sauce 500ml",
    Category: "Sauces & Spices",
    PackSizeLabel: "1 carton = 24 bottles",
    CentralCartons: 89,
    ShopifyBufferCartons: 11,
    OnlineWebCartons: 11,
    CartonPriceEur: "€97.92",
    StatusTone: "healthy",
    StatusLabel: "Synced (> 3 ctns)",
    ImageSrc: "/assets/velora-soy.jpg",
    ImageAlt: "Velora Brew Artisan Light Soy Sauce 500ml glass bottle",
  },
  {
    Sku: "SS-CHILI-250",
    Title: "Solara Spice Sweet-Heat Chili Sauce 250g",
    Category: "Sauces & Spices",
    PackSizeLabel: "1 carton = 24 bottles",
    CentralCartons: 94,
    ShopifyBufferCartons: 2,
    OnlineWebCartons: 2,
    CartonPriceEur: "€52.56",
    StatusTone: "low",
    StatusLabel: "Low Alert (2 ctns)",
    ImageSrc: "/assets/solara-chili.jpg",
    ImageAlt: "Solara Spice Sweet-Heat Chili Sauce 250g bottle",
  },
  {
    Sku: "KF-RAMEN-140",
    Title: "KoraFire Spicy Roasted Ramen 140g",
    Category: "Rice & Noodles",
    PackSizeLabel: "1 carton = 40 pouches",
    CentralCartons: 65,
    ShopifyBufferCartons: 9,
    OnlineWebCartons: 3,
    CartonPriceEur: "€74.00",
    StatusTone: "healthy",
    StatusLabel: "Pending Sync",
    ImageSrc: "/assets/korafire-ramen.jpg",
    ImageAlt: "KoraFire Spicy Roasted Ramen 140g pouch",
  },
  {
    Sku: "CP-COCO-400",
    Title: "CocoPure Organic Coconut Milk 400ml",
    Category: "Sauces & Spices",
    PackSizeLabel: "1 carton = 24 cans",
    CentralCartons: 8,
    ShopifyBufferCartons: 0,
    OnlineWebCartons: 0,
    CartonPriceEur: "€58.80",
    StatusTone: "sold_out",
    StatusLabel: "Sold Out (0 ctns)",
    ImageSrc: "/assets/cocopure-milk.jpg",
    ImageAlt: "CocoPure Organic Coconut Milk 400ml tin can",
  },
  {
    Sku: "OC-PHO-065",
    Title: "Orienta Craft Five-Spice Pho Noodles 65g",
    Category: "Rice & Noodles",
    PackSizeLabel: "1 carton = 30 pouches",
    CentralCartons: 98,
    ShopifyBufferCartons: 16,
    OnlineWebCartons: 16,
    CartonPriceEur: "€28.50",
    StatusTone: "healthy",
    StatusLabel: "Synced (> 3 ctns)",
    ImageSrc: "/assets/orienta-pho.jpg",
    ImageAlt: "Orienta Craft Five-Spice Pho Noodles 65g pouch",
  },
  {
    Sku: "UP-SHII-200",
    Title: "UmamiPeak Sun-Dried Shiitake 200g",
    Category: "Dry & Mushroom",
    PackSizeLabel: "1 carton = 20 pouches",
    CentralCartons: 48,
    ShopifyBufferCartons: 8,
    OnlineWebCartons: 8,
    CartonPriceEur: "€118.00",
    StatusTone: "healthy",
    StatusLabel: "Synced (> 3 ctns)",
    ImageSrc: "/assets/umamipeak-shiitake.jpg",
    ImageAlt: "UmamiPeak Sun-Dried Shiitake 200g zip pouch",
  },
  {
    Sku: "HB-GYOZA-600",
    Title: "HarborBite King Prawn & Pork Dumplings 600g",
    Category: "Frozen Foods",
    PackSizeLabel: "1 carton = 12 bags",
    CentralCartons: 54,
    ShopifyBufferCartons: 10,
    OnlineWebCartons: 10,
    CartonPriceEur: "€82.80",
    StatusTone: "healthy",
    StatusLabel: "Synced (> 3 ctns)",
    ImageSrc: "/assets/harborbite-dumplings.jpg",
    ImageAlt: "HarborBite King Prawn and Pork Dumplings 600g frozen bag",
  },
  {
    Sku: "HL-OOLONG-320",
    Title: "Highland Leaf Roasted Oolong Tea 320ml",
    Category: "Tea & Beverages",
    PackSizeLabel: "1 carton = 24 cans",
    CentralCartons: 55,
    ShopifyBufferCartons: 14,
    OnlineWebCartons: 14,
    CartonPriceEur: "€33.60",
    StatusTone: "healthy",
    StatusLabel: "Synced (> 3 ctns)",
    ImageSrc: "/assets/highland-oolong.jpg",
    ImageAlt: "Highland Leaf Roasted Oolong Tea 320ml can",
  },
] as const;

export const LiteBatchLedgerRows: readonly LiteBatchRow[] = [
  {
    LotNumber: "LOT-VB-2607",
    Sku: "VB-SOY-500",
    ProductTitle: "Velora Brew Artisan Light Soy Sauce 500ml",
    BinLocation: "WH-A01-R01",
    ExpiryDate: "2027-02-18",
    Cartons: 29,
    QcLabel: "FEFO Priority #1",
  },
  {
    LotNumber: "LOT-VB-2611",
    Sku: "VB-SOY-500",
    ProductTitle: "Velora Brew Artisan Light Soy Sauce 500ml",
    BinLocation: "WH-A01-R02",
    ExpiryDate: "2027-11-30",
    Cartons: 60,
    QcLabel: "QC Passed",
  },
  {
    LotNumber: "LOT-SS-2608",
    Sku: "SS-CHILI-250",
    ProductTitle: "Solara Spice Sweet-Heat Chili Sauce 250g",
    BinLocation: "WH-A02-R01",
    ExpiryDate: "2027-08-15",
    Cartons: 94,
    QcLabel: "QC Passed",
  },
  {
    LotNumber: "LOT-KF-2609",
    Sku: "KF-RAMEN-140",
    ProductTitle: "KoraFire Spicy Roasted Ramen 140g",
    BinLocation: "WH-B01-R01",
    ExpiryDate: "2027-06-20",
    Cartons: 65,
    QcLabel: "QC Passed",
  },
  {
    LotNumber: "LOT-HB-2610",
    Sku: "HB-GYOZA-600",
    ProductTitle: "HarborBite King Prawn & Pork Dumplings 600g",
    BinLocation: "WH-C01-COLD",
    ExpiryDate: "2027-03-10",
    Cartons: 54,
    QcLabel: "Cold-Chain Verified",
  },
] as const;
