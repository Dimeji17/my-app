# 🛍️ MarketPlace App — Complete Setup Guide

> **Beginner-friendly guide.** No prior experience needed. Follow each step carefully and you'll have the app running in minutes.

---

## 📁 Folder Structure (What Each File Does)

Before we run anything, here's what all these files mean:

```
marketplace/
├── index.html              ← The main HTML page (browser entry point)
├── package.json            ← Lists all packages/libraries your app needs
├── vite.config.js          ← Config for Vite (the build/dev tool)
├── tailwind.config.js      ← Tells Tailwind CSS which files to scan
├── postcss.config.js       ← Helps Tailwind process your CSS
└── src/
    ├── main.jsx            ← Boots the React app and mounts it to index.html
    ├── index.css           ← Global styles + Tailwind import
    └── App.jsx             ← ALL your marketplace UI lives here
```

| File | Plain English |
|------|---------------|
| `index.html` | The blank canvas — React injects itself here |
| `package.json` | Like a shopping list: "I need React, Tailwind, Vite…" |
| `vite.config.js` | Tells Vite to support React (.jsx files) |
| `tailwind.config.js` | Tells Tailwind "scan these files for class names" |
| `src/main.jsx` | The app's on/off switch |
| `src/App.jsx` | The actual marketplace: navbar, cards, modals, filters |
| `src/index.css` | Imports Tailwind's CSS magic into the app |

---

## ✅ Option 1: Run Locally (VS Code)

### Step 1 — Install Node.js

Node.js is the engine that runs JavaScript on your computer (and npm is its package manager).

1. Go to **https://nodejs.org**
2. Download the **LTS** version (the "Recommended" one)
3. Run the installer — click Next → Next → Install (keep all defaults)
4. Verify it worked — open your **Terminal** (Mac/Linux) or **Command Prompt** (Windows) and type:

```bash
node --version
```

You should see something like `v20.11.0`. If you do, Node is installed ✅

```bash
npm --version
```

You should see something like `10.2.4` ✅

---

### Step 2 — Install VS Code

1. Go to **https://code.visualstudio.com**
2. Download and install for your OS
3. Open VS Code

**Recommended extension to install inside VS Code:**
- Open VS Code → Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac)
- Search for **"ES7+ React/Redux/React-Native snippets"** → Install

---

### Step 3 — Create the Project Files

**Option A: Use the terminal to scaffold automatically**

