# Project Structure Guide

Complete overview of all files and folders in the project.

## Directory Tree

```
.
├── README.md                           # Main documentation
├── QUICK_START.md                      # 5-minute setup guide
├── DEPLOYMENT.md                       # Render & Vercel deployment
├── ENV_SETUP.md                        # Environment variables reference
├── PROJECT_STRUCTURE.md                # This file
├── .env.example                        # Frontend env template
├── .gitignore                          # Git ignore rules
│
├── backend/                            # Express.js backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js             # MongoDB connection setup
│   │   ├── controllers/
│   │   │   └── authController.js       # Auth logic (register, login, profile)
│   │   ├── middleware/
│   │   │   └── auth.js                 # JWT verification middleware
│   │   ├── models/
│   │   │   └── User.js                 # User schema & password hashing
│   │   ├── routes/
│   │   │   └── authRoutes.js           # Auth API endpoints
│   │   └── server.js                   # Express server entry point
│   ├── .env.example                    # Backend env template
│   ├── .gitignore                      # Backend git ignore
│   └── package.json                    # Backend dependencies
│
├── app/                                # Next.js frontend
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx                # Login page
│   │   └── signup/
│   │       └── page.tsx                # Signup page
│   ├── dashboard/
│   │   └── page.tsx                    # Protected dashboard page
│   ├── AuthContext.tsx                 # Global auth state management
│   ├── layout.tsx                      # Root layout with auth provider
│   ├── page.tsx                        # Home/landing page
│   ├── globals.css                     # Global styles & theme
│   └── middleware.ts                   # Next.js middleware (if needed)
│
├── components/
│   └── ProfileManager.tsx              # Profile edit component
│
├── lib/
│   ├── api.ts                          # API client functions
│   └── utils.ts                        # Utility functions (cn, etc)
│
├── public/                             # Static assets
│   ├── icon.svg
│   ├── icon-dark-32x32.png
│   └── icon-light-32x32.png
│
└── package.json                        # Frontend dependencies
```

## File Descriptions

### Core Documentation

| File | Purpose |
|------|---------|
| `README.md` | Complete guide with setup, deployment, and API docs |
| `QUICK_START.md` | 5-minute fast setup for impatient devs |
| `DEPLOYMENT.md` | Step-by-step deployment to Render & Vercel |
| `ENV_SETUP.md` | Detailed environment variables reference |
| `PROJECT_STRUCTURE.md` | This file - project organization |

### Backend Files

| File | Purpose |
|------|---------|
| `backend/src/server.js` | Express app setup, routes, middleware |
| `backend/src/config/database.js` | MongoDB Atlas connection |
| `backend/src/models/User.js` | User schema, password hashing, validation |
| `backend/src/controllers/authController.js` | Auth logic: register, login, profile, logout |
| `backend/src/middleware/auth.js` | JWT token verification for protected routes |
| `backend/src/routes/authRoutes.js` | API endpoint mappings |
| `backend/.env.example` | Template for backend env vars |
| `backend/package.json` | Dependencies: express, mongoose, bcryptjs, jwt |

### Frontend Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page with navigation & feature highlights |
| `app/layout.tsx` | Root layout, auth provider wrapper |
| `app/AuthContext.tsx` | Global auth state & user context |
| `app/auth/login/page.tsx` | Login form & logic |
| `app/auth/signup/page.tsx` | Signup form & logic |
| `app/dashboard/page.tsx` | Protected dashboard home |
| `components/ProfileManager.tsx` | Edit profile, view account info, logout |
| `lib/api.ts` | All API client functions |
| `app/globals.css` | Dark theme colors & typography |
| `.env.example` | Template for frontend env vars |

### Configuration

| File | Purpose |
|------|---------|
| `.gitignore` | Files to ignore in git (node_modules, .env, etc) |
| `package.json` | Frontend dependencies & scripts |
| `backend/package.json` | Backend dependencies & scripts |
| `tsconfig.json` | TypeScript configuration |
| `tailwind.config.ts` | Tailwind CSS setup |
| `next.config.mjs` | Next.js configuration |
| `postcss.config.mjs` | PostCSS setup for Tailwind |

## Key Technologies

### Frontend Stack
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility CSS framework
- **shadcn/ui** - Pre-built accessible components

### Backend Stack
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication

### DevOps
- **Git** - Version control
- **GitHub** - Code hosting
- **Render** - Backend hosting
- **Vercel** - Frontend hosting
- **MongoDB Atlas** - Database hosting

## Code Organization Principles

### Backend
- **Controllers** - Business logic
- **Routes** - API endpoint definitions
- **Models** - Database schemas
- **Middleware** - Request processing
- **Config** - Setup files

