# Dual Deployment Setup

This site deploys to two different hosts:

| Host | URL | Base Path |
|------|-----|-----------|
| Cloudflare | https://aksarbenarc.net/ | `/` (root) |
| GitHub Pages | https://payne.github.io/aarc_reboot/ | `/aarc_reboot/` |

## How It Works

The site uses Eleventy's `--pathprefix` flag to handle different base paths.

### GitHub Pages (Automatic)

When you push to `main`, GitHub Actions runs:

```bash
npx eleventy --pathprefix=/aarc_reboot/
```

This prefixes all URLs with `/aarc_reboot/` so links work correctly on GitHub Pages.

### Cloudflare (Manual or via Cloudflare Pages)

For Cloudflare deployment at the root domain:

```bash
npm run build
```

This builds without a prefix, so URLs like `/blog/` work at the root.

## Files Modified

### `.eleventy.js`

- Parses `--pathprefix` from command line arguments
- Adds `url` filter for templates to prefix URLs
- Adds HTML transform to rewrite links in markdown content

### `.github/workflows/deploy.yml`

- Build command changed to use `--pathprefix=/aarc_reboot/`

### Templates

The following templates use the `| url` filter for all internal links:

- `src/_layouts/base.njk`
- `src/_layouts/post.njk`
- `src/blog.njk`
- `src/tags.njk`
- `src/_includes/next_meeting.njk`

## Adding New Links

When adding links in templates (`.njk` files), use the `url` filter:

```njk
<a href="{{ '/blog/' | url }}">Blog</a>
<script src="{{ '/js/script.js' | url }}"></script>
```

Links in markdown files are automatically rewritten by the HTML transform.

## Client-Side Fetch Requests

JavaScript files that fetch data need to detect the base path at runtime:

```javascript
const basePath = window.location.pathname.startsWith("/aarc_reboot/") ? "/aarc_reboot" : "";
fetch(basePath + "/_data/meetings.json");
```

Files using this pattern:
- `src/js/meetings_tables.js`
- `src/js/next_meeting.js`
