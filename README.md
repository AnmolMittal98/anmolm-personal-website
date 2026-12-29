# Anmol Mittal — Personal Engineering Portfolio

Static editorial portfolio focused on Forward Deployed Engineering (FDE), Platforms & Tooling, and Applied AI.

**Live:** [https://anmolmittal98.github.io/anmolm-personal-website/](https://anmolmittal98.github.io/anmolm-personal-website/)

## Structure

- `index.html` — Sticky split-rail editorial overview, verified impact strip, featured case studies, experience timeline, stack, archive, and colleague notes.
- `work/fineprintlens.html` — Deep-dive case study on [FinePrintLens](https://fineprintlens.onrender.com/) (interactive 5-stage SVG architecture, failure journal, and 5-contract eval benchmark).
- `work/acresignals.html` — Deep-dive case study on [AcreSignals](https://acre-signals.vercel.app) (daily GitHub Actions ingestion, Gemini JSON mode, scraper fallback, and PWA calculators).
- `work/platforms-ai.html` — Production engineering case study on internal Claude AI agent workflows, Go/React/SQL release platforms, Cloudflare Turnstile security, and cloud data annotation.
- `assets/css/` — Modular design tokens (`tokens.css`), typography/reset (`base.css`), mobile-first split-rail layout (`layout.css`), and components (`components.css`).
- `assets/js/` — CSP-safe `theme-init.js` + zero-dependency `main.js` (scroll-spy, staggered reveal, `⌘K` command bar, interactive SVG nodes, copy email, theme toggle).

## Local Preview

Zero build step required — run any static server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. All links and assets use relative paths so the site deploys cleanly at `$0/month` on GitHub Pages (`/anmolm-personal-website/`), Vercel, or any custom domain.
