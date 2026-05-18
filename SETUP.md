# ShotLink Setup & Deployment Guide

## Project Overview

**ShotLink** is a full-stack two-sided marketplace connecting photographers/videographers with clients for creative services. Built with React, Express, PostgreSQL, and Stripe.

## Architecture

### Frontend (React 19)
- **Pages**: Landing, SignUp, SignIn, Discovery, CreativeProfile, BookingFlow, CreativeDashboard, ClientDashboard
- **Components**: Navbar, reusable UI components
- **State Management**: React Context (AuthContext)
- **Routing**: Wouter (lightweight router)
- **Styling**: Tailwind CSS

### Backend (Express.js)
- **Authentication**: JWT-based with bcrypt password hashing
- **Database**: PostgreSQL with Prisma ORM
- **API Routes**:
  - `/api/auth` - User authentication
  - `/api/creatives` - Creative profiles & discovery
  - `/api/bookings` - Booking management
  - `/api/messages` - Messaging system
  - `/api/payments` - Stripe payment processing

### Database Schema (Prisma)
- **User** - Authentication & role management
- **ClientProfile** - Client-specific data
- **CreativeProfile** - Creative profiles with rates, services, ratings
- **Booking** - Booking requests and management
- **Message** - Booking-related messaging
- **Review** - Ratings and reviews

## Local Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Stripe account (for payments)

### Step 1: Environment Configuration

Create `.env` file in project root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/shotlink"

# JWT
JWT_SECRET="your-super-secret-key-change-this-in-production"

# Stripe (get from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY="sk_test_your_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_public_key"

# Server
NODE_ENV="development"
PORT=3000
```

### Step 2: Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations (creates tables)
npx prisma migrate dev --name init

# (Optional) Seed database with sample data
npx prisma db seed
```

### Step 3: Start Development Server

```bash
# Run both frontend (Vite) and backend (Express) concurrently
npm run dev

# Or run separately:
npm run server    # Terminal 1: Express on :3000
npm run client    # Terminal 2: Vite on :5173
```

Visit `http://localhost:3000` in your browser.

## Project Structure

