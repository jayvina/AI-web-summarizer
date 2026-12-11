# AI Web Page Summarizer

Enter a URL, and the tool will automatically scrape the text from the web page and generate an AI summary for it.

- **Stack:** Next.js 14 (React frontend + API route backend in one project), Cheerio for scraping.
- **AI:** uses **no API key required** Pollinations free text API. With an optional Groq free key, the Groq API is used first (faster, more stable).
- **Live demo:** _add your Vercel link here_

## Algorithm

1. The React page (`app/page.js`) makes a request to `POST /api/summarize`, sending `{ "url": "..." }`.
2. The API route (`app/api/summarize/route.js`) loads the HTML, removes scripts/navigation/footers with Cheerio, and gets the text (max of ~12k characters).
3. The text is then fed into an AI summarization API, in this order: Groq (if there's `GROQ_API_KEY`) → Pollinations (no key) → an inbuilt offline extractive summary if both fail. The summary and provider name are then sent as JSON.
4. The React page shows "Loading..." state during the waiting period, and afterwards, it displays the title, source, and summary.

The API route also prevents local IPs from accessing it in order to prevent attacks on the internal network.

### RUN IT HERE
https://ai-web-summarizer-indol.vercel.app/
