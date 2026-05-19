# Deploy ShotLink to Supabase - Complete Guide

This guide will help you deploy ShotLink to Supabase, which will host both your database and your application.

## Prerequisites

✅ Supabase account (you already have this)
✅ GitHub account (needed for deployment)
✅ ShotLink code (you have this)

---

## Step 1: Push ShotLink to GitHub

First, you need to push your ShotLink code to GitHub so Supabase can deploy it.

### 1.1 Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `shotlink`
3. Description: "ShotLink - Uber for Photographers & Videographers"
4. Make it **Public** (required for free Supabase deployment)
5. Click "Create repository"

### 1.2 Push Your Code to GitHub

Run these commands in your terminal:

```bash
cd /home/ubuntu/shotlink

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial ShotLink commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/shotlink.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Supabase

### 2.1 Go to Supabase Dashboard

1. Go to https://supabase.com/dashboard
2. Click on your "ShotLink" project
3. Look for "Deploy" or "Integrations" section

### 2.2 Connect GitHub Repository

1. Go to Settings → GitHub Integration
2. Click "Connect to GitHub"
3. Authorize Supabase to access your GitHub account
4. Select your `shotlink` repository
5. Select the `main` branch

### 2.3 Configure Environment Variables

In Supabase dashboard, go to Settings → Environment Variables and add:

```
DATABASE_URL=postgresql://postgres:Nhyjah25$$$@db.lunfrmayvxigcjfydryx.supabase.co:5432/postgres
JWT_SECRET=shotlink-secret-key-2026
NODE_ENV=production
PORT=3000
```

### 2.4 Deploy

1. Click "Deploy"
2. Supabase will:
   - Build your app
   - Run database migrations
   - Deploy to a live URL
   - Provide you with a public link

---

## Step 3: Run Database Migrations

Once deployed, you need to create the database tables.

### Option A: Via Supabase Dashboard

1. Go to your Supabase project
2. Click "SQL Editor"
3. Create a new query
4. Paste the SQL from `prisma/schema.prisma` (converted to SQL)
5. Execute

### Option B: Via Command Line (After Deployment)

```bash
# SSH into your deployed app
# Run migrations
npx prisma db push
```

---

## Step 4: Test Your Deployment

Once deployed, you should have:

- **Frontend URL:** `https://shotlink-xxx.supabase.co` (or custom domain)
- **Backend API:** Same URL with `/api/` prefix
- **Database:** Connected and ready

### Test the App

1. Go to your deployment URL
2. You should see the ShotLink landing page
3. Try signing up as a Creative or Client
4. Test the discovery page
5. Test the pricing page

---

## Troubleshooting

### Error: "Build failed"
- Check that all dependencies are in `package.json`
- Make sure `npm run build` works locally
- Check build logs in Supabase dashboard

### Error: "Cannot connect to database"
- Verify DATABASE_URL is correct
- Check that Supabase project is running
- Ensure database user has permissions

### Error: "Tables don't exist"
- Run migrations: `npx prisma db push`
- Or execute SQL from `prisma/schema.prisma`

### Error: "Port already in use"
- Change PORT in environment variables
- Supabase will assign a port automatically

---

## After Deployment

### 1. Set Up Custom Domain (Optional)

1. In Supabase dashboard, go to Settings → Custom Domains
2. Add your domain (e.g., `shotlink.com`)
3. Follow DNS configuration steps
4. Wait for SSL certificate (24-48 hours)

### 2. Enable Authentication

1. Go to Authentication → Providers
2. Enable Email/Password auth
3. Configure email templates

### 3. Monitor Performance

1. Go to Logs to see API requests
2. Check Database Performance metrics
3. Monitor error rates

### 4. Scale if Needed

1. Upgrade Supabase plan if you exceed free tier limits
2. Add read replicas for better performance
3. Enable caching for frequently accessed data

---

## Environment Variables Reference

```
DATABASE_URL          - PostgreSQL connection string
JWT_SECRET            - Secret key for JWT tokens
NODE_ENV              - Set to "production"
PORT                  - Server port (default 3000)
STRIPE_SECRET_KEY     - Stripe payment key (optional)
STRIPE_PUBLISHABLE_KEY - Stripe public key (optional)
```

---

## Support & Resources

- **Supabase Docs:** https://supabase.com/docs
- **Prisma Docs:** https://www.prisma.io/docs
- **GitHub Actions:** https://docs.github.com/en/actions
- **Node.js Deployment:** https://nodejs.org/en/docs/guides/

---

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Connect GitHub to Supabase
3. ✅ Configure environment variables
4. ✅ Deploy
5. ✅ Run migrations
6. ✅ Test the app
7. ✅ Set up custom domain (optional)
8. ✅ Monitor and scale

**Your ShotLink app will be live and accessible to everyone!** 🚀
