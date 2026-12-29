# Contributing to Free Public APIs Hub

Thank you for helping grow **Free Public APIs Hub**. This is a documentation-first directory focused on practical, well-documented public APIs that developers and learners can actually test and use.

Quality and accuracy matter more than raw volume. Every entry should clearly explain what it does, how to authenticate (if required), and what an example request looks like.

---

## Ways to Contribute

- **Add a new public API** to an existing category (goal: 15+ APIs per category).
- **Propose a new category** when multiple quality APIs share a clear theme.
- **Verify and fix existing entries** (broken documentation links, changed endpoints, updated auth rules, rate-limit notes).
- **Improve Python examples or troubleshooting notes** to keep code safe, accurate, and beginner-friendly.

---

## API Inclusion Standards

Before submitting an API, verify that it meets these criteria:

1. **Official documentation exists** and is publicly accessible.
2. **HTTPS endpoint** is used for the example request.
3. **Free access is genuinely usable** — either no API key is required, or a documented free tier / free API key is available.
4. **Honest authentication labeling:**
   - Do not mark an API as `No Key` if the example endpoint requires a token, header, or key.
   - If an API allows keyless calls only on specific read endpoints or with strict limits, disclose that clearly.
   - If the example endpoint requires `POST`, a GraphQL query, a JSON body, or custom headers (such as `User-Agent` or `Authorization`), note it explicitly.
5. **No duplicate entries** — search `README.md` before adding.
6. **No secrets or real keys** — use clear placeholders like `YOUR_API_KEY` (or provider-documented demo keys such as `DEMO_KEY` where applicable).

---

## Contribution Workflow

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:

   ```bash
   git clone https://github.com/YOUR_USERNAME/free-public-apis-hub.git
   cd free-public-apis-hub
   ```

3. **Create a descriptive branch:**

   ```bash
   git checkout -b feat/add-open-library-category-apis
   ```

4. **Prepare your entry** using [docs/API_ENTRY_TEMPLATE.md](docs/API_ENTRY_TEMPLATE.md).
5. **Update `README.md`:**
   - Add the new row to the matching category table in alphabetical or logical order.
   - Add any required request/header/rate-limit notes in the **Provider & Endpoint Notes** section.
   - Update the API count in the category summary, the **Expansion Roadmap** table, and the top-level **APIs** badge/overview count.
6. **Verify your changes:**
   - Confirm the documentation URL loads cleanly.
   - Confirm the example endpoint structure matches the official docs.
   - Check Markdown table alignment and internal TOC links.
7. **Commit and push:**

   ```bash
   git add README.md
   git commit -m "Add <API Name> to <Category Name>"
   git push origin feat/add-open-library-category-apis
   ```

8. **Open a Pull Request** and fill out the PR checklist.

---

## Reporting Broken or Changed APIs

Providers occasionally change base URLs, deprecate endpoints, or sunset free tiers. If you notice an outdated entry:

- Open an issue or PR describing what changed (HTTP status, new documentation URL, updated authentication rule).
- Avoid silently deleting entries without evidence; if an API is archived or discontinued, document that status or propose a verified replacement in the PR description.
