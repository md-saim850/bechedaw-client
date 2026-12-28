# Bechedaw

**Bechedaw** is a multi-vendor marketplace application built to connect buyers and sellers through a simple online shopping experience. Buyers can explore listings, place orders, and manage their purchases, while approved sellers can publish and manage products through a dedicated dashboard.

> This repository contains the **frontend** of Bechedaw. The backend is maintained separately.

## Features

### Marketplace
- Responsive storefront with featured listings and product categories.
- Browse listings and view individual listing details.
- Listing search and filtering.
- Buyer account registration and login.

### Buyer experience
- Buyer dashboard with order and account information.
- View order history and order details.
- Confirm delivery and submit reviews for eligible orders.
- Manage profile information.

### Seller experience
- Apply to become a seller.
- Track seller application status.
- Seller dashboard for managing listings and orders.
- Seller access is available after admin approval.

### Admin experience
- Admin dashboard for platform management.
- Manage users and seller applications.
- Review and approve or reject pending seller applications.
- View platform and marketplace analytics.

### Payments
- Stripe checkout integration for marketplace purchases.
- Payment and order status are handled through the backend.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 15 (App Router) | Frontend framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui and Radix UI | UI components |
| Better Auth | Authentication |
| React Hook Form | Form management |
| Zod | Form validation |
| Recharts | Dashboard charts |
| Motion | UI animations |
| Sonner | Toast notifications |
| Lucide React | Icons |

## Project Repositories

- **Frontend:** [bechedaw-client](https://github.com/md-saim850/bechedaw-client)
- **Backend:** [bechedaw-server](https://github.com/md-saim850/bechedaw-server)

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm
- Git

You will also need access to the Bechedaw backend and its required services (MongoDB, Better Auth configuration, and Stripe configuration) to use the complete application.

### 1. Clone the repository

```bash
git clone https://github.com/md-saim850/bechedaw-client.git
cd bechedaw-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root. Set the values to match your backend deployment and authentication configuration.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

**Important:** These are local-development examples. Check `src/lib/api.ts` and `src/lib/auth.ts` for the exact environment variable names and expected URL format in your current setup. If your backend runs on a different port or domain, update the values accordingly. Never commit secret keys or private credentials.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

If port 3000 is already in use, stop the process using it or start Next.js on another port:

```bash
npm run dev -- -p 3001
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint |

## Backend

The frontend communicates with the separate Bechedaw backend for authentication, marketplace data, seller applications, orders, reviews, dashboard data, and payment-related operations.

Backend repository: [md-saim850/bechedaw-server](https://github.com/md-saim850/bechedaw-server)

Make sure the backend is running and its CORS configuration allows the frontend origin before testing authenticated or API-driven features.

## Deployment

The frontend can be deployed to a platform that supports Next.js, such as Vercel.

Before deploying:

1. Configure the production API and authentication URLs.
2. Add the frontend origin to the backend's allowed CORS origins and Better Auth trusted origins.
3. Configure all required environment variables in the hosting platform.
4. Verify authentication, listing retrieval, seller approval, checkout, and payment return flows in the deployed environment.

## Project Structure

The application uses the Next.js App Router and separates route pages, reusable UI, shared utilities, schemas, and types.

```text
src/
├── app/          # App Router pages and layouts
├── components/   # Reusable UI and feature components
├── lib/          # API clients, authentication, and utilities
├── schemas/      # Validation schemas
└── types/        # Shared TypeScript types
```

## Current Development Status

Bechedaw is an actively developed marketplace project. Some features and integrations may still be under development; verify their availability in the running application before relying on them.

## Author

**MD. Saim**

- GitHub: [@md-saim850](https://github.com/md-saim850)
- Portfolio: [mdsaim.vercel.app](https://mdsaim.vercel.app/)

---

If you find an issue or have a suggestion, feel free to open an issue in this repository.
