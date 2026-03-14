# SalesIQ — Sales Performance Dashboard

A modern, interactive sales dashboard built with React.js, featuring real-time filtering, animated charts, and sortable data tables.

## Features

- **4 Metric Cards** — Total Revenue, Orders, Customers, and Completed Sales with trend indicators
- **Interactive Line Chart** — Monthly sales data visualized via Recharts with smooth animations
- **Category Filter** — Filter all data by product category (Electronics, Clothing, Food & Beverage, Home & Garden, Sports)
- **Time Range Filter** — View data for the last 3, 6, or 12 months
- **Sortable Data Table** — 80 mock orders with pagination (10 per page), sortable by any column
- **Responsive Design** — Works on mobile (320px+), tablet, and desktop layouts

## Screenshot Description

The dashboard displays a dark-on-light, indigo-accented UI:
- **Top bar**: "⚡ SalesIQ" brand header with "last updated" date
- **Filter bar**: Pill-style buttons for category and time range
- **Metrics row**: 4 cards with large bold numbers, category-colored accent bars at the bottom, and ↑/↓ trend percentages
- **Line chart**: Multi-series line chart with a dark tooltip on hover, axis labels in `$Xk` format
- **Orders table**: Striped rows, color-coded status badges (green/yellow/blue/red), monospace order IDs

## Tech Stack

| Library       | Purpose          |
|---------------|------------------|
| React 18      | UI framework     |
| Recharts      | Charts           |
| CSS Modules   | Scoped styles    |

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Run tests
npm test -- --watchAll=false

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Dashboard/     # Root layout & state
│   ├── MetricCard/    # Individual KPI cards
│   ├── SalesChart/    # Recharts line chart
│   ├── FilterBar/     # Category & range pills
│   └── DataTable/     # Sortable paginated table
├── data/
│   └── mockData.js    # Seeded mock data generators
├── App.js
├── App.test.js        # Integration tests
└── index.css
```

## Mock Data

All data is generated deterministically with a seeded PRNG (`seed=42`) — no external APIs or network calls.

- **Monthly sales**: 5 categories × 12 months of revenue figures
- **Orders**: 80 generated orders with customer names, amounts ($50–$2,050), statuses, and categories
