const grid = document.getElementById("apiGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const authFilter = document.getElementById("authFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");

let apis = [];
let activeCategory = "All";

const fallbackApis = [
  ["Jikan API", "Anime & Manga", "🟢 No Key", "Anime search bot", "https://api.jikan.moe/v4/anime?q=naruto&limit=1", "https://docs.api.jikan.moe/"],
  ["PokéAPI", "Gaming & Esports", "🟢 No Key", "Pokémon explorer", "https://pokeapi.co/api/v2/pokemon/pikachu", "https://pokeapi.co/"],
  ["Open-Meteo Weather", "Weather & Air Quality", "🟢 No Key", "Local weather app", "https://api.open-meteo.com/v1/forecast?latitude=24.8607&longitude=67.0011&current=temperature_2m", "https://open-meteo.com/en/docs"],
  ["REST Countries", "Geolocation, IP & Country Data", "🟢 No Key", "Country data explorer", "https://restcountries.com/v3.1/name/pakistan", "https://restcountries.com/"],
  ["GitHub REST API", "Developer Tools, Testing & QR Codes", "🟢 No Key", "GitHub profile analyzer", "https://api.github.com/users/Sufyan-m", "https://docs.github.com/en/rest"],
  ["Open Library", "Books & Knowledge", "🟢 No Key", "Book search utility", "https://openlibrary.org/search.json?q=python", "https://openlibrary.org/developers/api"]
];

function markdownLink(text) {
  const match = text.match(/\[([^\]]+)\]\(([^)]+)\)/);
  return match ? { label: match[1], url: match[2] } : { label: "Docs", url: "#" };
}

function splitMarkdownRow(row) {
  return row.replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
}

function parseReadme(markdown) {
  const categories = [];
  let category = "";

  for (const line of markdown.split("\n")) {
    const heading = line.match(/^### (\d+)\.\s+(.+)$/);
    if (heading) category = heading[2].trim();

    if (!line.startsWith("|") || line.includes("API Name") || /^\|\s*-+/.test(line)) continue;
    if (!category) continue;

    const cells = splitMarkdownRow(line);
    if (cells.length < 6) continue;
    const docs = markdownLink(cells[4]);

    categories.push({
      name: cells[0].replace(/\*\*/g, ""),
      category,
      auth: cells[1],
      method: cells[2].replace(/`/g, ""),
      endpoint: cells[3].replace(/`/g, ""),
      docs: docs.url,
      useCase: cells[5]
    });
  }
  return categories;
}

function initials(name) {
  return name.split(/[\s-]+/).filter(Boolean).slice(0, 2).map(word => word[0]).join("").toUpperCase();
}

function isNoKey(auth) {
  return auth.includes("🟢");
}

function renderFilters() {
  const categories = ["All", ...new Set(apis.map(api => api.category))];
  categoryFilters.innerHTML = categories.map(category =>
    `<button class="filter-chip ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">${category}</button>`
  ).join("");

  categoryFilters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      render();
    });
  });
}

function cardTemplate(api) {
  const noKey = isNoKey(api.auth);
  return `
    <article class="api-card">
      <div class="card-top">
        <div class="api-icon">${initials(api.name)}</div>
        <span class="auth-badge ${noKey ? "no-key" : "key"}">${noKey ? "No Key" : "Free Key"}</span>
      </div>
      <h3>${api.name}</h3>
      <p class="use-case">${api.useCase}</p>
      <span class="category-name">${api.category}</span>
      <div class="card-actions">
        <button type="button" data-copy="${api.endpoint.replace(/"/g, "&quot;")}">Copy endpoint</button>
        <a href="${api.docs}" target="_blank" rel="noreferrer">Docs ↗</a>
      </div>
    </article>
  `;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const auth = authFilter.value;
  const filtered = apis.filter(api => {
    const matchesCategory = activeCategory === "All" || api.category === activeCategory;
    const matchesAuth = auth === "all" || (auth === "no-key" ? isNoKey(api.auth) : !isNoKey(api.auth));
    const haystack = `${api.name} ${api.category} ${api.useCase} ${api.auth}`.toLowerCase();
    return matchesCategory && matchesAuth && (!query || haystack.includes(query));
  });

  grid.innerHTML = filtered.map(cardTemplate).join("");
  resultCount.textContent = filtered.length;
  emptyState.hidden = filtered.length !== 0;

  grid.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const endpoint = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(endpoint);
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1800);
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = endpoint;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1800);
      }
    });
  });
}

async function loadApis() {
  try {
    const response = await fetch("../README.md", { cache: "no-store" });
    if (!response.ok) throw new Error("README unavailable");
    apis = parseReadme(await response.text());
  } catch {
    apis = fallbackApis.map(([name, category, auth, useCase, endpoint, docs]) =>
      ({ name, category, auth, useCase, endpoint, docs, method: "GET" }));
  }

  document.getElementById("apiCount").textContent = apis.length ? `${apis.length}+` : "54+";
  document.getElementById("categoryCount").textContent = new Set(apis.map(api => api.category)).size;
  renderFilters();
  render();
}

searchInput.addEventListener("input", render);
authFilter.addEventListener("change", render);
document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("apihub-theme");
if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  themeIcon.textContent = "☀";
}
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "";
  themeIcon.textContent = dark ? "☀" : "☾";
  localStorage.setItem("apihub-theme", dark ? "dark" : "light");
});

loadApis();
