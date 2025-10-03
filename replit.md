# Mrugaya Jewelry E-commerce Platform

## Project Overview
A full-stack jewelry e-commerce platform built for traditional Maharashtrian jewelry. The application features a React frontend with Express.js backend, flexible storage options (JSON or MySQL), and payment integration.

## Architecture
- **Frontend**: React 18 with TypeScript, Wouter for routing, TailwindCSS + Shadcn UI
- **Backend**: Express.js with TypeScript, Drizzle ORM
- **Storage**: JSON file storage (default) or MySQL database (optional)
- **Payment**: Razorpay integration (API keys needed)
- **State Management**: TanStack Query with server persistence

## Recent Changes

### Fresh GitHub Import - Replit Environment Setup (October 3, 2025 - Latest)
Successfully completed fresh GitHub import setup for Replit environment:

**Storage Configuration:**
- ✅ **JSON Storage**: Configured as default storage (no database required)
- ✅ **Data File**: Using `data.json` for development data persistence
- ✅ **Flexible Storage**: Supports switching to MySQL by setting environment variables
- ✅ **Sample Data**: Pre-loaded with sample users, products, and orders

**Port & Server Configuration:**
- ✅ **Port Fix**: Updated from port 5008 to 5000 (Replit requirement) in server/index.ts and vite.config.ts
- ✅ **Server Binding**: Express server binding to 0.0.0.0:5000 for external access
- ✅ **Vite HMR**: Configured HMR with clientPort 443 and port 5000 for Replit proxy compatibility
- ✅ **Proxy Support**: Verified `host: true` in vite.config.ts and `allowedHosts: true` in server/vite.ts

**Workflow & Deployment:**
- ✅ **Workflow**: "Start application" configured with `npm run dev`, webview output on port 5000
- ✅ **Server Status**: Running successfully at http://0.0.0.0:5000
- ✅ **Frontend**: Homepage verified - displays Mrugaya Jewellery heritage collection correctly
- ✅ **Deployment**: Autoscale deployment configured with `npm run build` and `npm run start`

**Critical Fixes Applied:**
1. Updated storage.ts to use JsonStorage by default (MySQL optional)
2. Made db.ts conditionally export based on MySQL credentials
3. Updated drizzle.config.ts to not throw errors when MySQL is not configured
4. Updated port configuration from 5008 to 5000 in server/index.ts
5. Updated Vite config port from 5008 to 5000 with HMR clientPort 443
6. Configured workflow with proper webview output type
7. Added getOrderItems method to JsonStorage for full IStorage compliance

**Storage Options:**
The application now supports two storage backends:

1. **JSON File Storage (Current Default)**
   - No database setup required
   - Data persists in `data.json` file
   - Perfect for development and testing
   - Automatically used when MySQL credentials not set

2. **MySQL Database (Optional)**
   - Available when MySQL credentials are configured
   - Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE environment variables
   - Application automatically switches to MySQL when detected
   - See MYSQL_SETUP_INSTRUCTIONS.md for details

**Tech Stack Verified:**
- Backend: Express.js + TypeScript on port 5000, Vite dev middleware
- Frontend: React 18 + TypeScript, Wouter routing, Shadcn UI + TailwindCSS
- Storage: JSON file storage (default) or MySQL with Drizzle ORM (optional)
- Auth: JWT + Passport.js (Google, Facebook OAuth support)
- State: TanStack Query for data fetching with server persistence

### Categories Page Banner Enhancement (September 30, 2025)
- ✅ **Full Screen Banner**: Increased banner height from h-96 to h-screen to match home hero section
- ✅ **Navbar Clearance**: Added pt-20 padding to prevent text from being cut by navbar
- ✅ **Theme Matching**: Updated font colors to amber/gold theme (text-amber-100, text-amber-200, text-amber-300)
- ✅ **Backdrop Blur**: Implemented backdrop-blur-lg effect on text containers for enhanced readability
- ✅ **Visual Enhancements**: Added dark gradient overlay and elegant badge design with blur effects
- ✅ **Text Shadows**: Enhanced drop shadows for crystal-clear text visibility on any background

### Auth0 Integration + WhatsApp Chat (August 19, 2025)
- ✅ **Auth0 Integration**: Successfully integrated Auth0 authentication with Google, Facebook, and contact-based login
- ✅ **Product Card Redesign**: Implemented modern rectangular product cards with dual buttons (Buy Now/Add to Cart)
- ✅ **Authentication Flow**: Added authentication-required flow for cart and purchase actions
- ✅ **Categories Page**: Created comprehensive categories page with circular product images for jewelry collections
- ✅ **WhatsApp Integration**: Replaced generic chat with WhatsApp functionality and welcome message
- ✅ **Navigation Enhancement**: "View All Collections" button now navigates to categories page with clickable category items

## Data Storage

### JSON Storage (Current)
Data is stored in `data.json` with the following structure:
- **users**: Customer information and orders
- **products**: Product catalog
- **categories**: Category hierarchy
- **counters**: Auto-increment counters for IDs

### MySQL Option (Available)
To switch to MySQL, configure these environment variables:
- `MYSQL_HOST` - MySQL server hostname
- `MYSQL_USER` - MySQL username
- `MYSQL_PASSWORD` - MySQL password
- `MYSQL_DATABASE` - Database name
- `MYSQL_PORT` - MySQL port (default: 3306)

Then run `npm run db:push` to create the database schema.

## API Endpoints
- `/api/products` - Product catalog
- `/api/categories` - Category management
- `/api/cart` - Shopping cart operations
- `/api/favorites` - User favorites
- `/api/orders` - Order management
- `/api/create-order` - Payment order creation
- `/api/verify-payment` - Payment verification
- `/api/search` - Product search

## Environment Variables
**Optional:**
- `MYSQL_*` - MySQL database credentials (switches from JSON to MySQL storage)
- `RAZORPAY_KEY_ID` - Razorpay payment gateway key
- `RAZORPAY_SECRET_KEY` - Razorpay secret for signature verification
- `VITE_RAZORPAY_KEY_ID` - Frontend Razorpay key
- `GOOGLE_CLIENT_ID` - Google OAuth (optional)
- `GOOGLE_CLIENT_SECRET` - Google OAuth (optional)
- `FACEBOOK_APP_ID` - Facebook OAuth (optional)
- `FACEBOOK_APP_SECRET` - Facebook OAuth (optional)
- `SESSION_SECRET` - Session management secret

## Technology Stack
- Node.js 20
- React 18 + TypeScript
- Express.js
- Drizzle ORM (for MySQL option)
- JSON file storage (default) or MySQL
- TailwindCSS + Shadcn UI
- Wouter (routing)
- Razorpay (payments)
- TanStack Query (data fetching)

## User Preferences
- Professional, direct communication
- Focus on security and data integrity
- Flexible storage options (JSON or database)
- Comprehensive error handling
- No database setup required by default

## Next Steps for Production
1. Configure payment API keys (Razorpay)
2. Consider switching to MySQL for production scale
3. Add order tracking and management enhancements
4. Set up email notifications
5. Implement inventory management
6. Add product reviews system
