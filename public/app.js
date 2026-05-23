const stocks = [
  ["AI chip producer", "GPU / accelerator", "NVIDIA", "NVDA", "Dominant AI training/inference GPU platform plus networking and systems.", "Core compounder", "Very high", false, "Largest direct AI hardware exposure; valuation and supply-chain concentration are the key watch items."],
  ["AI chip producer", "GPU / accelerator", "Advanced Micro Devices", "AMD", "GPU and CPU challenger with AI accelerator roadmap.", "Core challenger", "High", false, "Useful as a share-gain watch versus NVIDIA, but execution risk remains high."],
  ["AI chip producer", "Custom ASIC / networking", "Broadcom", "AVGO", "Custom AI ASICs, Ethernet networking, and infrastructure silicon.", "Core compounder", "High", false, "A major beneficiary if hyperscalers keep moving workloads to custom silicon."],
  ["AI chip producer", "Networking / custom silicon", "Marvell Technology", "MRVL", "AI data-center networking, optical DSPs, and custom silicon.", "Growth", "High", false, "Levered to AI connectivity and custom silicon ramps."],
  ["AI chip producer", "CPU / foundry / accelerator", "Intel", "INTC", "CPU franchise, AI PC exposure, foundry ambitions, and accelerator efforts.", "Turnaround", "Medium", false, "High optionality but the execution bar is demanding."],
  ["AI chip producer", "Mobile / edge AI", "Qualcomm", "QCOM", "On-device AI chips for phones, PCs, auto, and edge devices.", "Edge AI", "Medium", false, "More edge/device AI than data-center AI."],
  ["AI chip producer", "IP / architecture", "Arm Holdings", "ARM", "CPU IP used across mobile, edge, cloud, and custom silicon designs.", "Picks-and-shovels", "High", false, "Royalty model can benefit from AI device proliferation."],
  ["AI chip producer", "Wafer-scale AI systems", "Cerebras Systems", "CBRS", "Pure-play wafer-scale AI accelerator systems.", "New public pure-play", "Very high", true, "Fresh IPO with major AI upside and high volatility/valuation risk."],
  ["Semiconductor infrastructure", "Interconnect / retimers", "Astera Labs", "ALAB", "Connectivity chips for AI servers and accelerated computing clusters.", "High-growth infrastructure", "High", true, "Smaller, fast-growing AI infrastructure exposure."],
  ["Semiconductor manufacturing", "Foundry", "Taiwan Semiconductor Manufacturing", "TSM", "Leading advanced foundry for AI chips and high-performance silicon.", "Core supply chain", "Very high", false, "Critical manufacturing layer for many AI leaders."],
  ["Semiconductor manufacturing", "Lithography equipment", "ASML Holding", "ASML", "EUV lithography systems needed for leading-edge chips.", "Monopoly-like equipment", "Very high", false, "Bottleneck supplier for advanced semiconductor nodes."],
  ["Semiconductor manufacturing", "Wafer fab equipment", "Applied Materials", "AMAT", "Broad semiconductor equipment exposure across leading-edge and memory.", "Equipment", "High", false, "Benefits from fab capacity and advanced packaging investment."],
  ["Semiconductor manufacturing", "Etch / deposition equipment", "Lam Research", "LRCX", "Etch and deposition equipment with strong memory and advanced-node exposure.", "Equipment", "High", false, "Key for memory/HBM and advanced chip manufacturing."],
  ["Semiconductor manufacturing", "Process control", "KLA", "KLAC", "Process control and yield management for semiconductor fabs.", "Equipment", "High", false, "AI chip complexity raises inspection and yield-control importance."],
  ["Semiconductor manufacturing", "Test equipment", "Teradyne", "TER", "Semiconductor test equipment and industrial automation exposure.", "Equipment", "Medium", false, "Test intensity rises with complex AI chips and packages."],
  ["Memory / RAM producer", "DRAM / HBM", "Micron Technology", "MU", "DRAM, NAND, and HBM memory for AI servers.", "Memory cycle", "Very high", false, "HBM demand is the AI-specific catalyst; memory cycles remain volatile."],
  ["Memory / RAM producer", "Storage / NAND", "Western Digital", "WDC", "Storage and NAND exposure tied to data growth and AI infrastructure.", "Storage", "Medium", false, "More indirect than HBM, but AI storage demand matters."],
  ["Memory / RAM producer", "Storage", "Seagate Technology", "STX", "Mass storage for cloud and data-center workloads.", "Storage", "Medium", false, "AI data retention and cloud storage can support demand."],
  ["Memory / RAM producer", "DRAM / HBM / foundry", "Samsung Electronics", "005930", "Major memory, HBM, and semiconductor manufacturer.", "Global memory leader", "Very high", false, "Not a U.S. ticker; Yahoo uses the Korea listing symbol.", "005930.KS"],
  ["Memory / RAM producer", "DRAM / HBM", "SK Hynix", "000660", "Leading HBM memory producer for AI accelerators.", "HBM leader", "Very high", false, "Not a U.S. ticker; Yahoo uses the Korea listing symbol.", "000660.KS"],
  ["Cloud / hyperscaler", "Cloud platform", "Microsoft", "MSFT", "Azure AI, OpenAI partnership, Copilot, and enterprise AI distribution.", "Core platform", "Very high", false, "One of the broadest AI monetization platforms."],
  ["Cloud / hyperscaler", "Cloud platform", "Amazon", "AMZN", "AWS AI services, Trainium/Inferentia chips, and AI commerce tooling.", "Core platform", "Very high", false, "AWS capex and AI services are the main AI read-throughs."],
  ["Cloud / hyperscaler", "Cloud / model platform", "Alphabet", "GOOGL", "Google Cloud, Gemini, TPU chips, search/ads AI integration.", "Core platform", "Very high", false, "AI opportunity and search disruption risk live together here."],
  ["Cloud / hyperscaler", "Social / AI infrastructure", "Meta Platforms", "META", "Large-scale AI infrastructure, recommender systems, ads AI, and open models.", "Core platform", "High", false, "Huge AI capex; ad ROI and engagement are key proof points."],
  ["Cloud / hyperscaler", "Cloud / database / apps", "Oracle", "ORCL", "Cloud infrastructure and database workloads for AI customers.", "Infrastructure platform", "High", false, "AI cloud backlog and data-center capacity are core watch items."],
  ["Cloud / hyperscaler", "Enterprise AI / hybrid cloud", "IBM", "IBM", "Watsonx, hybrid cloud, consulting, and enterprise AI implementation.", "Enterprise AI", "Medium", false, "More services-led and enterprise workflow oriented."],
  ["AI cloud / data center", "GPU cloud", "CoreWeave", "CRWV", "AI cloud provider renting GPU compute capacity.", "AI infrastructure pure-play", "Very high", true, "Pure AI infrastructure exposure with capacity, debt, and customer-concentration risk."],
  ["AI cloud / data center", "AI servers", "Super Micro Computer", "SMCI", "AI server systems and rack-scale data-center hardware.", "AI server OEM", "High", true, "High operating leverage and high governance/accounting scrutiny."],
  ["AI cloud / data center", "Servers / enterprise hardware", "Dell Technologies", "DELL", "AI servers, storage, PCs, and enterprise infrastructure.", "Infrastructure", "High", false, "Broader hardware base with AI server upside."],
  ["AI cloud / data center", "Networking", "Arista Networks", "ANET", "Data-center Ethernet networking for cloud and AI clusters.", "Networking", "High", false, "AI cluster networking is a major demand driver."],
  ["AI cloud / data center", "Power / cooling", "Vertiv", "VRT", "Power and thermal management for data centers.", "Data-center picks-and-shovels", "High", false, "Benefits from AI rack power density and cooling needs."],
  ["AI cloud / data center", "Electrical infrastructure", "Eaton", "ETN", "Electrical equipment for grid and data-center power infrastructure.", "Power infrastructure", "Medium", false, "AI data-center buildout adds demand to electrification cycle."],
  ["AI cloud / data center", "Power generation", "Constellation Energy", "CEG", "Nuclear and clean power supply relevant to data-center electricity demand.", "Power supply", "Medium", false, "Indirect AI exposure through large-scale power needs."],
  ["AI cloud / data center", "Power generation", "Vistra", "VST", "Power generation and retail electricity with data-center demand read-through.", "Power supply", "Medium", false, "Indirect AI/data-center electricity beneficiary."],
  ["AI cloud / data center", "AI data-center buildout", "Applied Digital", "APLD", "Data-center infrastructure and high-performance compute hosting.", "Speculative infrastructure", "High", true, "Small, volatile AI data-center exposure."],
  ["AI cloud / data center", "Compute / energy infrastructure", "IREN", "IREN", "Data centers and compute infrastructure with AI/HPC optionality.", "Speculative infrastructure", "High", true, "Transition and execution risk, but strong AI compute narrative."],
  ["AI software / platform", "Analytics / defense AI", "Palantir Technologies", "PLTR", "AI platform for government and enterprise operational workflows.", "Core software", "Very high", false, "A flagship AI software name with valuation risk."],
  ["AI software / platform", "Data cloud", "Snowflake", "SNOW", "Data cloud and AI/ML workloads around enterprise data.", "Data infrastructure", "High", false, "AI monetization depends on data platform consumption growth."],
  ["AI software / platform", "CRM / enterprise apps", "Salesforce", "CRM", "Enterprise AI agents and CRM workflow automation.", "Enterprise software", "Medium", false, "AI must translate into durable seat or consumption growth."],
  ["AI software / platform", "Workflow automation", "ServiceNow", "NOW", "Enterprise workflow automation and AI agents.", "Enterprise software", "High", false, "Strong position for AI-driven workflow automation."],
  ["AI software / platform", "Creative software", "Adobe", "ADBE", "Generative creative tools, document AI, and enterprise content workflows.", "Creative AI", "Medium", false, "AI is both product opportunity and competitive pressure."],
  ["AI software / platform", "Observability / AI ops", "Datadog", "DDOG", "Cloud observability, security, and AI operations monitoring.", "AI operations", "Medium", false, "AI workloads can expand observability demand."],
  ["AI software / platform", "Database / developer platform", "MongoDB", "MDB", "Operational database with vector search and AI app development use cases.", "Data infrastructure", "Medium", false, "AI app buildout can support database workloads."],
  ["AI software / platform", "Enterprise AI apps", "C3.ai", "AI", "Enterprise AI application platform.", "Speculative software", "High", true, "Pure AI ticker, but business-quality and growth durability need close tracking."],
  ["AI software / platform", "Voice AI", "SoundHound AI", "SOUN", "Voice AI for restaurants, autos, and customer experience.", "Speculative software", "High", true, "Small-cap AI revenue growth with significant valuation and execution risk."],
  ["AI software / platform", "Defense / decision AI", "BigBear.ai", "BBAI", "AI decision intelligence and defense/government analytics.", "Speculative software", "High", true, "Government AI optionality, but very high volatility."],
  ["Robotics / automation", "Autonomous delivery", "Serve Robotics", "SERV", "Autonomous sidewalk delivery robots and robotics software.", "Speculative robotics", "High", true, "Tiny and volatile; watch commercial deployment evidence."],
  ["Cybersecurity AI", "Endpoint / cloud security", "CrowdStrike", "CRWD", "AI-native endpoint and cloud security platform.", "Cybersecurity", "High", false, "AI can increase both attacker sophistication and defense demand."],
  ["Cybersecurity AI", "Network security", "Palo Alto Networks", "PANW", "Cybersecurity platform with AI-driven threat detection and automation.", "Cybersecurity", "High", false, "AI security consolidation is the key thesis."],
  ["Cybersecurity AI", "Zero trust / cloud security", "Zscaler", "ZS", "Cloud security and zero-trust platform with AI security features.", "Cybersecurity", "Medium", false, "AI and cloud app growth support demand."],
  ["Cybersecurity AI", "Endpoint / data security", "SentinelOne", "S", "AI-powered endpoint and security operations platform.", "Speculative cybersecurity", "Medium", true, "Smaller security platform with operating leverage potential."],
  ["Quantum / future compute", "Quantum computing", "IonQ", "IONQ", "Quantum computing platform with long-term AI/research optionality.", "Long-duration speculative", "Medium", true, "Not a near-term AI stock, but could matter for future compute."],
  ["Quantum / future compute", "Quantum computing", "Rigetti Computing", "RGTI", "Quantum processor and cloud access company.", "Long-duration speculative", "Medium", true, "Very speculative compute optionality."]
].map(([category, subcategory, name, symbol, role, level, exposure, small, thesis, quote]) => ({
  category, subcategory, name, symbol, quote: quote || symbol, role, level, exposure, small, thesis
}));

