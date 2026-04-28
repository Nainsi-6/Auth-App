# Quick Start Guide

Get the auth app running in 5 minutes.

## Prerequisites

- Node.js 16+ 
- MongoDB Atlas account (free)
- npm or pnpm

## 1. MongoDB Setup (2 min)

1. Create account at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with a password
4. Add your IP to network access
5. Click Connect → Copy connection string
6. Note your connection string (you'll need this)

## 2. Backend Setup (1 min)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_long_key_here_12345
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

✅ Backend running on http://localhost:5000

## 3. Frontend Setup (1 min)

Open a new terminal:

```bash
cp .env.example .env.local
npm install
npm run dev
```

✅ Frontend running on http://localhost:3000

## 4. Test It

1. Visit http://localhost:3000
2. Click "Sign up"
3. Create an account with:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123

4. Click "Sign up" and you'll be redirected to dashboard
5. Edit your profile and click "Logout"

## 5. Deploy (Optional)

See README.md for full deployment instructions to Render & Vercel.

## Troubleshooting

**Backend connection error?**
- Check MONGODB_URI is correct
- Verify MongoDB cluster is active
- Check IP is whitelisted

**Can't login after signup?**
- Check backend console for errors
- Verify MONGODB_URI is set

**Frontend can't reach backend?**
- Ensure backend is running on port 5000
- Check NEXT_PUBLIC_API_URL is correct

## That's it!

You now have a working full-stack auth app. Check README.md for:
- Full API documentation
- Deployment instructions
- Environment variable details
