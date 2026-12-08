# HUMA — Learn Everyday AI in 5 Minutes a Day

**HUMA** is a friendly, jargon-free AI learning PWA ("Duolingo for everyday AI") built for students, working professionals, and curious beginners, guided by **Humi**.

## Highlights

- **Lively Interactive Landing Hero:** Flip live prompt-transformation switches across 3 real-world scenarios or test your own sentence in ~2 seconds with **Try Your Own Live**.
- **5 Core Daily Units + Zero-Wait Custom AI Units:** *Write Like a Real Person*, *Turn Long Text Into Clear Notes*, *Get Better Ideas & Decisions*, *Learn Anything Faster*, and *Double-Check & Stay Safe* — plus background pre-generated personalized units (`Unit 6+`).
- **2-Step Interactive Lessons & Mini-Games:** Teach-First live switches, 2-step Spot-the-Mistake + Tap-to-Upgrade exercises, Prompt Block Builders, celebratory Unit Complete trophies, and a **Daily 60-Second Bad Prompt Rescue** mini-game.
- **Strict Calibrated AI Coach & Privacy Shield:** Instant live Typing Meter with a real-time **Privacy Shield** that warns against pasting IDs, cards, or phone numbers, plus **Magic Polish Draft** (~2s), **Before vs. After** reply comparisons, and multi-turn **Reply Back** follow-ups.
- **125-Term Bilingual AI Glossary & Ask Humi:** Tap any dotted-underlined word in a lesson, filter 125 plain-language terms (`en` + `zh`), generate personal life examples, or ask Humi anything.
- **Consumer-First Design:** Light Mode (default) + Dark Mode toggle, full English & 中文 bilingual switch, voice input, Prompt Pocket, Daily Quests, and Badges.

## Quick Run Locally (Zero Dependencies)

```bash
cp .env.local.example .env.local
# Add your OPENDEV_API_KEY, OPENDEV_BASE_URL, OPENDEV_MODEL, and OPENDEV_FALLBACK_MODEL to .env.local
python3 server.py
```

Open **http://localhost:3000** in your browser.

## Deploy to Vercel (Zero Build Step)

1. Push this repository to GitHub (`.env.local` is gitignored — never commit API keys).
2. Import the repository in **Vercel** (`vercel.json` routes `/` to `public/` and `/api/*` to zero-dependency ES module serverless functions).
3. Add these **Environment Variables** in **Vercel → Project Settings → Environment Variables**:
   - `OPENDEV_API_KEY`
   - `OPENDEV_BASE_URL`
   - `OPENDEV_MODEL` (`gpt-4.1-mini`)
   - `OPENDEV_FALLBACK_MODEL` (`gpt-4.1-nano`)
4. Redeploy once if variables were added after initial import.

## Package as an Android APK (PWABuilder)

HUMA ships with `public/manifest.json`, `public/sw.js`, and Humi PNG app icons (`192x192`, `512x512`, `maskable`).
1. Copy your live HTTPS Vercel URL.
2. Paste it into **https://www.pwabuilder.com/** and click **Start → Package for Stores → Android → Generate Package**.
3. Download the zip and install the signed `.apk` on Android.
