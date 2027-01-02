const grid = document.getElementById("apiGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const authFilter = document.getElementById("authFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");

let apis = [];
let activeCategory = "All";
let showSavedOnly = false;
let savedApis = new Set(JSON.parse(localStorage.getItem("apihub-saved-apis") || "[]"));

const fallbackApis = [
  ["Jikan API", "Anime & Manga", "🟢 No Key", "Anime search bot", "https://api.jikan.moe/v4/anime?q=naruto&limit=1", "https://docs.api.jikan.moe/"],
  ["PokéAPI", "Gaming & Esports", "🟢 No Key", "Pokémon explorer", "https://pokeapi.co/api/v2/pokemon/pikachu", "https://pokeapi.co/"],
  ["Open-Meteo Weather", "Weather & Air Quality", "🟢 No Key", "Local weather app", "https://api.open-meteo.com/v1/forecast?latitude=24.8607&longitude=67.0011&current=temperature_2m", "https://open-meteo.com/en/docs"],
  ["REST Countries", "Geolocation, IP & Country Data", "🟢 No Key", "Country data explorer", "https://restcountries.com/v3.1/name/pakistan", "https://restcountries.com/"],
  ["GitHub REST API", "Developer Tools, Testing & QR Codes", "🟢 No Key", "GitHub profile analyzer", "https://api.github.com/users/Sufyan-m", "https://docs.github.com/en/rest"],
  ["Open Library", "Books & Knowledge", "🟢 No Key", "Book search utility", "https://openlibrary.org/search.json?q=python", "https://openlibrary.org/developers/api"]
];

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
  const saved = savedApis.has(api.name);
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
        <button class="save-api ${saved ? "is-saved" : ""}" type="button" data-save="${api.name}" aria-pressed="${saved}">${saved ? "★ Saved" : "☆ Save"}</button>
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
    const matchesSaved = !showSavedOnly || savedApis.has(api.name);
    const haystack = `${api.name} ${api.category} ${api.useCase} ${api.auth}`.toLowerCase();
    return matchesCategory && matchesAuth && matchesSaved && (!query || haystack.includes(query));
  });

  grid.innerHTML = filtered.map(cardTemplate).join("");
  resultCount.textContent = filtered.length;
  document.getElementById("savedCount").textContent = savedApis.size;
  document.getElementById("savedToggle").setAttribute("aria-pressed", String(showSavedOnly));
  document.getElementById("savedToggle").innerHTML = `${showSavedOnly ? "★ Showing saved" : "☆ Saved"} <span>${savedApis.size}</span>`;
  emptyState.hidden = filtered.length !== 0;
  emptyState.firstElementChild.textContent = showSavedOnly && savedApis.size === 0
    ? "No saved APIs yet."
    : "Nothing in this notebook yet.";
  emptyState.lastElementChild.textContent = showSavedOnly && savedApis.size === 0
    ? "Tap ☆ Save on an API to keep it here."
    : "Try a shorter search or choose another subject.";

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

  grid.querySelectorAll("[data-save]").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.save;
      if (savedApis.has(name)) savedApis.delete(name);
      else savedApis.add(name);
      localStorage.setItem("apihub-saved-apis", JSON.stringify([...savedApis]));
      render();
    });
  });
}

async function loadApis() {
  try {
    const response = await fetch("./apis.json", { cache: "no-store" });
    if (!response.ok) throw new Error("API directory unavailable");
    apis = await response.json();
  } catch {
    apis = fallbackApis.map(([name, category, auth, useCase, endpoint, docs]) =>
      ({ name, category, auth, useCase, endpoint, docs, method: "GET" }));
  }

  document.getElementById("apiCount").textContent = apis.length || 54;
  document.getElementById("directoryTotal").textContent = apis.length || 54;
  document.getElementById("categoryCount").textContent = new Set(apis.map(api => api.category)).size;
  renderFilters();
  render();
}

searchInput.addEventListener("input", render);
authFilter.addEventListener("change", render);
document.getElementById("savedToggle").addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  render();
});
document.getElementById("surpriseButton").addEventListener("click", () => {
  const choices = apis.filter(api => isNoKey(api.auth));
  if (choices.length === 0) return;
  const pick = choices[Math.floor(Math.random() * choices.length)];
  activeCategory = "All";
  showSavedOnly = false;
  searchInput.value = pick.name;
  authFilter.value = "all";
  renderFilters();
  render();
  document.querySelector(".api-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  toast.textContent = `Random pick: ${pick.name}`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
});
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
  themeIcon.textContent = "☼";
}
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "";
  themeIcon.textContent = dark ? "☼" : "◐";
  localStorage.setItem("apihub-theme", dark ? "dark" : "light");
});

loadApis();
