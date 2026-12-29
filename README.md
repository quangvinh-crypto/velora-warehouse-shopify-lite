# Velora Lite — Free MIT B2B Warehouse (WMS), FEFO Inventory & Shopify Stock Sync Starter

![Velora B2B Warehouse Management & Shopify Inventory Sync Dashboard](./docs/preview-hero.png)

**Velora Lite** is a clean, lightning-fast, zero-JS static **Astro 5 + Tailwind CSS v4 + TypeScript** starter dashboard for **B2B warehouse inventory tracking**, **FEFO batch visibility**, and **Shopify carton buffer monitoring**.

- **Lite Live Demo (MIT Free):** [https://velora-warehouse-shopify-lite.vercel.app](https://velora-warehouse-shopify-lite.vercel.app)
- **Pro Interactive UI Kit Demo:** [https://velora-warehouse-shopify-pro.vercel.app](https://velora-warehouse-shopify-pro.vercel.app)
- **Full-Stack Node.js + SQLite 3 ERP Live Demo:** [https://velora-warehouse-shopify-fullstack.vercel.app](https://velora-warehouse-shopify-fullstack.vercel.app) *(Demo login: `admin@v-warehouse.io` / `Warehouse@2026!`)*
- **Unlock Velora Pro 2-in-1 Bundle ($97 One-Time · Unlimited Client Projects):** [https://buy.polar.sh/polar_cl_z524ORIK76J1Pow7ACk3hiplgNSo5o1h0U0uo2jtds9](https://buy.polar.sh/polar_cl_z524ORIK76J1Pow7ACk3hiplgNSo5o1h0U0uo2jtds9)

---

## Lite vs. Pro Comparison (2-in-1 Full-Stack + UI Kit Bundle)

| Capability | Velora Lite (Free · MIT) | Velora Pro 2-in-1 Bundle ($97 · Commercial Unlimited) |
| :--- | :---: | :---: |
| **Astro 5 + Tailwind CSS v4 + Strict TypeScript** | Included | Included (+ React 19 Interactive ERP State Engine) |
| **Full-Stack Node.js SSR + 22-Table SQLite 3 Database** | — | **Included** (24 REST APIs, `scrypt` HttpOnly Session Auth & CSRF) |
| **Shopify Admin GraphQL `2025-01` Live Sync Client** | — | **Included** (`inventorySetQuantities` + HMAC-SHA256 Webhook Receiver) |
| **Static Overview, Stock & Shopify Buffer Tables** | 3 Static Pages + `404` | **13+ Interactive ERP Views + 5 Centered Wide Modals** |
| **Isolated External Supplier Portal (`/supplier`)** | — | **Included** (Dynamic-column manifests & QC defect photo evidence) |
| **Controlled Shopify Sync & Live Storefront Modal** | Read-only preview table | **Interactive Carton Allocation + 8-Toggle SEO Sync Mask + Storefront Modal** |
| **Central FEFO Engine, 4-Eyes Adjustments & B2B Invoices** | Static batch list | **Automated FEFO Lot Deduction, 4-Eyes Approvals, B2B Invoices & Print PDF** |
| **4-Tier RBAC, Landed-Cost Masking & SHA-256 Audit Vault** | — | **Included** (`[*** MASKED ***]` cost hiding, Token v+1 ban, Hash-Chain Audit) |
| **Camera Barcode Scanner & `Ctrl+K` Omnisearch** | — | **Included** |
| **Color Theme Skins & Bilingual `EN / VI` Switch** | 1 Skin (`Ocean Navy`) | **4 Built-In B2B Skins** (`Ocean Navy`, `Emerald Port`, `Indigo ERP`, `Cobalt Steel`) + `EN / VI` |
| **Automated Vitest Suite & Deployment Guides** | — | **Included** (27 Full-Stack + 20 UI Kit Vitest tests + `BUYER_GUIDE.md`) |

---

## Quick Start

```bash
npm install
npm run dev
```

- Local development: `http://localhost:4321`
- TypeScript & Astro check: `npm run check`
- Static production build: `npm run build`

---

## Keywords & Use Cases

Built for developers and agencies building **B2B warehouse management systems (WMS)**, **Shopify inventory sync dashboards**, **FEFO lot expiry trackers** (F&B, cosmetics, pharmaceuticals), **wholesale B2B order portals**, and **external supplier quality-control (QC) portals**.

---

## AI Assistant Customization Guide

Open this repository in **Antigravity, Cursor, Claude Code, or GitHub Copilot** (`AGENTS.md` is auto-loaded) and run:

```text
Read AGENTS.md, src/Config/SiteConfig.ts, and src/Config/LiteSampleData.ts. Update BrandTitle to "Apex Logistics", set ShowProUpgradeBanner to false, and replace the sample SKU rows in LiteSampleData.ts with our electronics warehouse catalog, then run npm run check && npm run build.
```
