# Cap Élan Études

Public website for a Moroccan student-support service focused on applications, budgeting, housing, visas, and the Campus France journey.

![Cap Élan Études social preview](public/og-seo.png)

## Highlights

- Guided pages for Campus France, student visas, housing, and application files
- Interactive budget simulator for studying in France
- Diagnostic quiz with a WhatsApp handoff
- Deadline countdowns and structured SEO metadata
- Sitemap, robots rules, manifest, social preview, and accessible navigation
- Optional server-side CRM webhook integration
- Automated checks for rendered content, pricing, and SEO

## Stack

- TypeScript
- React 19
- Next-compatible Vinext runtime
- Tailwind CSS 4
- Cloudflare Workers and OpenAI Sites
- Node.js test runner and ESLint

## Local setup

Prerequisites: Node.js 22.13 or later.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

The development server prints the local URL when it starts.

## Quality checks

```bash
npm test
npm run lint
```

`npm test` creates a production build and verifies key rendered content, pricing, and SEO behavior.

## Optional environment variables

| Variable | Purpose |
| --- | --- |
| `CRM_LEAD_WEBHOOK_URL` | Sends completed diagnostics to a compatible CRM endpoint. |
| `CRM_LEAD_WEBHOOK_SECRET` | Authenticates webhook requests. |
| `CF_BEACON_TOKEN` | Enables Cloudflare Web Analytics. |

The public website works without these values and falls back to the WhatsApp journey.

## Project structure

```text
app/       Routes, components, content, styling, and SEO
public/    Brand and social-sharing assets
tests/     Rendered HTML, pricing, and SEO checks
worker/    Cloudflare Worker entry point
.openai/   Sites deployment configuration
```

Internal contracts, customer information, campaign work files, CRM source, generated builds, and local environment files are intentionally excluded from this public repository.

## Author

Built by [Mustapha Tourabi](https://github.com/MsTaphaa), a civil engineer and M2 Geoenergies candidate with experience in Python automation and engineering web applications.
