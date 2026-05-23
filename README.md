# AI Stock Tracker

Interactive local web app for tracking meaningful AI-related public stocks by category, with live price curves, comparison charts, and watchlists for speculative public names and private AI startups.

## What It Includes

- AI stock universe grouped by role: chip producers, semiconductor manufacturing, RAM / memory, cloud, data centers, AI software, cybersecurity, robotics, and future compute.
- Live historical price curves from Yahoo Finance through the local server.
- Main selected-stock chart.
- Normalized comparison chart for up to 4 selected curves.
- Search and category filters.
- "Small But Potential" watchlist for speculative AI-related public names.
- Private AI startup watchlist for companies that are not directly tradeable.
- Graceful fallback chart data if the live market-data endpoint is unavailable.

## Requirements

Install Node.js 18 or newer:

```bash
node --version
```

If that command prints a version like `v18.x`, `v20.x`, or newer, you are ready.

## Launch The App

1. Clone the repository:

```bash
git clone https://github.com/Halerry/AI-Stock-Tracker.git
```

2. Go into the project folder:

```bash
cd AI-Stock-Tracker
```

3. Start the local server:

```bash
npm start
```

4. Open the app in your browser:

```text
http://localhost:4173
```

5. If port `4173` is already in use, start with another port:

```bash
PORT=4180 npm start
```

Then open:

```text
http://localhost:4180
```

## How To Use It

1. Pick a category from the left sidebar to narrow the stock universe.
2. Use search to find a company, ticker, or stack role.
3. Click any stock card to make it the main chart.
4. Tick the "Compare" checkbox on up to 4 stocks to add them to the comparison chart.
5. Use "Clear all" in the Selected Curves section to reset the comparison chart.
6. Change the range selector to switch between 1M, 3M, 6M, 1Y, and 5Y views.
7. Click "Refresh" to pull fresh chart data.

## Market Data Note

The app requests historical chart data from Yahoo Finance using the local Node server. Quotes may be delayed, incomplete, or unavailable depending on the ticker and market. This app is a research tracker, not investment advice.

## Project Structure

```text
.
|-- package.json
|-- server.mjs
`-- public
    |-- index.html
    |-- styles.css
    `-- app.js
```

## Development

Run the same command used for launch:

```bash
npm start
```

The server serves static files from `public/` and exposes one market-data endpoint:

```text
/api/chart?symbols=NVDA,AMD&range=6mo&interval=1d
```