### Frontend
- **Pages** - Route components
- **Components** - Reusable UI parts
- **Lib** - Utilities & API clients
- **Context** - Global state management

## API Endpoints

All endpoints are under `/api/auth`:

```
POST   /register          Create account
POST   /login             Login user
POST   /logout            Logout user
GET    /me                Get current user (protected)
PUT    /profile           Update profile (protected)
GET    /health            Server health check
```

## Authentication Flow

```
User Visit
    ↓
Home Page (public)
    ↓
Sign Up Page
    ↓
POST /api/auth/register
    ↓
Backend: Hash password, store in MongoDB
    ↓
Generate JWT, set httpOnly cookie
    ↓
Redirect to Dashboard
    ↓
Dashboard Page (protected)
    ↓
GET /api/auth/me (with JWT cookie)
    ↓
Display user profile
```

## Security Features Implemented

✅ **Password Security**
- bcryptjs with salt rounds
- Never stored in plain text
- Validated on login

✅ **Token Security**
- JWT tokens with expiration
- httpOnly cookies (not accessible via JS)
- Secure flag in production
- sameSite: strict to prevent CSRF

✅ **API Security**
- CORS enabled for frontend only
- Protected routes with middleware
- Input validation
- Error messages don't leak info

✅ **Database Security**
- MongoDB Atlas with authentication
- IP whitelist
- Encrypted in transit (TLS)
- User isolation

## Development Workflow

```
1. Clone/Download project
2. Copy .env.example files
3. Fill in MongoDB URI and JWT_SECRET
4. npm install (backend & root)
5. npm run dev (both terminals)
6. Visit http://localhost:3000
7. Test signup/login/profile
8. Make changes
9. Changes hot-reload
```

## Production Workflow

```
1. Push code to GitHub
2. Connect Render to GitHub
3. Set env vars on Render
4. Render deploys automatically
5. Connect Vercel to GitHub
6. Set env vars on Vercel
7. Vercel deploys automatically
8. Update backend FRONTEND_URL
9. Test production app
10. Share live URL
```

## Environment-Specific Configs

### Development
```
NODE_ENV: development
FRONTEND_URL: http://localhost:3000
NEXT_PUBLIC_API_URL: http://localhost:5000/api
Secure cookies: false
```

### Production
```
NODE_ENV: production
FRONTEND_URL: https://your-app.vercel.app
NEXT_PUBLIC_API_URL: https://your-api.onrender.com/api
Secure cookies: true
```

## Scaling Considerations

### Database
- Free tier: 512 MB
- Growing: Upgrade to M10 (paid)
- High traffic: Add connection pooling

### Backend
- Free tier: Spins down after 15 min inactivity
- Paid: Always running, auto-scaling
- Peak load: Add more instances

### Frontend
- Free tier: 100 GB bandwidth/month
- Paid: More bandwidth, priority support
- Optimization: Image optimization, caching

## Next Steps After Deployment

1. **Add features**
   - Email verification
   - Password reset
   - Two-factor auth
   - Profile picture uploads

2. **Improve UI**
   - Add animations
   - Mobile optimization
   - Dark/light mode toggle
   - Accessibility improvements

3. **Monitor**
   - Set up error tracking
   - Monitor database usage
   - Track user metrics
   - Performance monitoring

4. **Scale**
   - Move to paid tiers
   - Add caching layer
   - Database optimization
   - CDN for static assets

## Useful Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm run dev         # Start with hot reload
npm start           # Start production server
node --watch        # Watch files for changes
```

### Frontend
```bash
npm install          # Install dependencies
npm run dev         # Start dev server
npm run build       # Create production build
npm start           # Start production server
```

### Git
```bash
git status          # Check changes
git add .           # Stage all changes
git commit -m "msg" # Commit changes
git push origin main # Push to GitHub
```

## Troubleshooting Quick Links

- Backend connection: See README.md "Troubleshooting"
- Deployment issues: See DEPLOYMENT.md "Troubleshooting"
- Environment setup: See ENV_SETUP.md "Common Mistakes"
- Quick setup: See QUICK_START.md

## Clean Code Checklist

✅ No console.log in production
✅ No console.log for debugging (should be removed)
✅ No commented-out code
✅ Proper error handling
✅ Input validation
✅ No hardcoded secrets
✅ TypeScript types defined
✅ Meaningful variable names
✅ DRY (Don't Repeat Yourself)
✅ Single Responsibility Principle

## Performance Tips

- Use SWR for data fetching on frontend
- Implement API caching headers
- Compress database documents
- Use indexes on frequently queried fields
- Lazy load components when possible
- Optimize images
- Enable gzip compression

This project is production-ready and follows industry best practices!
