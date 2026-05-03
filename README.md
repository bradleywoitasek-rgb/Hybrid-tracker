# Hybrid Tracker — PWA

Your 8-week training tracker as an installable web app. Works offline, looks like a native iOS app once installed to your home screen.

## What you need

- A computer (Mac, Windows, or Linux)
- A free [GitHub account](https://github.com/signup)
- A free [Vercel account](https://vercel.com/signup) (sign up with GitHub)
- Node.js installed: [nodejs.org](https://nodejs.org) (download the LTS version)

Total time: ~30 minutes including signups.

---

## Step 1: Get the code on your computer

1. Download/unzip this folder somewhere you can find it (e.g., Desktop)
2. Open Terminal (Mac) or Command Prompt (Windows)
3. Navigate to the folder:
   ```
   cd ~/Desktop/hybrid-tracker
   ```
   (Adjust path to wherever you put it)

## Step 2: Test locally

Run these commands one at a time:

```bash
npm install
npm run dev
```

It will print a URL like `http://localhost:5173` — open that in your browser. You should see the Hybrid Tracker. Click "Start Week 1" and play around.

When done testing, press `Ctrl+C` in the terminal to stop the dev server.

## Step 3: Push to GitHub

1. Go to [github.com/new](https://github.com/new) and create a new repository called `hybrid-tracker` (set it to Private if you want)
2. **Don't** initialize with README/gitignore — just create empty
3. Back in your terminal, run:

```bash
git init
git add .
git commit -m "initial"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/hybrid-tracker.git
git push -u origin main
```

(Replace `YOUR-USERNAME` with your actual GitHub username)

You'll be prompted to authenticate. The simplest way: install [GitHub Desktop](https://desktop.github.com), sign in once, and it handles auth automatically.

## Step 4: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import" next to your `hybrid-tracker` repo
3. Leave all defaults — Vercel auto-detects Vite
4. Click **Deploy**
5. Wait ~60 seconds. You'll get a URL like `hybrid-tracker-xyz.vercel.app`

That's it. The app is live.

## Step 5: Install on your iPhone

1. Open Safari (must be Safari, not Chrome) on your iPhone
2. Go to your Vercel URL
3. Tap the **Share** button (square with arrow)
4. Scroll down, tap **Add to Home Screen**
5. Tap **Add**

It now lives on your home screen as "Hybrid". Tap to open — full-screen, no Safari UI, looks like a native app.

---

## Updating the app later

Want to tweak anything? Edit the files locally, then:

```bash
git add .
git commit -m "what changed"
git push
```

Vercel automatically redeploys within a minute. Your phone gets the update next time you open the app.

## Your data

All your training data is saved in your phone's browser storage (`localStorage`). It stays on your device — nothing is uploaded anywhere. The downside: clearing Safari data will wipe it. If you want cloud sync, that's a future upgrade (Supabase or Firebase, ~1 hour of work).

## Troubleshooting

- **`npm install` fails**: make sure Node.js is installed (`node --version` should show v18+)
- **Page is blank**: open browser dev tools (F12) and check the console for errors
- **Won't install on iPhone**: must be Safari, must be HTTPS (Vercel URLs are always HTTPS)
- **Icons look wrong after install**: delete from home screen and re-add

## File structure

```
hybrid-tracker/
├── src/
│   ├── App.jsx          ← main app code
│   ├── main.jsx
│   └── index.css
├── public/              ← icons
├── index.html
├── vite.config.js       ← PWA config
├── package.json
└── README.md
```
# Hybrid-tracker
