# Deployment Guide

## Folder Structure
```
Unified-Onboarding-Hub/
├─ docs/
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ appointments/
│  │  ├─ documents/
│  │  ├─ notifications/
│  │  ├─ profile/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  └─ globals.css
│  ├─ components/
│  ├─ data/
│  └─ lib/
├─ package.json
└─ README.md
```

## GitHub Setup
1. Initialize Git: `git init`
2. Add files: `git add .`
3. Commit: `git commit -m "Initial commit"`
4. Create a new GitHub repo and copy the remote URL
5. Add remote: `git remote add origin <YOUR_REPO_URL>`
6. Push: `git push -u origin main`

## Vercel Deployment
1. Log in to Vercel and select **New Project**
2. Import the GitHub repository
3. Framework preset: **Next.js**
4. Build command: `next build` (default)
5. Output directory: `.next` (default)
6. Click **Deploy**

## Local Development
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open: `http://localhost:3000`
