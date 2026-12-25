# Omar Faruk (Rifat Hassan) — Personal Portfolio

Personal developer portfolio, interactive UI lab, and AI-powered showcase for **Omar Faruk (Rifat Hassan)** — Full-Stack Developer, AI Automation Engineer, and Founder of **Rifat Industry / TechyTuki**.

**Live Site:** [omarfaruk.dev.bd](https://omarfaruk.dev.bd/)

## Key Features

- **Bilingual Support (EN / BN):** Defaults to English on first visit with smooth, zero-glitch switching between English and Bengali (`?lang=en` / `?lang=bn`) via a header dropdown.
- **NURA AI Assistant:** Floating, client-side portfolio assistant with rich formatted replies (bold, italic, underline, highlights, lists), staggered typing animations, interactive project/venture/bot/certificate cards with "More" expansion buttons, horizontal scrollable suggestion chips, and persistent chat history/open state via `localStorage`.
- **Multi-Theme UI Engine:** 5 accent palettes (Sapphire, Sage Lime, Violet, Emerald, Coral), Dark & Light modes, and Soft / Sharp corner radius switching — persisted across all pages with zero flash.
- **Interactive Skill Proof Mini-Games:** Built-in 60fps Chrome Dino runner game (`#dino-canvas` with saved high score) and interactive basketball physics mini-game.
- **Achievements & Certificates Gallery:** Dedicated verifiable certificates gallery (`achievements.html`) featuring international olympiads (IPhyC 2026, IYMC 2026) and Canva AI Essentials.
- **SEO, GEO & ATS Ready:** Structured JSON-LD schema, Open Graph preview cards, `llms.txt`, `robots.txt`, `sitemap.xml`, and a clean printable A4 Resume page (`resume.html`).
- **Command Palette & Smart 404:** Quick `Ctrl + K` navigation and a custom animated `404.html` that handles nested routes cleanly.
- **Serverless Contact Pipeline:** Vercel API endpoint (`/api/contact.js`) using environment variables to forward form submissions securely to Telegram.

## Pages & Structure

```text
├── index.html          # Main landing page, hero, interactive proof games & contact
├── about.html          # Profile, background & story
├── projects.html       # Filterable projects & live web tools showcase
├── bots.html           # Telegram bots & automation overview
├── business.html       # Rifat Industry, TechyTuki & ventures
├── achievements.html   # Verifiable certificates & olympiad gallery
├── resume.html         # Printable A4 Resume / CV
├── contact.html        # Direct contact channels & form
├── 404.html            # Custom animated 404 page
├── api/contact.js      # Serverless contact handler (uses env vars)
├── tools/              # Standalone browser utilities (e.g., StyResizer)
├── assets/
│   ├── css/            # Shared & page-specific stylesheets
│   ├── js/             # Layout, i18n, NURA AI, data & interactive logic
│   └── images/         # Portraits, screenshots, certificates & OG banner
├── llms.txt            # AI crawler context summary
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # XML sitemap
└── vercel.json         # Routing, headers & redirect configuration
```

## Tech Stack

- **Frontend:** Semantic HTML5, CSS3 (Grid / Custom Properties), Vanilla JavaScript (ES6+)
- **Visuals & Motion:** Three.js, GSAP, Canvas API, custom inline SVGs
- **Automation & Backend:** Vercel Serverless Functions, Telegram Bot API, n8n workflows
- **Hosting:** Vercel with custom domain (`omarfaruk.dev.bd`)

## Local Development

1. Clone this repository and enter the project folder.
2. Run locally with any static server, or use Vercel CLI to test `/api/contact`:
   ```bash
   npx vercel dev
   ```
3. Configure environment variables locally in `.env` (never commit `.env` to Git):
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   ```

## Security Note

- All secrets and tokens are read strictly from environment variables (`process.env`).
- `.env` and secret files are excluded via `.gitignore`.

## Connect

- **Website:** [omarfaruk.dev.bd](https://omarfaruk.dev.bd/)
- **GitHub:** [@NotMrRifat](https://github.com/NotMrRifat)
- **LinkedIn:** [in/NotMrRifat](https://www.linkedin.com/in/NotMrRifat)
- **Telegram:** [@NotMrRifat](https://t.me/NotMrRifat)
- **WhatsApp:** [+880 1814-892163](https://api.whatsapp.com/send?phone=%2B8801814892163)
- **Email:** md.rifat@myself.com

---

© 2026 **Omar Faruk (Rifat Hassan)** · Crafted in Bangladesh. · *Learn · Build · Grow*
