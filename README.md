# ShootLink - The Uber for Photographers & Videographers

A full-stack marketplace platform connecting photographers/videographers with clients for creative services.

## Features

- **Two-sided marketplace** for creatives and clients
- **User authentication** with JWT tokens
- **Creative discovery** with filters (location, service, rate)
- **Booking system** with real-time messaging
- **Payment processing** with Stripe integration
- **Creator dashboard** for managing bookings and earnings
- **Client dashboard** for viewing bookings and managing creatives
- **Ratings & reviews** system

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Wouter
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT
- **Payments**: Stripe
- **Deployment**: Manus

## Project Structure

```
shotlink/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts (Auth)
│   │   ├── App.tsx        # Main app with routing
│   │   ├── main.tsx       # Entry point
│   │   └── index.css      # Global styles
│   └── index.html
├── server/                # Express backend
│   ├── routes/           # API routes
│   │   ├── auth.ts
│   │   ├── creatives.ts
│   │   ├── bookings.ts
│   │   ├── messages.ts
│   │   └── payments.ts
│   └── index.ts          # Server entry point
├── prisma/               # Database schema
│   └── schema.prisma
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Configure `.env`:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/shotlink"
   JWT_SECRET="your-secret-key"
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   ```

5. Set up database:
   ```bash
   npx prisma migrate dev
   ```

6. Start development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`

## API Routes

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/signin` - Sign in
- `GET /api/auth/me` - Get current user

### Creatives
- `GET /api/creatives` - List all creatives with filters
- `GET /api/creatives/:id` - Get creative profile
- `PUT /api/creatives/:id` - Update creative profile
- `GET /api/creatives/near/:location` - Find creatives near location

### Bookings
- `POST /api/bookings` - Create booking request
- `GET /api/bookings/user/:userId` - Get user's bookings
- `GET /api/bookings/:id` - Get booking details
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Cancel booking

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/booking/:bookingId` - Get booking messages

### Payments
- `POST /api/payments/create-intent` - Create Stripe payment intent
- `POST /api/payments/confirm` - Confirm payment

## Key Features Implemented

✅ Landing page with hero and CTAs
✅ User authentication (signup/signin)
✅ Creative discovery with search & filters
✅ Creative profile pages
✅ Booking flow with date/time/location
✅ Creator dashboard (manage bookings, view earnings)
✅ Client dashboard (view bookings, manage creatives)
✅ Messaging system for bookings
✅ Stripe payment integration setup
✅ Database schema with Prisma

## Next Steps

- [ ] Implement real-time messaging with WebSockets
- [ ] Add image upload for profiles & portfolios
- [ ] Implement reviews & ratings system
- [ ] Add email notifications
- [ ] Implement map view for location-based discovery
- [ ] Add analytics dashboard for creatives
- [ ] Implement subscription tiers (Standard/Premium)
- [ ] Add advanced filtering options
- [ ] Implement dispute resolution system
- [ ] Add mobile app

## License

MIT
