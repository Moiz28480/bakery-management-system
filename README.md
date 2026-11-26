# BakeryPOS - Bakery Management System

A modern, responsive, and full-featured Point of Sale (POS) and inventory management web application built for bakery operations. BakeryPOS streamlines order taking, real-time inventory tracking, customer relationships, catalog categorization, and invoicing into an intuitive, high-performance interface.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Architecture & Directory Structure](#project-architecture--directory-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Core Modules](#core-modules)
  - [Authentication & Security](#authentication--security)
  - [Dashboard & Analytics](#dashboard--analytics)
  - [Item Catalog & Stock Management](#item-catalog--stock-management)
  - [Category Management](#category-management)
  - [Order Processing](#order-processing)
  - [Invoicing](#invoicing)
  - [Customer Management](#customer-management)
- [API & Query Integration Layer](#api--query-integration-layer)
- [Contributing](#contributing)

---

## Overview

BakeryPOS is engineered to deliver a seamless management experience for bakeries of all sizes. The platform connects front-of-house staff, kitchen production, and back-office accounting with real-time data synchronization, responsive layouts, and robust offline-resilient state handling.

---

## Key Features

- **Intuitive Point of Sale (POS)**: Rapid order creation with live search, category browsing, custom item pricing, and instant VAT calculations.
- **Dynamic Catalog & Tab Filtering**: Categorized items with live item counts, keyword fallback resolution, and badges for "Home-made" vs. "Bought" items.
- **Real-Time Stock Tracking**: Adjust and monitor inventory counts with built-in stock level alerts.
- **Automated Invoicing**: Printable and downloadable invoices with itemized totals, VAT breakdown, payment status, and bakery branding.
- **Customer CRM**: Maintain customer profiles, multiple delivery addresses, order history, and contact records.
- **Business Analytics**: Visual sales performance curves, revenue indicators, order volumes, and top-selling items powered by ApexCharts.
- **Unified Application Layout**: Single-instance header and sidebar architecture across all authenticated routes with zero layout shift.
- **Enterprise-Grade Auth**: Email verification, secure OTP verification with countdown timer, JWT storage, and automatic refresh token rotation.

---

## Tech Stack

### Frontend & UI
- **React 19**: Modern declarative UI library with concurrent rendering capabilities.
- **Vite 8**: Next-generation frontend build tooling and lightning-fast Hot Module Replacement (HMR).
- **Material-UI (MUI)**: Custom-themed component system styled with Emotion.
- **ApexCharts (`apexcharts`)**: Interactive business performance charts and telemetry visualization.
- **React Router (v7)**: Route configuration with nested layout routes and protected route wrappers.
- **React Toastify**: Non-intrusive notification system with custom brand styling.
- **SVGR (`vite-plugin-svgr`)**: High-performance inline SVG icons.

### State & API Management
- **TanStack React Query (v5)**: Asynchronous server-state management, intelligent cache invalidation, and custom hooks.
- **Axios**: HTTP client equipped with request interceptors, Bearer token injection, FormData boundary handling, and concurrency request queuing on 401 token refresh.

---

## Project Architecture & Directory Structure

```text
Final-Project/
├── .env.example                  # Root environment template
├── .gitignore                    # Root git ignore definitions
├── README.md                     # Root project documentation
└── my-app/                       # Main React application source
    ├── public/                   # Public static assets & favicons
    ├── src/
    │   ├── assets/               # Brand images, icons, GIFs, and SVGs
    │   │   ├── image/            # Product photos, icons, and illustrations
    │   │   └── svgs/             # Vector icons (stepper, chevron, actions)
    │   ├── components/           # Reusable UI component modules
    │   │   ├── common-components/# Global layout, dialogs, inputs, toasts
    │   │   ├── create-order-components/
    │   │   ├── customer-detail-components/
    │   │   ├── customer-list-components/
    │   │   ├── dashboard-components/
    │   │   ├── email-verify-components/
    │   │   ├── invoice-detail-components/
    │   │   ├── invoice-list-components/
    │   │   ├── item-categories-components/
    │   │   ├── item-list-components/
    │   │   ├── login-components/
    │   │   ├── order-detail-components/
    │   │   ├── order-list-components/
    │   │   └── otp-components/
    │   ├── context/              # Theme configuration & domain context providers
    │   │   ├── theme.js          # Centralized MUI design tokens & variants
    │   │   └── ...               # Context state providers (Login, Orders, etc.)
    │   ├── pages/                # Route page components
    │   │   ├── create-order/     # New order creation screen
    │   │   ├── customer-detail/  # Customer profile & address management
    │   │   ├── customer-list/    # Customer directory
    │   │   ├── dashboard/        # Executive overview & charts
    │   │   ├── invoice-detail/   # Printable invoice view
    │   │   ├── invoice-list/     # Invoices register
    │   │   ├── item-categories/  # Category maintenance
    │   │   ├── item-list/        # Catalog grid, cards, and modal dialogs
    │   │   ├── login/            # Login, Email verify, OTP, and Password reset
    │   │   ├── order-detail/     # Order summary and fulfillment status
    │   │   └── order-list/       # Orders data table with filters
    │   ├── routes/               # AppRoutes & protected layout routing
    │   ├── services/             # API client, endpoints, and React Query hooks
    │   │   ├── catalog/          # Items & catalog services, queries, helpers
    │   │   ├── category/         # Category services and hooks
    │   │   ├── client/           # Axios instance, token rotation, error types
    │   │   ├── customer/         # Customer and address services
    │   │   ├── dashboard/        # KPI analytics services
    │   │   ├── invoice/          # Invoicing queries and services
    │   │   ├── login/            # Authentication & verification services
    │   │   └── orders/           # Order placement & fulfillment services
    │   ├── App.jsx               # Application root component
    │   └── main.jsx              # DOM entrypoint & QueryClientProvider
    ├── .env.example              # Vite environment template
    ├── eslint.config.js          # ESLint configuration
    ├── package.json              # Project dependencies & scripts
    └── vite.config.js            # Vite build & proxy settings
```

---

## Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher (or `pnpm` / `yarn`)

---

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd Final-Project/my-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in `my-app/` by copying the example:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## Environment Variables

Configure the following keys in your `.env` file:

| Variable | Description | Default Example |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL for REST API endpoints | `http://130.162.179.114:4001/api` |
| `VITE_ASSET_BASE_URL` | Host URL for media and uploaded images | `http://130.162.179.114:4001` |

> In Vite development mode, requests are automatically proxied through `/api` to prevent CORS issues.

---

## Available Scripts

Inside `my-app/`, you can execute:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement |
| `npm run build` | Compiles and bundles production-ready assets into the `dist/` directory |
| `npm run preview` | Locally serves the production build for testing |
| `npm run lint` | Runs ESLint across the codebase to ensure code quality |

---

## Core Modules

### Authentication & Security
- **Email Verification**: Checks if the entered email exists in the database before allowing OTP dispatch.
- **OTP Verification**: Single-digit inputs with automatic focus switching, countdown timer, and resend trigger.
- **Session Management**: Transparent bearer token inclusion with interceptor-level refresh token rotation.

### Dashboard & Analytics
- Live KPI summary cards: Total Sales, Total Orders, Active Customers, and Low Stock inventory counts.
- Dynamic sales curve charts with responsive date-range filtering.
- Quick-access table displaying recent orders and fulfillment statuses.

### Item Catalog & Stock Management
- **Category Tabs**: Horizontal scrollable tabs with live count indicators for each category.
- **Item Cards**: High-definition thumbnail displays, item code, pricing, stock count, and distinction between "Home-made" and "Bought" goods.
- **Modals**:
  - **View Details**: Full specification view (code, category, VAT rate, price, production cost).
  - **Add Item**: Multipart upload with image preview, category selector, VAT rate, and unit price.
  - **Edit Item**: Controlled modification with non-destructive state synchronization.
  - **Update Stock**: Direct stock quantity adjustment dialog.
  - **Delete Item**: Destructive confirmation dialog with error explanations for items tied to existing orders.

### Category Management
- Create, modify, and delete product categories.
- Real-time catalog recalculation and item count aggregation.

### Order Processing
- **Order Placement**: Customer selector, interactive catalog picker with quantity steppers, itemized cart, VAT rates, and order total calculation.
- **Order Details**: Full audit trail, fulfillment status transitions, items list, and payment summaries.

### Invoicing
- Itemized billing summaries formatted for print and PDF export.
- Tax breakdown and company branding.

### Customer Management
- Centralized customer directory with contact information and order volume metrics.
- Multi-address customer profile support with billing and delivery designations.

---

## API & Query Integration Layer

The platform utilizes TanStack React Query for reliable asynchronous server communication:

- **Centralized Invalidation**: Mutations (`create`, `update`, `delete`) automatically invalidate and refetch affected query keys (`['catalog']`, `['categories']`, `['orders']`).
- **Normalized Error Handling**: Server errors (such as foreign key constraints or validation exceptions) are parsed through a unified error factory (`errorTypes.js`) and surfaced cleanly in modal dialogs and toasts via `onError` callbacks.

---

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Commit your modifications: `git commit -m 'Add your feature description'`
3. Verify the build and linting: `npm run build && npm run lint`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request.

---

## License

This project is developed as part of the Owasoft Internship Program. All rights reserved.
