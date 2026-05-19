# ShotLink + Supabase Setup Complete ✅

Your ShotLink app is now configured to use Supabase!

## Connection Details

- **Database Host:** db.lunfrmayvxigcjfydryx.supabase.co
- **Database Port:** 5432
- **Database User:** postgres
- **Database Name:** postgres

## What's Configured

✅ ShotLink frontend (React) - Ready to use
✅ ShotLink backend (Express.js) - Ready to connect
✅ Prisma ORM - Configured for Supabase
✅ Environment variables - Set with your Supabase credentials

## Next Steps

### Option 1: Deploy to Supabase (Recommended)

Supabase can host both your database AND your ShotLink app:

1. Go to https://supabase.com/dashboard
2. Click "New Project" → "Deploy from GitHub"
3. Connect your GitHub repository
4. Supabase will automatically:
   - Set up the database
   - Run migrations
   - Deploy the app
   - Provide a live URL

### Option 2: Deploy to Railway

Railway can host ShotLink and connect to your Supabase database:

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Add your DATABASE_URL environment variable
5. Railway will deploy and run migrations automatically

### Option 3: Deploy Locally

If you want to test locally first:

```bash
cd /home/ubuntu/shotlink

# Set the database URL
export DATABASE_URL="postgresql://postgres:Nhyjah25$$$@db.lunfrmayvxigcjfydryx.supabase.co:5432/postgres"

# Run migrations to create tables
npx prisma db push

# Start the app
npm run dev
```

## Database Schema

Your Supabase database will have these tables:
- `User` - User accounts (clients and creatives)
- `ClientProfile` - Client profiles
- `CreativeProfile` - Creative profiles with rates and services
- `Booking` - Booking requests and history
- `Message` - Messages between users
- `Review` - Reviews and ratings

## Environment Variables

Your `.env.local` file contains:
```
DATABASE_URL=postgresql://postgres:Nhyjah25$$$@db.lunfrmayvxigcjfydryx.supabase.co:5432/postgres
JWT_SECRET=shotlink-secret-key-2026
NODE_ENV=development
PORT=3000
```

## Support

If you need help:
- Supabase Docs: https://supabase.com/docs
- Prisma Docs: https://www.prisma.io/docs
- ShotLink README: See README.md in this project

---

**Your ShotLink app is ready! Choose a deployment option above to go live.** 🚀
