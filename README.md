# AI Web Page Summarizer

Paste a URL, and the app scrapes the page's text and returns a short AI-written summary.

- **Stack:** Next.js 14 (React frontend + API route backend in one project), Cheerio for scraping.
- **AI:** works **without any API key** using the free [Pollinations](https://pollinations.ai) text API. If you add an optional free [Groq](https://console.groq.com/keys) key, Groq is used first (faster, more reliable).
- **Live demo:** _add your Vercel link here_

## How it works

1. The React page (`app/page.js`) sends `POST /api/summarize` with `{ "url": "..." }`.
2. The API route (`app/api/summarize/route.js`) fetches the HTML, strips scripts/nav/footers with Cheerio, and extracts the main text (capped at ~12k characters).
3. The text is sent to an AI provider, tried in this order: Groq (only if `GROQ_API_KEY` is set) → Pollinations (no key) → a built-in offline extractive summary if both are unavailable. The summary and provider name are returned as JSON.
4. The page shows a "Loading..." state while waiting, then displays the title, source and summary.

The API route also blocks localhost/private IP addresses so it can't be used to reach internal networks.

## Run locally

Requirements: [Node.js 18.18+](https://nodejs.org) and VS Code (or any editor).

### 1. Install
Open the project folder in VS Code, open the terminal (`Ctrl+` `` ` ``), and run:
```bash
npm install
```

### 2. (Optional) Add an API key
**No key is needed.** To use Groq instead, create a file named **`.env.local`** in the **project root** (same folder as `package.json`):
```
GROQ_API_KEY=your_groq_api_key_here
```
(`.env.example` is a template. `.env.local` is gitignored, so it is never pushed.)

### 3. Start the app
```bash
npm run dev
```

Open http://localhost:3000. The frontend and backend run together in this one command; the backend endpoint is `POST http://localhost:3000/api/summarize`.

Test the API directly:
```bash
curl -X POST http://localhost:3000/api/summarize \
  -H "Content-Type: application/json" \
  -d '{"url":"https://en.wikipedia.org/wiki/Ahmedabad"}'
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo (framework is auto-detected as Next.js).
3. Click **Deploy**. (Optionally add `GROQ_API_KEY` under Environment Variables.)

## Limitations

- Only reads server-rendered HTML; pages that need JavaScript to show content, or that block bots, won't work.
- Very long pages are truncated before summarizing.
