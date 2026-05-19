# ShotLink Database Setup Guide

## Option 1: Use Supabase (Cloud PostgreSQL - Recommended)

Supabase provides a free PostgreSQL database in the cloud, perfect for ShotLink.

### Steps:

1. **Create Supabase Account**
   - Go to https://supabase.com
   - Sign up with your email
   - Create a new project

2. **Get Connection String**
   - In Supabase dashboard, go to Settings → Database
   - Copy the "Connection string" (PostgreSQL format)
   - It looks like: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`

3. **Update .env File**
   ```
   DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
   JWT_SECRET="shotlink-secret-key-2026"
   NODE_ENV="development"
   PORT=3000
   ```

4. **Run Migrations**
   ```bash
   cd /home/ubuntu/shotlink
   npx prisma db push
   ```

5. **Start the App**
   ```bash
   npm run dev
   ```

---

## Option 2: Use Local PostgreSQL

If you have PostgreSQL installed locally (like you just did):

### Steps:

1. **Create Database**
   - Open pgAdmin (which you already have)
   - Right-click "Databases" → Create → Database
   - Name: `shotlink`
   - Click Create

2. **Update .env File**
   ```
   DATABASE_URL="postgresql://postgres:shotlink123@localhost:5432/shotlink"
   JWT_SECRET="shotlink-secret-key-2026"
   NODE_ENV="development"
   PORT=3000
   ```

3. **Run Migrations**
   ```bash
   cd /home/ubuntu/shotlink
   npx prisma db push
   ```

4. **Start the App**
   ```bash
   npm run dev
   ```

---

## Option 3: Use Railway (Easy Cloud Deployment)

Railway provides PostgreSQL and can host the entire ShotLink app.

### Steps:

1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project → Add PostgreSQL
4. Copy the PostgreSQL connection string
5. Add to .env file (see Option 1)
6. Deploy the app to Railway

---

## Troubleshooting

### Error: "password authentication failed"
- Check your password in the connection string
- Make sure the database user exists

### Error: "database does not exist"
- Create the database first using pgAdmin or Supabase dashboard
- Make sure the database name matches in the connection string

### Error: "cannot connect to server"
- Check if PostgreSQL is running
- Verify host and port are correct
- Check firewall settings

---

## After Setup

Once you have the database configured:

1. **Run migrations to create tables:**
   ```bash
   npx prisma db push
   ```

2. **Seed test data (optional):**
   ```bash
   npx prisma db seed
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Access the app:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

---

## Database Schema

The ShotLink database includes these tables:
- `User` - User accounts (clients and creatives)
- `ClientProfile` - Client profile information
- `CreativeProfile` - Creative profile, rates, services
- `Booking` - Booking requests and history
- `Message` - Messages between users
- `Review` - Reviews and ratings

All tables are defined in `prisma/schema.prisma`
