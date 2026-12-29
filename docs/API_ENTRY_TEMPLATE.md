# API Entry Template

Use this template when adding a new API to [README.md](../README.md) or preparing a Pull Request.

---

## Table Row Format

Each category table in `README.md` uses six columns:

```markdown
| API Name | Authentication | Method | Example Endpoint | Documentation | Use Case |
|---|---|---|---|---|---|
```

### Example Row (No Key, GET)

```markdown
| PokéAPI | 🟢 No Key | `GET` | `https://pokeapi.co/api/v2/pokemon/pikachu` | [Official Docs](https://pokeapi.co/) | Pokémon Explorer |
```

### Example Row (Free Key, POST)

```markdown
| Google Gemini | 🟡 Free Key | `POST` | `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` | [Official Docs](https://ai.google.dev/gemini-api/docs) | AI Chatbot |
```

---

## Field Reference

| Field | Rules |
|---|---|
| **API Name** | Official or widely recognized provider name. |
| **Authentication** | Use `🟢 No Key`, `🟡 Free Key`, or a concise clarification (e.g., `🟢 No Key (test key)`, `🟡 Free Key (public catalog)`). |
| **Method** | HTTP method required by the example endpoint: `GET`, `POST`, `POST (GraphQL)`, etc. |
| **Example Endpoint** | Directly copyable HTTPS URL wrapped in backticks (`` `...` ``). Use `YOUR_API_KEY` for private placeholders. |
| **Documentation** | Markdown link `[Official Docs](https://...)` pointing to the official provider docs. |
| **Use Case** | Short, practical project idea (2–6 words). |

---

## Additional Provider Notes (When Required)

Add a short bullet under **Provider & Endpoint Notes** in `README.md` whenever an example endpoint cannot simply be opened in a browser:

- Requires `POST` with a JSON or GraphQL request body.
- Requires request headers (`Authorization: Bearer YOUR_API_KEY`, `x-api-key`, custom `User-Agent`).
- Uses a restricted public test key or `DEMO_KEY`.
- Has strict free-tier rate limits or non-commercial restrictions.

---

## PR Metadata Checklist

Copy this block into your Pull Request if helpful:

```text
API Name:
Category:
Documentation URL:
Example Endpoint:
HTTP Method:
Authentication:
Rate Limit / Notes:
Verified On (YYYY-MM-DD):
```