const startups = [
  ["OpenAI", "Foundation models and AI products"],
  ["Anthropic", "Claude and enterprise model platform"],
  ["xAI", "Foundation models and large-scale compute"],
  ["Databricks", "Data and AI platform"],
  ["Mistral AI", "European foundation models"],
  ["Perplexity", "AI search and answer engine"],
  ["Hugging Face", "Model hub and developer platform"],
  ["Scale AI", "Data labeling and model evaluation"],
  ["Anduril", "Defense AI and autonomy"],
  ["Figure AI", "Humanoid robotics"]
];

const colors = ["#39b8a6", "#f4b860", "#7aa2ff", "#ef6f6c"];
const state = {
  category: "All",
  query: "",
  selected: stocks[0],
  compare: new Set(["NVDA", "AMD", "AVGO"]),
  range: "6mo",
  chartData: new Map(),
};

const els = {
  categoryFilters: document.querySelector("#categoryFilters"),
  searchInput: document.querySelector("#searchInput"),
  rangeSelect: document.querySelector("#rangeSelect"),
  refreshButton: document.querySelector("#refreshButton"),
  selectedName: document.querySelector("#selectedName"),
  selectedTicker: document.querySelector("#selectedTicker"),
  selectedCategory: document.querySelector("#selectedCategory"),
  selectedPrice: document.querySelector("#selectedPrice"),
  selectedChange: document.querySelector("#selectedChange"),
  dataSource: document.querySelector("#dataSource"),
  selectedThesis: document.querySelector("#selectedThesis"),
  clearCompareButton: document.querySelector("#clearCompareButton"),
  mainChart: document.querySelector("#mainChart"),
  compareChart: document.querySelector("#compareChart"),
  stockGrid: document.querySelector("#stockGrid"),
  stockCount: document.querySelector("#stockCount"),
  smallList: document.querySelector("#smallList"),
  startupList: document.querySelector("#startupList"),
};

