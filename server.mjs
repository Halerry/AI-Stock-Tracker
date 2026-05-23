import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const port = Number(process.env.PORT || 4173);
const cache = new Map();
const cacheMs = 10 * 60 * 1000;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function json(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function fallbackSeries(symbol, range = "6mo") {
  const daysByRange = { "1mo": 22, "3mo": 66, "6mo": 132, "1y": 252, "5y": 260 };
  const days = daysByRange[range] || 132;
  const seed = [...symbol].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const base = 40 + (seed % 220);
  const points = [];
  let value = base;
  for (let i = days - 1; i >= 0; i -= 1) {
    const wave = Math.sin((days - i + seed) / 11) * 0.012;
    const drift = ((seed % 13) - 5) / 10000;
    value = Math.max(2, value * (1 + wave + drift));
    const date = new Date();
    date.setDate(date.getDate() - i);
    points.push({ date: date.toISOString().slice(0, 10), close: Number(value.toFixed(2)) });
  }
  return {
    symbol,
    currency: "USD",
    price: points.at(-1)?.close ?? null,
    changePct: points.length > 1 ? ((points.at(-1).close / points.at(-2).close) - 1) * 100 : null,
    source: "fallback",
    points,
  };
}

async function fetchYahooChart(symbol, range, interval) {
  const cacheKey = `${symbol}|${range}|${interval}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.time < cacheMs) return cached.value;

  const yahooSymbol = encodeURIComponent(symbol);
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${yahooSymbol}?range=${encodeURIComponent(range)}&interval=${encodeURIComponent(interval)}&includePrePost=false`;
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 AI-stock-tracker/1.0",
      "accept": "application/json",
    },
  });
  if (!response.ok) throw new Error(`Yahoo returned ${response.status}`);
  const data = await response.json();
  const result = data?.chart?.result?.[0];
  const timestamps = result?.timestamp || [];
  const closes = result?.indicators?.quote?.[0]?.close || [];
  const meta = result?.meta || {};
  const points = timestamps
    .map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString().slice(0, 10),
      close: closes[index] == null ? null : Number(closes[index].toFixed(2)),
    }))
    .filter((point) => point.close != null);

  if (points.length < 2) throw new Error("Not enough chart points");

  const price = Number((meta.regularMarketPrice ?? points.at(-1).close).toFixed(2));
  const previous = meta.chartPreviousClose ?? points.at(-2).close;
  const changePct = previous ? ((price / previous) - 1) * 100 : null;
  const value = {
    symbol,
    currency: meta.currency || "USD",
    price,
    changePct,
    marketTime: meta.regularMarketTime ? new Date(meta.regularMarketTime * 1000).toISOString() : null,
    source: "yahoo",
    points,
  };
  cache.set(cacheKey, { time: Date.now(), value });
  return value;
}

async function handleChart(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbols = (url.searchParams.get("symbols") || "NVDA")
    .split(",")
    .map((symbol) => symbol.trim().toUpperCase())
    .filter(Boolean)
    .slice(0, 8);
  const range = url.searchParams.get("range") || "6mo";
  const interval = url.searchParams.get("interval") || (range === "1mo" ? "1d" : "1d");

  const series = await Promise.all(symbols.map(async (symbol) => {
    try {
      return await fetchYahooChart(symbol, range, interval);
    } catch (error) {
      const fallback = fallbackSeries(symbol, range);
      fallback.error = error.message;
      return fallback;
    }
  }));

  json(res, 200, {
    updatedAt: new Date().toISOString(),
    range,
    interval,
    series,
  });
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const cleanPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(publicDir, cleanPath));
  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const ext = path.extname(filePath);
    const body = await fs.readFile(filePath);
    res.writeHead(200, {
      "content-type": mimeTypes[ext] || "application/octet-stream",
      "cache-control": "no-cache",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url?.startsWith("/api/chart")) {
      await handleChart(req, res);
      return;
    }
    await serveStatic(req, res);
  } catch (error) {
    json(res, 500, { error: error.message });
  }
});

server.listen(port, () => {
  console.log(`AI stock tracker app running at http://localhost:${port}`);
});