Open your Terminal (or VS Code's built-in terminal via `Ctrl+`` `) and run:

```bash
npm create vite@latest marketplace -- --template react
cd marketplace
```

Then delete the placeholder files and replace them with the provided files (see Step 4).

**Option B: Create folder manually**

1. Create a new folder on your Desktop called `marketplace`
2. Inside it, create a `src` folder
3. Place each file exactly as shown in the folder structure above

---

### Step 4 — Paste Each File

Copy the content of each file into the correct location:

| File | Location on your computer |
|------|--------------------------|
| `App.jsx` | `marketplace/src/App.jsx` |
| `main.jsx` | `marketplace/src/main.jsx` |
| `index.css` | `marketplace/src/index.css` |
| `index.html` | `marketplace/index.html` |
| `package.json` | `marketplace/package.json` |
| `vite.config.js` | `marketplace/vite.config.js` |
| `tailwind.config.js` | `marketplace/tailwind.config.js` |
| `postcss.config.js` | `marketplace/postcss.config.js` |

---

### Step 5 — Install Dependencies

In your terminal, make sure you're inside the `marketplace` folder:

```bash
cd marketplace
```

Then install all required packages:

```bash
npm install
```

This downloads React, Vite, Tailwind CSS, and everything else listed in `package.json`.  
⏳ This may take 1–2 minutes. You'll see a `node_modules` folder appear.

---

### Step 6 — Start the Development Server

```bash
npm run dev
```

You'll see output like:

```
  VITE v5.0.11  ready in 350 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.xxx:5173/
```

---

### Step 7 — Open in Browser

Open your browser and go to:

```
http://localhost:5173
```

🎉 Your MarketPlace app is now running live!

**To stop the server:** Press `Ctrl+C` in the terminal.

---

## 🌐 Option 2: Run Online with Replit (No Installation)

Replit is a free online coding environment — no downloads needed.

### Step 1 — Create a Replit Account
1. Go to **https://replit.com**
2. Click **Sign Up** → Use Google, GitHub, or email
3. Confirm your email if asked

### Step 2 — Create a New Repl
1. Click the **"+ Create Repl"** button (top right or center)
2. Search for **"React Vite"** template
3. Name it `marketplace`
4. Click **Create Repl**

### Step 3 — Replace the Files
Replit will create a default project. You need to replace the files:

1. In the left file panel, click on `src/App.jsx` → select all text → paste your `App.jsx` content
2. Do the same for `src/main.jsx`, `src/index.css`, `index.html`
3. For `package.json`, open it and paste the provided content (keep Replit's existing packages if they look the same)
4. If `tailwind.config.js` and `postcss.config.js` don't exist, create them using the "+" button in the file tree

### Step 4 — Install Tailwind CSS
In the Replit **Shell** tab (bottom panel), run:

```bash
npm install tailwindcss postcss autoprefixer
```

### Step 5 — Run the App
Click the big green **"Run"** button at the top.

Replit will start the server and show a live preview on the right side of the screen.

You'll get a **public URL** like `https://marketplace.yourusername.repl.co` — shareable with anyone!

---

## 🚀 Option 3: Deploy for Free with Vercel

Vercel lets you host your app on the internet with a real URL, for free.

### Step 1 — Push Your Code to GitHub
1. Create a free account at **https://github.com**
2. Click **"New Repository"** → name it `marketplace`
3. On your local machine, in the `marketplace` folder, run:

```bash
git init
git add .
git commit -m "Initial marketplace app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/marketplace.git
git push -u origin main
```

(Replace `YOUR_USERNAME` with your GitHub username)

### Step 2 — Create a Vercel Account
1. Go to **https://vercel.com**
2. Click **"Sign Up"** → **"Continue with GitHub"** (easiest — links your repos)

### Step 3 — Import Your Project
1. On your Vercel dashboard, click **"Add New → Project"**
2. You'll see your GitHub repos listed — click **"Import"** next to `marketplace`

### Step 4 — Configure & Deploy
Vercel auto-detects Vite. The settings should be:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Click **"Deploy"** and wait ~60 seconds.

### Step 5 — Get Your Live URL
Vercel will give you a URL like:

```
https://marketplace-abc123.vercel.app
```

Share it with anyone in the world! Every time you push new code to GitHub, Vercel auto-redeploys.

---

## 🔧 Common Errors & Fixes

### ❌ Error: `npm not recognized` (Windows)
**Cause:** Node.js wasn't installed correctly.  
**Fix:**
1. Uninstall Node.js from Control Panel
2. Reinstall from https://nodejs.org (choose LTS)
3. Restart your computer
4. Try `npm --version` again

---

### ❌ Error: `Port 5173 already in use`
**Cause:** Another app is using port 5173.  
**Fix Option A:** Stop the other process and try again  
**Fix Option B:** Run on a different port:
```bash
npm run dev -- --port 3000
```
Then open `http://localhost:3000`

---

### ❌ Tailwind CSS classes not working (no styling)
**Cause:** Tailwind isn't set up or the config is wrong.  

**Check 1:** Make sure `index.css` starts with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Check 2:** Make sure `main.jsx` imports it:
```jsx
import './index.css'
```

**Check 3:** Make sure `tailwind.config.js` has the right content path:
```js
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]
```

**Check 4:** Reinstall Tailwind:
```bash
npm install tailwindcss postcss autoprefixer
```

---

### ❌ Error: `Cannot find module 'react'`
**Cause:** Dependencies weren't installed.  
**Fix:**
```bash
npm install
```

---

### ❌ Error: `SyntaxError` or blank white page
**Cause:** A file has a typo or was pasted incorrectly.  
**Fix:** Open the browser console (`F12` → Console tab) to see the exact error. Look for the file name and line number mentioned.

---

### ❌ Images not loading
**Cause:** The app uses Unsplash image URLs — you need an internet connection.  
**Fix:** Make sure you're connected to the internet. Images load from `images.unsplash.com`.

---

## 🎓 Quick Reference: Key Commands

| Command | What it does |
|---------|-------------|
| `npm install` | Downloads all packages from `package.json` |
| `npm run dev` | Starts local development server |
| `npm run build` | Builds app for production (creates `dist/` folder) |
| `npm run preview` | Preview the production build locally |
| `Ctrl+C` | Stops the dev server |

---

## 💡 Tips for Beginners

- **Never delete `node_modules/`** while the server is running
- **Always save your files** before expecting changes to appear (`Ctrl+S`)
- **Hot reload** is automatic — changes appear instantly in the browser without refreshing
- If something breaks, try stopping the server (`Ctrl+C`) and running `npm run dev` again
- The `src/App.jsx` file is where all the UI lives — that's where you make changes

---

*Built with React + Vite + Tailwind CSS · Ready for production deployment*
