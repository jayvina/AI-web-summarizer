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

### RUN IT HERE
https://ai-web-summarizer-indol.vercel.app/