function filteredStocks() {
  const query = state.query.trim().toLowerCase();
  return stocks.filter((stock) => {
    const categoryOk = state.category === "All" || stock.category === state.category;
    const queryOk = !query || [stock.name, stock.symbol, stock.category, stock.subcategory, stock.role].join(" ").toLowerCase().includes(query);
    return categoryOk && queryOk;
  });
}

function money(value, currency = "USD") {
  if (value == null || Number.isNaN(value)) return "Unavailable";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
}

function pct(value) {
  if (value == null || Number.isNaN(value)) return "Unavailable";
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function pathFromPoints(points, width, height, pad = 28, normalized = false) {
  if (!points?.length) return "";
  const values = points.map((point) => point.close).filter((value) => value != null);
  const base = values[0] || 1;
  const plotted = normalized ? values.map((value) => ((value / base) - 1) * 100) : values;
  const min = Math.min(...plotted);
  const max = Math.max(...plotted);
  const span = max - min || 1;
  return plotted.map((value, index) => {
    const x = pad + (index / Math.max(1, plotted.length - 1)) * (width - pad * 2);
    const y = height - pad - ((value - min) / span) * (height - pad * 2);
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

function renderChart(svg, seriesList, { normalized = false } = {}) {
  const width = svg.clientWidth || 900;
  const height = svg.clientHeight || 340;
  const grid = [0.2, 0.4, 0.6, 0.8].map((ratio) => `<line x1="28" x2="${width - 28}" y1="${height * ratio}" y2="${height * ratio}" stroke="#1b303b" stroke-width="1"/>`).join("");
  const paths = seriesList.map((series, index) => {
    const path = pathFromPoints(series.points, width, height, 28, normalized);
    if (!path) return "";
    return `<path d="${path}" fill="none" stroke="${colors[index % colors.length]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join("");
  const labels = seriesList.map((series, index) => `<text x="${36 + index * 118}" y="24" fill="${colors[index % colors.length]}" font-size="13" font-weight="800">${series.symbol}</text>`).join("");
  svg.innerHTML = `${grid}${paths}${labels}`;
}

async function loadCharts(symbols) {
  const unique = [...new Set(symbols)].slice(0, 8);
  const missing = unique.filter((symbol) => !state.chartData.has(`${symbol}|${state.range}`));
  if (!missing.length) return;
  const response = await fetch(`/api/chart?symbols=${missing.join(",")}&range=${state.range}&interval=1d`);
  const payload = await response.json();
  payload.series.forEach((series) => state.chartData.set(`${series.symbol}|${state.range}`, series));
}

function currentSeries(symbol) {
  return state.chartData.get(`${symbol}|${state.range}`);
}

function seriesForStock(stock) {
  return currentSeries(stock.quote);
}

async function refreshCharts() {
  const compareStocks = stocks.filter((stock) => state.compare.has(stock.symbol));
  await loadCharts([state.selected.quote, ...compareStocks.map((stock) => stock.quote)]);
  updateQuote();
  renderChart(els.mainChart, [seriesForStock(state.selected)].filter(Boolean));
  renderChart(els.compareChart, compareStocks.map(seriesForStock).filter(Boolean), { normalized: true });
}

function updateQuote() {
  const selected = state.selected;
  const series = seriesForStock(selected);
  els.selectedName.textContent = selected.name;
  els.selectedTicker.textContent = selected.symbol;
  els.selectedCategory.textContent = selected.category;
  els.selectedPrice.textContent = series ? money(series.price, series.currency) : "Loading";
  els.selectedChange.textContent = series ? pct(series.changePct) : "Loading";
  els.selectedChange.className = series?.changePct >= 0 ? "up" : "down";
  els.dataSource.textContent = series?.source === "yahoo" ? "Live API" : "Fallback";
  els.selectedThesis.textContent = `${selected.role} ${selected.thesis}`;
}

function renderFilters() {
  const categories = ["All", ...new Set(stocks.map((stock) => stock.category))];
  els.categoryFilters.innerHTML = categories.map((category) => {
    const count = category === "All" ? stocks.length : stocks.filter((stock) => stock.category === category).length;
    return `<button class="filter ${state.category === category ? "active" : ""}" data-category="${category}" type="button"><span>${category}</span><small>${count}</small></button>`;
  }).join("");
}

function renderStocks() {
  const list = filteredStocks();
  els.stockCount.textContent = `${list.length} shown`;
  els.stockGrid.innerHTML = list.map((stock) => `
    <article class="stock-card ${stock.symbol === state.selected.symbol ? "active" : ""}" data-symbol="${stock.symbol}">
      <header>
        <div>
          <strong>${stock.name}</strong>
          <p class="meta">${stock.category}</p>
        </div>
        <span class="ticker">${stock.symbol}</span>
      </header>
      <p class="meta">${stock.subcategory}</p>
      <div class="card-bottom">
        <span class="badge">${stock.exposure}</span>
        <label class="compare-check" data-stop>
          <input type="checkbox" data-compare="${stock.symbol}" ${state.compare.has(stock.symbol) ? "checked" : ""}>
          Compare
        </label>
      </div>
    </article>
  `).join("");
}

function renderWatchLists() {
  els.smallList.innerHTML = stocks.filter((stock) => stock.small).map((stock) => `
    <div class="watch-item">
      <strong>${stock.name} <span class="ticker">${stock.symbol}</span></strong>
      <p>${stock.thesis}</p>
    </div>
  `).join("");
  els.startupList.innerHTML = startups.map(([name, note]) => `
    <div class="watch-item">
      <strong>${name}</strong>
      <p>${note}. Private, not directly tradeable.</p>
    </div>
  `).join("");
}

function renderAll() {
  renderFilters();
  renderStocks();
  renderWatchLists();
  updateQuote();
}

els.categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderAll();
});

els.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderStocks();
});

els.rangeSelect.addEventListener("change", async (event) => {
  state.range = event.target.value;
  await refreshCharts();
});

els.refreshButton.addEventListener("click", async () => {
  state.chartData.clear();
  await refreshCharts();
});

els.clearCompareButton.addEventListener("click", async () => {
  state.compare.clear();
  renderStocks();
  await refreshCharts();
});

els.stockGrid.addEventListener("click", async (event) => {
  const checkbox = event.target.closest("[data-compare]");
  if (checkbox) {
    const symbol = checkbox.dataset.compare;
    if (checkbox.checked && state.compare.size >= 4) {
      checkbox.checked = false;
      return;
    }
    checkbox.checked ? state.compare.add(symbol) : state.compare.delete(symbol);
    await refreshCharts();
    return;
  }
  const card = event.target.closest("[data-symbol]");
  if (!card) return;
  state.selected = stocks.find((stock) => stock.symbol === card.dataset.symbol) || state.selected;
  renderStocks();
  await refreshCharts();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("resize", () => {
  renderChart(els.mainChart, [seriesForStock(state.selected)].filter(Boolean));
  renderChart(els.compareChart, stocks.filter((stock) => state.compare.has(stock.symbol)).map(seriesForStock).filter(Boolean), { normalized: true });
});

renderAll();
refreshCharts();
setInterval(() => {
  state.chartData.clear();
  refreshCharts();
}, 5 * 60 * 1000);
