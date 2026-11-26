# BakeryPOS - Frontend Application (`my-app`)

This directory contains the primary React 19 + Vite application for **BakeryPOS (Bakery Management System)**.

---

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy the example environment configuration:
   ```bash
   cp .env.example .env
   ```

   Verify your `.env` contains:
   ```env
   VITE_API_BASE_URL=http://130.162.179.114:4001/api
   VITE_ASSET_BASE_URL=http://130.162.179.114:4001
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Linting**:
   ```bash
   npm run lint
   ```

---

## Key Dependencies

- **UI & Layout**: `@mui/material`, `@emotion/react`, `@emotion/styled`
- **Routing**: `react-router-dom` (v7)
- **Data Fetching & Cache**: `@tanstack/react-query` (v5)
- **HTTP Client**: `axios`
- **Charts**: `apexcharts`
- **Toasts**: `react-toastify`
- **Inputs**: `react-otp-input`
- **SVGs**: `vite-plugin-svgr`

For comprehensive documentation, architecture breakdown, and module descriptions, please refer to the [Root README](../README.md).
