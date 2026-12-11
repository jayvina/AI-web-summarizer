"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim() || loading) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="wrap">
      <h1>Paste a link. Get the gist.</h1>
      <p className="lede">
        We read the page for you and write a short summary.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="url" className="sr-only">
          Page URL
        </label>
        <input
          id="url"
          type="text"
          inputMode="url"
          placeholder="https://en.wikipedia.org/wiki/Ahmedabad"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          autoComplete="off"
        />
        <button type="submit" disabled={loading || !url.trim()}>
          {loading ? "Loading..." : "Summarize"}
        </button>
      </form>

      <div aria-live="polite">
        {loading && (
          <div className="status">
            <span className="spinner" aria-hidden="true" />
            Loading... reading the page and writing your summary.
          </div>
        )}

        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}

        {result && (
          <article className="result">
            <h2>{result.title || "Untitled page"}</h2>
            <a href={result.url} target="_blank" rel="noopener noreferrer">
              {new URL(result.url).hostname}
            </a>
            <p className="summary">{result.summary}</p>
            <p className="provider">Summarized by {result.provider}</p>
          </article>
        )}
      </div>
    </main>
  );
}
