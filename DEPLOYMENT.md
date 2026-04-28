# Deployment Guide

Deploy your auth app to production using Render (backend) and Vercel (frontend).

## Architecture Overview

```
┌─────────────────────┐
│   Browser/User      │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────────────────────────┐
│  Frontend (Next.js) - Vercel             │ https://your-app.vercel.app
│  - UI components                        │
│  - Auth pages                           │
│  - Protected routes                     │
└──────────┬──────────────────────────────┘
           │ API calls
           ↓
┌─────────────────────────────────────────┐
│  Backend (Express) - Render              │ https://api-xxxx.onrender.com
│  - Auth endpoints                       │
│  - Database operations                  │
│  - JWT validation                       │
└──────────┬──────────────────────────────┘
           │ Database queries
           ↓
┌─────────────────────────────────────────┐
│  Database (MongoDB) - Atlas              │ mongodb+srv://...
│  - User data                            │
│  - Persistent storage                   │
└─────────────────────────────────────────┘
```

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not done)

```bash
cd /path/to/project
git init
git add .
git commit -m "Initial commit: full-stack auth app"
```

### 1.2 Push to GitHub

1. Create a new repository on [github.com](https://github.com)
2. Don't initialize with README (you already have one)
3. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/your-repo-name.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend to Render

### 2.1 Create Render Account

1. Go to [render.com](https://render.com)
2. Click "Get Started"
3. Sign up with GitHub account
4. Authorize Render to access your GitHub repos

### 2.2 Create Web Service

1. Click "New +" button → Select "Web Service"
2. Select your GitHub repository
3. Authorize if prompted

### 2.3 Configure Service

Fill in these settings:

| Setting | Value |
|---------|-------|
| Name | `auth-backend` |
| Environment | `Node` |
| Region | Select closest to you |
| Branch | `main` |
| Build Command | `cd backend && npm install` |
| Start Command | `cd backend && npm start` |
| Instance Type | `Free` |

**Important:** Check "Auto-deploy" is enabled

### 2.4 Add Environment Variables

Scroll down to "Environment" section:

Click "Add Environment Variable" and add each:

```
MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET = your_super_secret_key_make_it_very_long_and_random_here
PORT = 5000
NODE_ENV = production
FRONTEND_URL = https://your-app-name.vercel.app
```

**Get FRONTEND_URL after Step 3** - come back and update it after deploying frontend.

### 2.5 Deploy

Click "Create Web Service"

⏳ Deployment takes 2-5 minutes. You'll see logs in the console.

✅ Once deployed, note your backend URL: `https://auth-backend-xxxxx.onrender.com`

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your repos

### 3.2 Import Project

1. Click "Add New..." → "Project"
2. Select your GitHub repository
3. Click "Import"

### 3.3 Configure Project

You should see these defaults already set:

| Setting | Value |
|---------|-------|
| Framework | `Next.js` |
| Root Directory | `.` |
| Build Command | `npm run build` |
| Output Directory | `.next` |

These are already correct, no changes needed.

### 3.4 Add Environment Variables

Click "Environment Variables"

Add:
```
NEXT_PUBLIC_API_URL = https://auth-backend-xxxxx.onrender.com/api
```

Replace `xxxxx` with your actual Render backend ID (from Step 2.5)

### 3.5 Deploy

Click "Deploy"

⏳ Deployment takes 1-3 minutes

✅ Once done, you'll see your deployment URL: `https://your-app-name.vercel.app`

## Step 4: Update Backend FRONTEND_URL

Go back to Render dashboard:

1. Select your `auth-backend` service
2. Click "Environment"
3. Edit `FRONTEND_URL` and set it to: `https://your-app-name.vercel.app`
4. Click "Save"
5. Service will redeploy automatically

## Verification Checklist

- [ ] Backend is running on Render
- [ ] Frontend is running on Vercel
- [ ] `FRONTEND_URL` is set in backend
- [ ] `NEXT_PUBLIC_API_URL` is set in frontend
- [ ] MongoDB connection works
- [ ] Can create account at `https://your-app-name.vercel.app/auth/signup`
- [ ] Can login with created account
- [ ] Can edit profile
- [ ] Can logout

## Testing Deployment

1. Visit your Vercel URL: `https://your-app-name.vercel.app`
2. Click "Sign up"
3. Fill in details:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Password: testpass123
4. Click "Sign up"
5. Should redirect to dashboard
6. Try editing your profile
7. Try logout
8. Try logging back in

## Custom Domain (Optional)

### Add Domain to Vercel

1. Go to Vercel project settings
2. Click "Domains"
3. Enter your domain name
4. Follow DNS instructions
5. Point nameservers to Vercel

### Add Domain to Render

1. Go to Render backend service
2. Click "Custom Domains"
3. Add your API domain (e.g., api.yoursite.com)
4. Update `FRONTEND_URL` and `NEXT_PUBLIC_API_URL` accordingly

## Monitoring & Logs

### Render Logs
- Click your service → "Logs" tab
- See real-time backend logs
- Errors, connections, etc.

### Vercel Logs
- Click your project → "Deployments"
- Select deployment → "Logs"
- View build and runtime logs

### MongoDB Logs
- MongoDB Atlas → Cluster → Monitoring
- View connection activity

## Troubleshooting Deployment

### Build Fails on Render

**Error:** "Cannot find module"
- Check backend/package.json has all dependencies
- Ensure npm install runs first in Build Command

**Solution:** Verify build command is: `cd backend && npm install`

### Frontend Can't Connect to Backend

**Error:** "Failed to fetch" or CORS error
- Check `NEXT_PUBLIC_API_URL` in Vercel is correct
- Verify backend URL includes `/api` path
- Backend should have CORS enabled

**Solution:** 
- Vercel env var should be: `https://your-backend.onrender.com/api`
- Not: `https://your-backend.onrender.com`

### Signup Works but Login Fails

**Problem:** User created but can't login
- Check MongoDB connection in Render logs
- Verify `MONGODB_URI` is correct

**Solution:**
- Test MongoDB URI in MongoDB Atlas
- Ensure cluster is active (not paused)
- Add 0.0.0.0/0 to network access

### Routes 404 on Vercel

**Problem:** Seeing 404 errors
- Next.js routing might not be configured

**Solution:**
- Check file structure is correct
- `app/page.tsx` → `/`
- `app/auth/login/page.tsx` → `/auth/login`

## Scaling & Performance

As your app grows:

- **Upgrade Render plan** from Free → Paid
- **Upgrade MongoDB** from Free → Paid tier
- **Enable caching** in Vercel
- **Optimize images** and assets
- **Monitor performance** in Vercel analytics

## Cost Overview (Monthly)

| Service | Free Tier | Cost |
|---------|-----------|------|
| Render | Yes | $0 (spins down) |
| Vercel | Yes | $0 |
| MongoDB Atlas | Yes | $0 (limited) |
| **Total** | | **$0** |

⚠️ **Note:** Free tiers have limitations. Plan to upgrade after launch.

## Next Steps

1. Share your deployed URL with others
2. Set up custom domain (optional)
3. Monitor logs for issues
4. Add more features
5. Consider upgrading to paid tiers

## Support

- **Render Issues:** [render.com/docs](https://render.com/docs)
- **Vercel Issues:** [vercel.com/docs](https://vercel.com/docs)
- **MongoDB Issues:** [mongodb.com/docs](https://mongodb.com/docs)