```
shotlink/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── pages/          # Page components
│   │   │   ├── Landing.tsx
│   │   │   ├── SignUp.tsx
│   │   │   ├── SignIn.tsx
│   │   │   ├── Discovery.tsx
│   │   │   ├── CreativeProfile.tsx
│   │   │   ├── BookingFlow.tsx
│   │   │   ├── CreativeDashboard.tsx
│   │   │   └── ClientDashboard.tsx
│   │   ├── components/     # Reusable components
│   │   │   └── Navbar.tsx
│   │   ├── contexts/       # React contexts
│   │   │   └── AuthContext.tsx
│   │   ├── App.tsx         # Main app with routing
│   │   ├── main.tsx        # React entry point
│   │   └── index.css       # Global styles
│   └── index.html
├── server/
│   ├── routes/
│   │   ├── auth.ts         # Auth endpoints
│   │   ├── creatives.ts    # Creative discovery
│   │   ├── bookings.ts     # Booking management
│   │   ├── messages.ts     # Messaging
│   │   └── payments.ts     # Stripe integration
│   └── index.ts            # Express server
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── migrations/         # Database migrations
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Key Features Implemented

### ✅ Authentication
- User signup with role selection (Client/Creative)
- Secure login with JWT tokens
- Protected routes
- LocalStorage token persistence

### ✅ Creative Discovery
- Browse all creatives with filters
- Search by name, location, service type
- Creative profile pages with ratings
- Hourly rate display

### ✅ Booking System
- Request booking from creative profile
- Specify service, location, date, duration
- Automatic price calculation
- Booking status tracking (pending → confirmed → completed)

### ✅ Dashboards
- **Creative Dashboard**: View booking requests, confirm/decline, track earnings
- **Client Dashboard**: View upcoming bookings, past bookings, leave reviews

### ✅ Messaging
- In-booking messaging system
- Real-time message retrieval

### ✅ Payments
- Stripe payment intent creation
- Payment confirmation workflow
- Payment status tracking

## API Endpoints

### Authentication
```
POST   /api/auth/signup      - Create account
POST   /api/auth/signin      - Login
GET    /api/auth/me          - Get current user (requires token)
```

### Creatives
```
GET    /api/creatives        - List creatives (with filters)
GET    /api/creatives/:id    - Get creative profile
PUT    /api/creatives/:id    - Update profile (requires auth)
GET    /api/creatives/near/:location - Find nearby creatives
```

### Bookings
```
POST   /api/bookings         - Create booking (requires auth)
GET    /api/bookings/user/:userId - Get user's bookings (requires auth)
GET    /api/bookings/:id     - Get booking details (requires auth)
PATCH  /api/bookings/:id     - Update booking status (requires auth)
DELETE /api/bookings/:id     - Cancel booking (requires auth)
```

### Messages
```
POST   /api/messages         - Send message (requires auth)
GET    /api/messages/booking/:bookingId - Get messages (requires auth)
```

### Payments
```
POST   /api/payments/create-intent - Create Stripe intent (requires auth)
POST   /api/payments/confirm       - Confirm payment (requires auth)
```

## Testing Workflow

### 1. Create Test Accounts

**Creative Account:**
- Email: photographer@example.com
- Password: password123
- Role: Creative
- Services: Photography, Videography

**Client Account:**
- Email: client@example.com
- Password: password123
- Role: Client

### 2. Test Creative Discovery
1. Login as client
2. Go to `/discovery`
3. Search/filter for creatives
4. Click "Book Now" on a creative

### 3. Test Booking Flow
1. Fill in booking details (service, location, date, duration)
2. Review booking summary
3. Click "Continue to Payment"

### 4. Test Creator Dashboard
1. Login as creative
2. Go to `/dashboard/creative`
3. View booking requests
4. Confirm/decline bookings
5. View earnings

### 5. Test Client Dashboard
1. Login as client
2. Go to `/dashboard/client`
3. View upcoming bookings
4. View past bookings
5. Leave reviews

## Deployment to Manus

### Prerequisites
- Manus account
- GitHub repository (optional, for CI/CD)

### Deployment Steps

1. **Create `.env.production`** with production values:
```env
DATABASE_URL="postgresql://prod-user:prod-pass@prod-host/shotlink"
JWT_SECRET="production-secret-key-change-this"
STRIPE_SECRET_KEY="sk_live_your_live_key"
STRIPE_PUBLISHABLE_KEY="pk_live_your_live_key"
NODE_ENV="production"
```

2. **Build for production**:
```bash
npm run build
```

3. **Deploy to Manus**:
- Push to GitHub or deploy via Manus CLI
- Configure environment variables in Manus dashboard
- Set up PostgreSQL database (Manus provides managed DB)
- Configure Stripe webhooks

4. **Post-deployment**:
- Run database migrations: `npx prisma migrate deploy`
- Test all features in production
- Monitor logs and errors

## Important Notes

### Security
- ⚠️ Change `JWT_SECRET` in production
- ⚠️ Use environment variables for all secrets
- ⚠️ Enable HTTPS in production
- ⚠️ Set CORS properly for production domain
- ⚠️ Validate all user inputs on backend

### Database
- ⚠️ PostgreSQL connection string must be secure
- ⚠️ Enable SSL for production database
- ⚠️ Regular backups recommended
- ⚠️ Use connection pooling for production

### Stripe
- ⚠️ Use test keys for development
- ⚠️ Switch to live keys for production
- ⚠️ Set up webhook handlers for payment events
- ⚠️ Test payment flow thoroughly before launch

## Common Issues & Solutions

### Issue: "Cannot find module" errors
**Solution**: Run `npm install` and ensure all dependencies are installed

### Issue: Database connection fails
**Solution**: Check DATABASE_URL format and PostgreSQL is running

### Issue: Vite dev server won't start
**Solution**: Kill any existing process on port 5173: `lsof -ti:5173 | xargs kill -9`

### Issue: JWT token expired
**Solution**: Clear localStorage and login again

### Issue: Stripe payment fails
**Solution**: Verify Stripe keys are correct and test mode is enabled

## Next Steps for Production

1. **Email Notifications**
   - Send confirmation emails for bookings
   - Notify creatives of new requests
   - Payment receipts

2. **Real-time Features**
   - WebSocket for live messaging
   - Real-time booking notifications
   - Live user status

3. **Image Upload**
   - Profile pictures
   - Portfolio images
   - Booking photos

4. **Advanced Features**
   - Map-based discovery
   - Video profiles
   - Subscription tiers
   - Analytics dashboard
   - Dispute resolution

5. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

## Support & Resources

- **Prisma Docs**: https://www.prisma.io/docs/
- **Express Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/
- **Stripe Docs**: https://stripe.com/docs
- **Tailwind Docs**: https://tailwindcss.com/docs

---

**Last Updated**: May 2026
**Version**: 1.0.0
