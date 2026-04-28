# GitHub Setup & Deployment

Get your code on GitHub and deploy to production.

## Step 1: Initialize Git (If Not Done)

```bash
cd /path/to/your/project
git init
```

## Step 2: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Login or create account
3. Click "+" → "New repository"
4. **Important:** Do NOT check "Add .gitignore" or "Add README" (you have these)
5. Name: `auth-app` (or your preferred name)
6. Description: `Full-stack authentication app with Next.js and Express`
7. Public or Private (your choice)
8. Click "Create repository"

## Step 3: Add Remote and Push

Copy these commands from your GitHub page (they look like this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/auth-app.git
git branch -M main
git add .
git commit -m "Initial commit: full-stack auth app"
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username and `auth-app` with your repo name.

## Step 4: Verify on GitHub

1. Go to your GitHub repo page
2. You should see all your files
3. Click on files to verify they're there
4. Check that `.env` files are NOT included (should be in .gitignore)

✅ Your code is now on GitHub!

## File Structure Deployed

When you push to GitHub, this is what will be visible:

```
auth-app/
├── README.md                 ✅ Visible
├── QUICK_START.md           ✅ Visible
├── DEPLOYMENT.md            ✅ Visible
├── ENV_SETUP.md             ✅ Visible
├── PROJECT_STRUCTURE.md     ✅ Visible
├── GITHUB_SETUP.md          ✅ Visible
├── .env.example             ✅ Visible (template)
├── .gitignore               ✅ Visible
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js            ✅ Visible
│   ├── .env.example         ✅ Visible (template)
│   ├── .gitignore           ✅ Visible
│   └── package.json         ✅ Visible
│
├── app/
│   ├── auth/
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/
│   ├── AuthContext.tsx      ✅ Visible
│   ├── layout.tsx           ✅ Visible
│   └── page.tsx             ✅ Visible
│
├── components/
│   └── ProfileManager.tsx   ✅ Visible
│
├── lib/
│   ├── api.ts               ✅ Visible
│   └── utils.ts             ✅ Visible
│
└── package.json             ✅ Visible

❌ NOT visible (gitignored):
- backend/node_modules/
- node_modules/
- .next/
- .env (only .env.example is visible)
- .env.local
```

## What NOT to Commit

These should be in `.gitignore` and NOT pushed:

```
❌ .env              # Contains real secrets
❌ .env.local        # Contains real secrets
❌ node_modules/     # Auto-installed
❌ .next/            # Build output
❌ .vercel/          # Vercel config
❌ *.log             # Log files
```

Verify with:
```bash
git status
```

Should show NOTHING being tracked except the files you want.

## Making Changes & Pushing

After you make changes:

```bash
# See what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Add new feature"

# Push to GitHub
git push origin main
```

## Sharing Your Repository

Once on GitHub, share the link:

```
https://github.com/YOUR_USERNAME/auth-app
```

People can:
- See your code
- Clone it: `git clone https://github.com/YOUR_USERNAME/auth-app.git`
- Leave issues
- Make pull requests (if you allow it)

## Common GitHub Tasks

### Update a file
```bash
# Edit file locally
nano app/page.tsx

# Commit and push
git add app/page.tsx
git commit -m "Update home page"
git push
```

### Undo a commit
```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### Check commit history
```bash
git log --oneline
```

### Create a branch
```bash
git checkout -b feature/new-feature
git push origin feature/new-feature
```

## GitHub + Render Integration

Render will automatically pull from GitHub:

1. Push to GitHub
2. Render watches your repository
3. Any push to `main` branch triggers auto-deploy
4. Takes 2-5 minutes for deployment
5. Check logs in Render dashboard

## GitHub + Vercel Integration

Vercel will automatically pull from GitHub:

1. Push to GitHub
2. Vercel watches your repository
3. Any push to `main` branch triggers auto-deploy
4. Takes 1-3 minutes for deployment
5. Check logs in Vercel dashboard

## Review Checklist

Before pushing to GitHub, verify:

- [ ] `backend/.env` is NOT staged (check `.gitignore`)
- [ ] `.env.local` is NOT staged (check `.gitignore`)
- [ ] `node_modules/` is NOT staged
- [ ] `.next/` folder is NOT staged
- [ ] `backend/.env.example` exists with template
- [ ] `.env.example` exists in root
- [ ] `.gitignore` is updated
- [ ] All source code is included
- [ ] Documentation files (README.md, etc) are included
- [ ] `package.json` files are included

## Verify Git Setup

```bash
# Check remote is set correctly
git remote -v

# Should show:
# origin  https://github.com/YOUR_USERNAME/auth-app.git (fetch)
# origin  https://github.com/YOUR_USERNAME/auth-app.git (push)

# Check branch
git branch

# Should show:
# * main

# Check status
git status

# Should show:
# On branch main
# nothing to commit, working tree clean
```

## Deploying After Changes

Here's the flow once set up:

```
1. Make code changes locally
   ↓
2. Test locally (npm run dev)
   ↓
3. Commit and push to GitHub
   git add .
   git commit -m "description"
   git push origin main
   ↓
4. GitHub receives your code
   ↓
5. Render auto-deploys backend
   (Checks logs in Render dashboard)
   ↓
6. Vercel auto-deploys frontend
   (Checks logs in Vercel dashboard)
   ↓
7. Updates go live!
   ↓
8. Visit your live URL to verify
```

## Troubleshooting

### "Permission denied (publickey)"

Need SSH key setup:

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub
# Settings → SSH and GPG keys → New SSH key
# Copy from: ~/.ssh/id_ed25519.pub
```

### "fatal: not a git repository"

You forgot to initialize:

```bash
cd /path/to/project
git init
git remote add origin https://github.com/YOUR_USERNAME/auth-app.git
```

### "Rejected. Updates were rejected"

Someone else pushed before you:

```bash
git pull origin main
# Resolve any conflicts
git push origin main
```

### Committing secrets by accident

```bash
# Never push after committing .env!
# Regenerate your secrets immediately
# Generate new JWT_SECRET
# Update MongoDB password
# Rotate any API keys
```

## Next: Deploy to Production

Now that code is on GitHub:

1. Go to [render.com](https://render.com)
2. Connect your GitHub account
3. Create web service pointing to this repo
4. Set environment variables
5. Deploy! (See DEPLOYMENT.md for details)

Then:

1. Go to [vercel.com](https://vercel.com)
2. Import this GitHub repo
3. Set environment variables
4. Deploy! (See DEPLOYMENT.md for details)

## GitHub Best Practices

✅ Meaningful commit messages
```bash
# Good
git commit -m "Add user profile edit functionality"

# Bad
git commit -m "update"
```

✅ Commit related changes together
```bash
# Good: One feature per commit
git commit -m "Add email validation"

# Bad: Many unrelated changes
```

✅ Push frequently
```bash
# Good: Multiple commits per day
# Bad: One huge commit at the end
```

✅ Use branches for features
```bash
git checkout -b feature/add-password-reset
# Make changes
git commit -m "Add password reset"
git push origin feature/add-password-reset
```

## Your GitHub Profile

After pushing:

- GitHub shows your code contributions
- Builds your portfolio
- Shows to potential employers
- Demonstrates your skills

## Summary

```bash
# One-time setup
git init
git remote add origin <your-repo-url>
git add .
git commit -m "Initial commit"
git push origin main

# Regular workflow
git add .
git commit -m "Your message"
git push origin main

# That's it! Render & Vercel auto-deploy
```

You're now ready for production! 🚀
