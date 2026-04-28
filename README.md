# Full-Stack Authentication App

A modern full-stack authentication system built with Next.js, Express, Node.js, and MongoDB. This project includes user registration, login, profile management, and JWT-based authentication with secure httpOnly cookies.

## Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components

**Backend:**
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT authentication
- bcrypt for password hashing
- CORS for cross-origin requests

## Features

✅ User registration with email validation
✅ Secure login with JWT tokens
✅ Password hashing with bcrypt
✅ Protected routes and endpoints
✅ User profile management (edit name, bio, etc)
✅ Logout functionality
✅ Responsive dark-themed UI
✅ Production-ready code structure

## Project Structure

```
.
├── backend/                 # Express backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth & custom middleware
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   └── server.js       # Express server entry
│   ├── .env.example        # Backend environment template
│   ├── .gitignore
│   └── package.json
│
├── app/                     # Next.js frontend
│   ├── auth/               # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/          # Protected user dashboard
│   ├── AuthContext.tsx     # Auth state management
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
│
├── components/
│   └── ProfileManager.tsx  # Profile edit component
│
├── lib/
│   └── api.ts             # API client functions
│
├── .env.example           # Frontend environment template
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 16+ installed
- MongoDB Atlas account (free tier available)
- npm or pnpm package manager
- Git (optional, for version control)

### Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project and cluster
4. In the "Security" section, create a new database user with a strong password
5. In "Network Access", add your IP (or allow all IPs: 0.0.0.0/0)
6. Click "Connect" and copy the connection string
7. Replace `<username>`, `<password>`, and `<dbname>` with your actual values

Example MongoDB URI:
```
mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```

4. Edit `.env` and add your values:
```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/your_dbname?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_random_12345
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. In the root directory, create a `.env.local` file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. Install dependencies (if not already done):
```bash
npm install
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Running Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Then visit `http://localhost:3000` in your browser.

## Deployment Guide

### Deploy Backend to Render

1. Push your code to GitHub (if not already done)

2. Go to [Render.com](https://render.com)

3. Sign up/Login and click "New +" → "Web Service"

4. Connect your GitHub repository

5. Configure the service:
   - **Name:** auth-backend (or your choice)
   - **Environment:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Instance Type:** Free

6. Add environment variables:
   - Click "Advanced" → "Add Environment Variable"
   - Add these variables:
     ```
     MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/your_dbname?retryWrites=true&w=majority
     JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_random
     PORT=5000
     NODE_ENV=production
     FRONTEND_URL=https://your-frontend-url.vercel.app
     ```

7. Click "Create Web Service"

8. Wait for deployment (takes 2-5 minutes)

9. Copy the service URL (e.g., `https://auth-backend-xxxxx.onrender.com`)

### Deploy Frontend to Vercel

1. Go to [Vercel.com](https://vercel.com)

2. Sign up with GitHub account

3. Click "New Project" → Select your GitHub repository

4. Configure:
   - **Framework:** Next.js
   - **Root Directory:** `.` (current directory)
   - **Build Command:** `npm run build`
   - **Start Command:** Already configured

5. Add environment variables:
   - Under "Environment Variables", add:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
     ```
   - Replace with your actual Render backend URL

6. Click "Deploy"

7. Wait for deployment (takes 1-3 minutes)

## Environment Variables Summary

### Backend (.env)
```
MONGODB_URI=               # Your MongoDB connection string
JWT_SECRET=                # Secret key for JWT signing (make it long!)
PORT=                      # Server port (default: 5000)
NODE_ENV=                  # development or production
FRONTEND_URL=              # Frontend URL for CORS
```

### Frontend (.env.local / .env.production)
```
NEXT_PUBLIC_API_URL=       # Backend API URL (e.g., https://api-domain.com/api)
```

## API Endpoints

All endpoints are prefixed with `/api/auth`

### Authentication
- `POST /register` - Create new account
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword",
    "firstName": "John",
    "lastName": "Doe"
  }
  ```

- `POST /login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```

- `POST /logout` - Logout user

### User
- `GET /me` - Get current user profile (requires auth)
- `PUT /profile` - Update user profile (requires auth)
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Some bio text"
  }
  ```

## Troubleshooting

**Backend won't start:**
- Check MongoDB URI is correct
- Ensure MongoDB cluster is active
- Check port 5000 is not in use

**Frontend can't connect to backend:**
- Ensure backend is running on `http://localhost:5000`
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Verify CORS is enabled in backend

**Login/Signup not working:**
- Check MongoDB connection
- Look for errors in backend console
- Ensure email is unique for new registrations

**Deployment issues:**
- Verify all environment variables are set in Render and Vercel
- Check MongoDB IP whitelist includes Render's servers
- Review deploy logs for specific errors

## Best Practices Implemented

✅ Secure password hashing with bcrypt
✅ JWT tokens with httpOnly cookies
✅ CORS security configuration
✅ Protected API routes with middleware
✅ Input validation
✅ Error handling
✅ Clean code structure
✅ Environment variable management
✅ Responsive UI design
✅ TypeScript for type safety

## License

MIT

## Support

If you encounter issues, check the troubleshooting section or review the error messages in the browser console and server logs.
