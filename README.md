<div align="center">

# Free Public APIs Hub

**Discover APIs. Explore endpoints. Build something useful.**

A curated, documentation-first directory of public APIs for developers, students, and builders — organized by category with official documentation links, copy-ready endpoints, honest authentication notes, and beginner-friendly Python examples.

[![APIs](https://img.shields.io/badge/APIs-54-2ea44f?style=flat-square)](#api-directory)
[![Categories](https://img.shields.io/badge/Categories-15-0969da?style=flat-square)](#expansion-roadmap)
[![Python](https://img.shields.io/badge/Python-3.8%2B-3776AB?style=flat-square&logo=python&logoColor=white)](#quick-start)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square&logo=github)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[**Website (enable GitHub Pages first)**](https://sufyan-m.github.io/free-public-apis-hub/) ·
[Explore the API Directory](#api-directory) · [Quick Start](#quick-start) · [Authentication Guide](#authentication-and-api-usage-guide) · [Expansion Roadmap](#expansion-roadmap) · [Contributing](#contributing)

</div>

---

## Project Overview

**Free Public APIs Hub** is an open-source reference directory of public APIs maintained as a clean, searchable repository. It is **not** a hosted API gateway, CLI application, or automated uptime monitor — it is a practical catalog designed to take you from *"What API can I use?"* to a working HTTP request as quickly as possible.

### Who this is for

- **Students and beginners** learning how REST, GraphQL, JSON responses, and HTTP headers work in Python.
- **Indie developers and hackathon builders** looking for free-tier or no-key data sources to prototype tools.
- **Contributors** who want to share reliable public APIs or help verify and improve existing entries.

### Why authentication accuracy matters

Many API lists label everything as "free" without telling you that an endpoint actually requires a `POST` body, a bearer token, a custom `User-Agent`, or an account key with strict daily caps. This directory distinguishes between **genuinely keyless GET endpoints**, **restricted public demo keys**, and **free-tier API keys** so you know what to expect before writing code.

---

## Features

### Available Now

| Capability | Details |
|---|---|
| **Categorized API Catalog** | 54 unique APIs organized across 15 focused categories. |
| **Honest Authentication Labels** | Clearly separates no-key endpoints, limited public demos, and free-key tiers. |
| **Copy-Ready Endpoints & Methods** | Inline URLs paired with exact HTTP methods (`GET`, `POST`, `POST (GraphQL)`). |
| **Official Documentation Links** | Direct links to provider docs and API guides. |
| **Python Usage & Error Handling** | Practical `requests` examples using timeouts, status checks, and environment variables. |
| **Structured Contribution Setup** | Dedicated [CONTRIBUTING.md](CONTRIBUTING.md), entry template, and PR checklist. |

### Planned (Not Yet Implemented)

- Interactive Python CLI API explorer and endpoint tester.
- Automated link and endpoint health verification scripts.
- Expanded category coverage (225+ APIs initially, 20–30+ categories long term).

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Repository Structure](#repository-structure)
- [API Directory](#api-directory)
  - [1. Anime & Manga](#1-anime--manga)
  - [2. Gaming & Esports](#2-gaming--esports)
  - [3. Cryptocurrency & Market Data](#3-cryptocurrency--market-data)
  - [4. Currency & Stock Market Data](#4-currency--stock-market-data)
  - [5. Weather & Air Quality](#5-weather--air-quality)
  - [6. Geolocation, IP & Country Data](#6-geolocation-ip--country-data)
  - [7. AI, LLMs & Language](#7-ai-llms--language)
  - [8. Developer Tools, Testing & QR Codes](#8-developer-tools-testing--qr-codes)
  - [9. Movies & TV Shows](#9-movies--tv-shows)
  - [10. Music & Audio](#10-music--audio)
  - [11. Books & Knowledge](#11-books--knowledge)
  - [12. Science, Space & Biodiversity](#12-science-space--biodiversity)
  - [13. Food & Nutrition](#13-food--nutrition)
  - [14. Health & Fitness Information](#14-health--fitness-information)
  - [15. Fun, Trivia & Animals](#15-fun-trivia--animals)
  - [Provider & Endpoint Notes](#provider--endpoint-notes)
- [Authentication and API Usage Guide](#authentication-and-api-usage-guide)
- [API Testing and Troubleshooting](#api-testing-and-troubleshooting)
- [Project Ideas](#project-ideas)
- [Expansion Roadmap](#expansion-roadmap)
- [Future Features and Roadmap](#future-features-and-roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Quick Start

This repository is a documentation-first resource — there is no `main.py`, package installer, or background service to configure. You can browse the tables directly on GitHub or clone the repository locally to keep it as a reference while coding.

### 1. Clone the repository

```bash
git clone https://github.com/Sufyan-m/free-public-apis-hub.git
```

### 2. Enter the project directory

```bash
cd free-public-apis-hub
```

### 3. Install `requests` (only if running the Python examples)

```bash
python -m pip install requests
```

### 4. Send your first API request

Save this snippet in a local test script (for example, `test_api.py`) or run it in a Python shell:

```python
import requests

url = "https://api.jikan.moe/v4/anime?q=naruto&limit=1"

response = requests.get(url, timeout=10)
response.raise_for_status()

payload = response.json()
anime = payload["data"][0]

print(f"Title: {anime['title']} | Episodes: {anime['episodes']}")
```

<details>
<summary>Sample JSON response structure (abbreviated)</summary>

```json
{
  "data": [
    {
      "mal_id": 20,
      "title": "Naruto",
      "type": "TV",
      "episodes": 220,
      "status": "Finished Airing"
    }
  ]
}
```

</details>

**What this code does:**
1. Sets a `timeout=10` so your script does not hang indefinitely if an API server is slow.
2. Calls `response.raise_for_status()` to catch HTTP errors (`4xx`/`5xx`) before parsing.
3. Parses the response body with `.json()` and extracts the fields you need.

---

## Website Deployment

The static website is in [`docs/`](docs/). To publish it, open the repository's **Settings → Pages**, choose **GitHub Actions** as the build source, and save. The `Deploy API directory to GitHub Pages` workflow will publish the site; if its first run already failed, rerun it from the **Actions** tab after enabling Pages.

---

## Repository Structure

```text
free-public-apis-hub/
├── .github/
│   ├── workflows/
│   │   └── pages.yml              # Deploy the static website to GitHub Pages
│   └── PULL_REQUEST_TEMPLATE.md   # Checklist for API submissions and doc updates
├── docs/
│   ├── apis.json                  # API catalog data for the website
│   ├── app.js                     # Search, filters, and theme controls
│   ├── index.html                 # Website page
│   ├── styles.css                 # Website styles
│   └── API_ENTRY_TEMPLATE.md      # Standard row format and metadata guide
├── CONTRIBUTING.md                # Contributor workflow and inclusion standards
├── LICENSE                        # MIT License
└── README.md                      # Main API directory, guides, and roadmap
```

---

## API Directory

**54 unique APIs across 15 categories.**

### Authentication Legend

- `🟢 No Key`: Public endpoint that works without registration or an API key for the example request.
- `🟡 Free Key`: Requires registering for an API key or access token (a free tier is offered, subject to provider limits).
- **Important:** Only simple `GET` endpoints without custom headers or keys can be opened directly in a browser bar. Endpoints marked `POST`, `POST (GraphQL)`, or requiring headers/keys must be called with `curl`, Python `requests`, or an API client, and placeholders like `YOUR_API_KEY` must be replaced with your own key.

---

### 1. Anime & Manga

5 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Jikan API | 🟢 No Key | `GET` | `https://api.jikan.moe/v4/anime?q=naruto&limit=1` | [Official Docs](https://docs.api.jikan.moe/) | Anime search bot |
| Kitsu API | 🟢 No Key | `GET` | `https://kitsu.io/api/edge/anime?page%5Blimit%5D=5` | [Official Docs](https://hummingbird-me.github.io/api-docs/) | Anime catalog viewer |
| AniList GraphQL | 🟢 No Key | `POST (GraphQL)` | `https://graphql.anilist.co` | [Official Docs](https://docs.anilist.co/) | Anime recommendation app |
| MangaDex API | 🟢 No Key | `GET` | `https://api.mangadex.org/manga?limit=5&includes%5B%5D=cover_art` | [Official Docs](https://api.mangadex.org/docs/) | Manga discovery tool |
| Nekos.best | 🟢 No Key | `GET` | `https://nekos.best/api/v2/neko` | [Official Docs](https://nekos.best/) | Anime image fetcher |

---

### 2. Gaming & Esports

6 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| PokéAPI | 🟢 No Key | `GET` | `https://pokeapi.co/api/v2/pokemon/pikachu` | [Official Docs](https://pokeapi.co/) | Pokémon explorer |
| FreeToGame | 🟢 No Key | `GET` | `https://www.freetogame.com/api/games` | [Official Docs](https://www.freetogame.com/api-doc) | Free PC games finder |
| CheapShark | 🟢 No Key | `GET` | `https://www.cheapshark.com/api/1.0/deals?storeID=1` | [Official Docs](https://apidocs.cheapshark.com/) | Game deals tracker |
| Chess.com Published Data | 🟢 No Key | `GET` | `https://api.chess.com/pub/player/hikaru` | [Official Docs](https://www.chess.com/news/view/published-data-api) | Chess stats dashboard |
| OpenDota | 🟢 No Key | `GET` | `https://api.opendota.com/api/heroStats` | [Official Docs](https://docs.opendota.com/) | Dota 2 statistics app |
| TypeMatchup | 🟢 No Key | `GET` | `https://www.typematchup.org/api/agent/search?q=garchomp` | [OpenAPI Spec](https://www.typematchup.org/openapi.json) | Pokémon type lookup CLI |

---

### 3. Cryptocurrency & Market Data

5 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Binance API | 🟢 No Key | `GET` | `https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT` | [Official Docs](https://developers.binance.com/docs/binance-spot-api-docs) | Crypto price tracker |
| Bitpont | 🟢 No Key (public reads) | `GET` | `https://www.bitpont.com/api/v1/read/options.contracts?currency=ETH&limit=3` | [Official Docs](https://www.bitpont.com/developers/api-reference/) | ETH options expiry calendar |
| CoinPaprika | 🟢 No Key | `GET` | `https://api.coinpaprika.com/v1/tickers/btc-bitcoin` | [Official Docs](https://docs.coinpaprika.com/) | Crypto market dashboard |
| CoinGecko | 🟢 No Key (strict) / 🟡 Free Key | `GET` | `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd` | [Official Docs](https://docs.coingecko.com/) | Crypto portfolio viewer |
| TronixRent | 🟢 No Key (quotes only) | `GET` | `https://tronix.rent/v1/dashboard` | [Endpoint Notes](https://gist.github.com/info14fourteen-creator/27d132c7b6f4c32c5d26149ca6354be0) | TRON energy/bandwidth quotes |

---

### 4. Currency & Stock Market Data

2 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Frankfurter | 🟢 No Key | `GET` | `https://api.frankfurter.dev/v2/rates?base=USD&quotes=PKR` | [Official Docs](https://frankfurter.dev/) | Currency converter |
| Alpha Vantage | 🟡 Free Key | `GET` | `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=IBM&apikey=YOUR_API_KEY` | [Official Docs](https://www.alphavantage.co/documentation/) | Stock market dashboard |

---

### 5. Weather & Air Quality

2 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Open-Meteo Weather | 🟢 No Key (non-commercial) | `GET` | `https://api.open-meteo.com/v1/forecast?latitude=24.8607&longitude=67.0011&current=temperature_2m,relative_humidity_2m,wind_speed_10m` | [Official Docs](https://open-meteo.com/en/docs) | Local weather app |
| Open-Meteo Air Quality | 🟢 No Key (non-commercial) | `GET` | `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=24.8607&longitude=67.0011&current=pm10,pm2_5,us_aqi` | [Official Docs](https://open-meteo.com/en/docs/air-quality-api) | Air quality dashboard |

---

### 6. Geolocation, IP & Country Data

4 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Sunrise-Sunset | 🟢 No Key | `GET` | `https://api.sunrise-sunset.org/json?lat=24.8607&lng=67.0011&formatted=0` | [Official Docs](https://sunrise-sunset.org/api) | Sunrise & sunset tracker |
| Open-Meteo Geocoding | 🟢 No Key (non-commercial) | `GET` | `https://geocoding-api.open-meteo.com/v1/search?name=Karachi&count=5&language=en&format=json` | [Official Docs](https://open-meteo.com/en/docs/geocoding-api) | City & coordinate search |
| IPify | 🟢 No Key | `GET` | `https://api.ipify.org?format=json` | [Official Docs](https://www.ipify.org/) | Public IP lookup utility |
| REST Countries | 🟢 No Key | `GET` | `https://restcountries.com/v3.1/name/pakistan` | [Official Docs](https://restcountries.com/) | Country data explorer |

---

### 7. AI, LLMs & Language

5 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Datamuse | 🟢 No Key | `GET` | `https://api.datamuse.com/words?rel_syn=happy` | [Official Docs](https://www.datamuse.com/api/) | Vocabulary & word-finding tool |
| Google Gemini | 🟡 Free Key | `POST` | `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` | [Official Docs](https://ai.google.dev/gemini-api/docs) | AI chatbot & assistant |
| Groq Cloud | 🟡 Free Key | `GET` / `POST` | `https://api.groq.com/openai/v1/models` | [Official Docs](https://console.groq.com/docs/overview) | Fast LLM inference app |
| Hugging Face Inference | 🟡 Free Key | `POST` | `https://router.huggingface.co/v1/chat/completions` | [Official Docs](https://huggingface.co/docs/inference-providers/index) | Multi-provider NLP app |
| OpenRouter | 🟡 Free Key (catalog public) | `GET` / `POST` | `https://openrouter.ai/api/v1/models` | [Official Docs](https://openrouter.ai/docs/quickstart) | Multi-model AI router |

---

### 8. Developer Tools, Testing & QR Codes

4 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| GitHub REST API | 🟢 No Key (token for higher limits) | `GET` | `https://api.github.com/users/Sufyan-m` | [Official Docs](https://docs.github.com/en/rest) | GitHub profile analyzer |
| JSONPlaceholder | 🟢 No Key | `GET` | `https://jsonplaceholder.typicode.com/posts/1` | [Official Docs](https://jsonplaceholder.typicode.com/guide/) | REST client practice |
| HTTPBin | 🟢 No Key | `GET` | `https://httpbin.org/get` | [Official Docs](https://httpbin.org/) | HTTP header & request tester |
| QR Server API | 🟢 No Key | `GET` | `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HelloWorld` | [Official Docs](https://goqr.me/api/) | QR code generator |

---

### 9. Movies & TV Shows

2 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| TVMaze | 🟢 No Key | `GET` | `https://api.tvmaze.com/search/shows?q=breaking+bad` | [Official Docs](https://www.tvmaze.com/api) | TV series search tool |
| OMDb API | 🟡 Free Key | `GET` | `https://www.omdbapi.com/?t=Inception&apikey=YOUR_API_KEY` | [Official Docs](https://www.omdbapi.com/) | Movie metadata dashboard |

---

### 10. Music & Audio

3 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| MusicBrainz | 🟢 No Key (`User-Agent` required) | `GET` | `https://musicbrainz.org/ws/2/artist/?query=artist:radiohead&fmt=json` | [Official Docs](https://musicbrainz.org/doc/MusicBrainz_API) | Music metadata explorer |
| iTunes Search API | 🟢 No Key | `GET` | `https://itunes.apple.com/search?term=linkin+park&entity=song&limit=5` | [Official Docs](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/) | Music & album search app |
| TheAudioDB | 🟡 Public Test Key / Free Tier | `GET` | `https://www.theaudiodb.com/api/v1/json/123/search.php?s=coldplay` | [Official Docs](https://www.theaudiodb.com/free_music_api) | Artist bio & discography app |

---

### 11. Books & Knowledge

2 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Wikipedia REST API | 🟢 No Key | `GET` | `https://en.wikipedia.org/api/rest_v1/page/summary/Python_(programming_language)` | [Official Docs](https://en.wikipedia.org/api/rest_v1/) | Topic summary tool |
| Open Library | 🟢 No Key | `GET` | `https://openlibrary.org/search.json?q=python` | [Official Docs](https://openlibrary.org/developers/api) | Book search utility |

---

### 12. Science, Space & Biodiversity

3 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| SpaceX API | 🟢 No Key *(Archived / Unreliable)* | `GET` | `https://api.spacexdata.com/v4/launches/latest` | [GitHub Repo](https://github.com/r-spacex/SpaceX-API) | Historical launch reference |
| GBIF API | 🟢 No Key | `GET` | `https://api.gbif.org/v1/species/match?name=Panthera+tigris` | [Official Docs](https://techdocs.gbif.org/en/openapi/) | Species & biodiversity lookup |
| NASA Open APIs | 🟡 Free Key (`DEMO_KEY` limited) | `GET` | `https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY` | [Official Docs](https://api.nasa.gov/) | Astronomy picture explorer |

---

### 13. Food & Nutrition

4 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| TheMealDB | 🟢 No Key (test key `1`) | `GET` | `https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata` | [Official Docs](https://www.themealdb.com/api.php) | Recipe finder |
| Open Food Facts | 🟢 No Key | `GET` | `https://world.openfoodfacts.org/api/v2/product/737628064502.json` | [Official Docs](https://openfoodfacts.github.io/openfoodfacts-server/api/) | Barcode & nutrition lookup |
| Fruityvice | 🟢 No Key | `GET` | `https://www.fruityvice.com/api/fruit/all` | [Official Docs](https://www.fruityvice.com/) | Fruit nutrition explorer |
| USDA FoodData Central | 🟡 Free Key (`DEMO_KEY` limited) | `GET` | `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=DEMO_KEY&query=apple` | [Official Docs](https://fdc.nal.usda.gov/api-guide.html) | Food nutrient database |

---

### 14. Health & Fitness Information

2 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| wger Workout Manager | 🟢 No Key (public) / 🟡 Free Token (user data) | `GET` | `https://wger.de/api/v2/exerciseinfo/?language=2&limit=5` | [Official Docs](https://wger.de/en/software/api) | Exercise reference app |
| Health Vietnam | 🟢 No Key *(Cloudflare-gated)* | `GET` | `https://healthvietnam.com/api/search.json?q=diabetes` | [Official Docs](https://healthvietnam.com/en/ai-agent) | Health knowledge lookup |

---

### 15. Fun, Trivia & Animals

5 APIs currently listed.

| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
| Open Trivia DB | 🟢 No Key | `GET` | `https://opentdb.com/api.php?amount=10&type=multiple` | [Official Docs](https://opentdb.com/api_config.php) | Quiz game generator |
| JokeAPI | 🟢 No Key | `GET` | `https://v2.jokeapi.dev/joke/Programming?type=single` | [Official Docs](https://jokeapi.dev/) | Developer joke bot |
| Advice Slip | 🟢 No Key | `GET` | `https://api.adviceslip.com/advice` | [Official Docs](https://api.adviceslip.com/) | Random advice utility |
| Dog CEO API | 🟢 No Key | `GET` | `https://dog.ceo/api/breeds/image/random` | [Official Docs](https://dog.ceo/dog-api/) | Random dog image fetcher |
| TheCatAPI | 🟡 Free Key (1 random image without key) | `GET` | `https://api.thecatapi.com/v1/images/search` | [Official Docs](https://thecatapi.com/) | Cat breed & image explorer |

---

### Provider & Endpoint Notes

Important details observed during documentation and endpoint checks:

- **AniList GraphQL:** Requires a `POST` request with `Content-Type: application/json` and a JSON body like `{"query": "{ Media(id: 1, type: ANIME) { title { romaji } } }"}`. Opening the URL with `GET` returns `404`.
- **AI / LLM Providers:**
  - **Google Gemini:** `:generateContent` is a `POST` endpoint requiring a JSON `contents` payload and your API key via the `x-goog-api-key` header (or `?key=YOUR_API_KEY`). Calling it with `GET` returns `404`.
  - **Groq Cloud:** Requires `Authorization: Bearer YOUR_GROQ_API_KEY` even on `GET /openai/v1/models` (calling without a key returns `401`). Chat completions use `POST https://api.groq.com/openai/v1/chat/completions`.
  - **Hugging Face Inference:** `https://router.huggingface.co/v1/chat/completions` requires `POST`, an `Authorization: Bearer YOUR_HF_TOKEN` header, and an OpenAI-compatible JSON payload (`model`, `messages`).
  - **OpenRouter:** `GET https://openrouter.ai/api/v1/models` returns the public model list without a key, while inference (`POST https://openrouter.ai/api/v1/chat/completions`) requires `Authorization: Bearer YOUR_OPENROUTER_API_KEY` and a JSON body.
- **Cryptocurrency & Market Data:**
  - **Bitpont:** Read `option_details.expiry` in each `data.items` entry as Unix seconds. Use `data.nextPage` as the next `page` when present. The free tier allows 30 request units per minute per IP, subject to shared limits.
  - **CoinGecko:** Unauthenticated `GET` requests work for quick tests (~5 calls/min IP-shared cap), while a free Demo API key (`x-cg-demo-api-key` header) increases limits to 100 calls/min and 10,000 calls/month.
  - **TronixRent:** `GET /v1/dashboard` returns public pricing quotes without authentication; creating actual energy/bandwidth rental orders is a paid operation.
  - **Alpha Vantage & OMDb:** Replace `YOUR_API_KEY` with a free registered key; free tiers enforce daily/minute caps and stock data may be delayed.
- **Music, Knowledge & Developer Utilities:**
  - **MusicBrainz:** Enforces a strict rate limit (1 request/second) and requires an identifiable `User-Agent` header (e.g., `MyApp/1.0 (contact@example.com)`). Busy periods or missing headers can trigger `503`.
  - **Wikipedia REST API:** Wikimedia policies ask for a descriptive `User-Agent` header in automated scripts.
  - **TheAudioDB & TheMealDB:** Path keys `123` (TheAudioDB) and `1` (TheMealDB) are restricted public test keys intended for development and experimentation.
  - **GitHub REST API:** Unauthenticated requests are capped at 60 requests/hour per IP; passing a personal token raises the limit to 5,000/hour.
  - **QR Server API:** Returns raw PNG image bytes (`image/png`), not JSON — save `response.content` instead of calling `.json()`.
- **Science, Health & Rate-Limited Endpoints:**
  - **NASA Open APIs & USDA FoodData Central:** `DEMO_KEY` has strict IP rate limits (`api.nasa.gov` returned `503` intermittently during verification; `fdc.nal.usda.gov` docs blocked automated bot user-agents with `403`, while the `api.nal.usda.gov` endpoint succeeded). Register for your own free key for regular apps.
  - **wger Workout Manager:** Public reference endpoints such as `/api/v2/exerciseinfo/` require no authentication, whereas user-specific routines and logs require JWT (`Bearer`) or `Token` authentication.
  - **TheCatAPI:** Returns a single random cat image without a key; a free `x-api-key` header is needed for breed filters, pagination, and up to 10,000 monthly requests.
  - **SpaceX API:** Preserved for reference, but the upstream `r-spacex/SpaceX-API` repository is archived (read-only) and `api.spacexdata.com` timed out during verification. Verify live availability before depending on it.
  - **Health Vietnam:** Preserved for reference, but automated HTTP clients received a Cloudflare `403` challenge during verification. Requires further verification for headless/scripted access.
  - **Open-Meteo:** Free access without a key is intended for non-commercial use; check their terms for commercial deployments.
  - **Health, nutrition, and exercise APIs** provide general informational data only, not medical or clinical advice.

---

## Authentication and API Usage Guide

### 1. No API Key (`GET`)

```python
import requests

url = "https://pokeapi.co/api/v2/pokemon/pikachu"
response = requests.get(url, timeout=10)
response.raise_for_status()

pokemon = response.json()
print(pokemon["name"], pokemon["height"])
```

### 2. Free API Key via Query Parameter (`os.getenv`)

Never hardcode your personal API key into code you push to GitHub. Store it in an environment variable:

```python
import os
import requests

api_key = os.getenv("ALPHA_VANTAGE_API_KEY")
if not api_key:
    raise RuntimeError("Set the ALPHA_VANTAGE_API_KEY environment variable first.")

url = "https://www.alphavantage.co/query"
params = {
    "function": "GLOBAL_QUOTE",
    "symbol": "IBM",
    "apikey": api_key,
}

response = requests.get(url, params=params, timeout=10)
response.raise_for_status()
print(response.json())
```

### 3. Header-Based Authentication (`POST` JSON)

APIs like Google Gemini, Groq, Hugging Face, and OpenRouter expect credentials in HTTP headers and a JSON request body:

```python
import os
import requests

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("Set the GEMINI_API_KEY environment variable first.")

url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
headers = {
    "Content-Type": "application/json",
    "x-goog-api-key": api_key,
}
payload = {
    "contents": [{"parts": [{"text": "Explain HTTP status 429 in one sentence."}]}]
}

response = requests.post(url, headers=headers, json=payload, timeout=15)
response.raise_for_status()
print(response.json())
```

### 4. GraphQL Request (`POST`)

```python
import requests

url = "https://graphql.anilist.co"
query = """
query ($search: String) {
  Media(search: $search, type: ANIME) {
    title { romaji }
    episodes
  }
}
"""

response = requests.post(
    url,
    json={"query": query, "variables": {"search": "Death Note"}},
    timeout=10,
)
response.raise_for_status()
print(response.json())
```

### Free-Tier & Security Reminders

- A free key does not mean unlimited usage — always check requests-per-minute, monthly quotas, and commercial terms.
- Keep keys in a local `.env` file and add `.env` to `.gitignore` before committing.
- If a key is ever committed to a public repo, **revoke and rotate it immediately**.

<details>
<summary>Example <code>.env</code> and <code>.gitignore</code> templates</summary>

```env
# .env (keep local, never commit)
ALPHA_VANTAGE_API_KEY=replace_with_your_key
GEMINI_API_KEY=replace_with_your_key
```

```gitignore
.env
.venv/
venv/
__pycache__/
*.pyc
```

</details>

---

## API Testing and Troubleshooting

> **Note:** This repository does not include an automated uptime checker or live monitoring dashboard. Use the patterns below when testing endpoints in your own scripts.

### Common HTTP & Request Issues

| Symptom / Status | Likely Cause | What to Check |
|---|---|---|
| `400 Bad Request` | Missing parameter or malformed JSON body | Check required query params and payload schema in the docs. |
| `401 Unauthorized` | Missing, expired, or invalid API key/token | Verify environment variable name and header format (`Bearer` vs `x-api-key`). |
| `403 Forbidden` | Insufficient permissions, missing `User-Agent`, or WAF/Cloudflare block | Add an identifiable `User-Agent` header or inspect provider access rules. |
| `404 Not Found` | Wrong path or using `GET` on a `POST`-only endpoint | Confirm HTTP method (`POST` for GraphQL/Gemini/HF) and URL spelling. |
| `429 Too Many Requests` | Rate limit or free-tier quota exceeded | Slow down polling, cache responses, or use a free registered key. |
| `500` / `503` Server Error | Provider outage or server throttling (e.g., MusicBrainz busy) | Retry with backoff later; check provider status. |
| `Timeout` / `ConnectionError` | Slow server, archived endpoint, or IPv6/DNS issues | Set `timeout=10`, verify internet access, or check if the API is still active. |
| `ValueError` / `JSONDecodeError` | Endpoint returned HTML, plain text, or image bytes instead of JSON | Inspect `response.headers.get("Content-Type")` before calling `.json()`. |

### Reusable Python Error-Handling Template

```python
import requests

url = "https://api.jikan.moe/v4/anime/1"
headers = {"User-Agent": "MyLearningApp/1.0"}

try:
    response = requests.get(url, headers=headers, timeout=10)
    response.raise_for_status()
    data = response.json()
    print(data["data"]["title"])

except requests.exceptions.Timeout:
    print("Request timed out — the API took too long to respond.")

except requests.exceptions.HTTPError as err:
    print(f"HTTP error {err.response.status_code}: {err.response.text[:150]}")

except requests.exceptions.RequestException as err:
    print(f"Network or connection error: {err}")

except ValueError:
    print("Response was not valid JSON.")
```

---

## Project Ideas

These are learning project ideas you can build using APIs from this catalog (they are **not** included as pre-built apps in this repository):

| Difficulty | Project Idea | APIs to Combine |
|---|---|---|
| Beginner | **Developer Joke & Advice CLI** | JokeAPI + Advice Slip |
| Beginner | **Anime Search Tool** | Jikan API or AniList GraphQL |
| Beginner | **Pokémon Stats & Type Lookup** | PokéAPI + TypeMatchup |
| Beginner | **Currency Converter** | Frankfurter |
| Beginner | **Country Fact Sheet** | REST Countries |
| Beginner | **Recipe Finder** | TheMealDB |
| Intermediate | **Karachi Weather & Air Quality Dashboard** | Open-Meteo Geocoding + Weather + Air Quality |
| Intermediate | **Crypto Price Tracker in PKR** | Binance API + Frankfurter |
| Intermediate | **Free PC Games & Deals Finder** | FreeToGame + CheapShark |
| Intermediate | **GitHub Profile Analyzer** | GitHub REST API + QR Server API |
| Intermediate | **Movie & Series Discovery App** | TVMaze + OMDb API |
| Intermediate | **Book & Summary Explorer** | Open Library + Wikipedia REST API |
| Advanced | **Multi-API Daily Briefing Bot** | Open-Meteo + Frankfurter + JokeAPI |
| Advanced | **AI Study / Research Assistant** | Google Gemini or Groq Cloud + Wikipedia REST API |
| Advanced | **Nutrition & Recipe Planner** | Open Food Facts + USDA FoodData Central + TheMealDB |

---

## Expansion Roadmap

The initial expansion milestone is **at least 15 useful APIs in every existing category** (`15 × 15 = 225+ APIs`). Over time, the directory aims to grow into **20–30+ categories** (for example: Maps & Transit, Government & Open Data, News & Journalism, Sports, Cybersecurity, Finance, and Design/Media) with no fixed maximum per category.

| Category | Current APIs | Target | Remaining |
|:---|---:|---:|---:|
| 1. Anime & Manga | 5 | 15+ | 10 |
| 2. Gaming & Esports | 6 | 15+ | 9 |
| 3. Cryptocurrency & Market Data | 5 | 15+ | 10 |
| 4. Currency & Stock Market Data | 2 | 15+ | 13 |
| 5. Weather & Air Quality | 2 | 15+ | 13 |
| 6. Geolocation, IP & Country Data | 4 | 15+ | 11 |
| 7. AI, LLMs & Language | 5 | 15+ | 10 |
| 8. Developer Tools, Testing & QR Codes | 4 | 15+ | 11 |
| 9. Movies & TV Shows | 2 | 15+ | 13 |
| 10. Music & Audio | 3 | 15+ | 12 |
| 11. Books & Knowledge | 2 | 15+ | 13 |
| 12. Science, Space & Biodiversity | 3 | 15+ | 12 |
| 13. Food & Nutrition | 4 | 15+ | 11 |
| 14. Health & Fitness Information | 2 | 15+ | 13 |
| 15. Fun, Trivia & Animals | 5 | 15+ | 10 |
| **Total** | **54** | **225+** | **171** |

### Curation Priorities

1. **No-key public endpoints** where genuinely available.
2. **Usable free tiers** with honest rate-limit and credential notes.
3. **Working HTTPS endpoints** and accessible official documentation.
4. **Quality over volume** — never add broken, duplicate, or paywalled-only APIs just to inflate numbers.

---

## Future Features and Roadmap

The items below are **planned ideas under consideration** for future iterations — none of them exist in the repository yet:

- **Interactive Python CLI Explorer:** Browse categories and run safe `GET` previews from the terminal.
- **Catalog Validation Script:** Lightweight check to verify Markdown links, duplicate URLs, and category counts.
- **Per-Category Python Snippets:** Short runnable examples showing how to parse real fields from popular APIs.
- **New Categories:** Expanding beyond the initial 15 categories toward 20–30+ developer ecosystems.

---

## Contributing

Contributions from beginners and experienced developers are welcome — whether you are adding a new API, fixing a broken documentation link, updating authentication notes, or improving an example.

### Quick Steps

1. Fork the repository and clone your fork.
2. Create a branch (`git checkout -b feat/add-api-name`).
3. Use [docs/API_ENTRY_TEMPLATE.md](docs/API_ENTRY_TEMPLATE.md) to format your entry.
4. Follow the verification checklist in [CONTRIBUTING.md](CONTRIBUTING.md).
5. Commit, push, and open a Pull Request using [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md).

---

## License

Released under the **MIT License**. See [LICENSE](LICENSE) for the full text.

---

<div align="center">

Maintained by **[@Sufyan-m](https://github.com/Sufyan-m)** · [Repository](https://github.com/Sufyan-m/free-public-apis-hub)

</div>
