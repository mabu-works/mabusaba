# Mabu Saba Official Site

[English](README.md) | [日本語](README.ja.md)

The official site of the Discord community "Mabu Saba" (まぶ鯖). Built with plain HTML / CSS / JavaScript and published on Vercel (no build step).

| Item | Details |
| --- | --- |
| Version | v1.2.0 |
| Status | Live |
| URL | https://mabusaba.vercel.app/ |
| Implementation | Plain HTML / CSS / JavaScript (no build) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |

## 📖 Overview

Sections: Hero / What you can do / Official media (Discord, X, note) / mabubot introduction / Safety efforts / Links with other servers / FAQ / Join

## 📝 Usage

### Publishing (Vercel)

- Project: `mabusaba` on Vercel (personal account i-mabu, Hobby plan)
- Production URL: [mabusaba.vercel.app](https://mabusaba.vercel.app/)
- Deployment is CLI-only (GitHub integration was disconnected for all projects by a decision on 2026-11-20)

#### Normal updates

Run `vercel deploy --prod` from the repository root to deploy. Pushing to `main` does not deploy automatically.

No custom domain is used for now. If one is used in the future, add it from the Vercel project's **Domains** and also replace the URLs in `SITE_URL` in `lib/site.mjs`, `sitemap.xml`, and `robots.txt` with the domain side.

### Local preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

### Tests

```bash
npm test        # Unit tests for short-link config, theme logic, and page structure
npm run check   # Static checks (syntax, internal links, secret patterns)
```

### Formatting

Formatting follows Prettier (default settings, `.prettierrc.json`).

## 📁 File layout

```
index.html          Top page (all sections)
404.html            404 page
css/style.css       Styles (layered structure, dark/light themes)
js/common.js        Shared foundation (theme toggle / invite link copy / scroll reveal / year display / night-sea theme effects)
lib/site.mjs        Canonical list of site URLs, names, and short links
lib/theme.mjs       Pure logic for theme initialization/switching (tested)
assets/images/      Illustrations for hero/link sections (WebP)
favicon.svg         Crescent moon favicon
robots.txt / sitemap.xml
tests/              Unit tests with node:test
scripts/check.mjs   Static checks (syntax, internal links, sitemap, secret patterns)
vercel.json         Short links (/discord /x /note) + security headers + cache
```

## 🔗 Links

- Official site: [mabusaba.vercel.app](https://mabusaba.vercel.app/)
- Discord invite: [discord.gg/GKkW4wCAVp](https://discord.gg/GKkW4wCAVp) (short: [mabusaba.vercel.app/discord](https://mabusaba.vercel.app/discord))
- Official X: [@mabu_saba](https://x.com/mabu_saba) (short: [mabusaba.vercel.app/x](https://mabusaba.vercel.app/x))
- Official note: [note.com/mabu_saba](https://note.com/mabu_saba) (short: [mabusaba.vercel.app/note](https://mabusaba.vercel.app/note), active after opening)

## License

MIT — see [LICENSE](LICENSE).
