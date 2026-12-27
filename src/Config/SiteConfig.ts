export interface LiteSiteConfig {
  ProductName: string;
  BrandTitle: string;
  BrandSubtitle: string;
  Tagline: string;
  SiteUrl: string;
  ShowProUpgradeBanner: boolean;
  ProLiveDemoUrl: string;
  ProUpgradeUrl: string;
  ProPriceUsd: number;
}

export const SiteConfig: LiteSiteConfig = {
  ProductName: "Velora Lite — B2B Warehouse & Shopify Inventory Starter",
  BrandTitle: "VELORA",
  BrandSubtitle: "WAREHOUSE LITE",
  Tagline:
    "Clean Astro 5 + Tailwind CSS v4 static starter dashboard for B2B warehouse stock monitoring and Shopify buffer visibility.",
  SiteUrl: "https://velora-warehouse-shopify-lite.vercel.app",
  ShowProUpgradeBanner: true,
  ProLiveDemoUrl: "https://velora-warehouse-shopify-pro.vercel.app",
  ProUpgradeUrl: "https://polar.sh/vinhcraft-templates",
  ProPriceUsd: 97,
};
