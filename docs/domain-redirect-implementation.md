# Domain Redirect Implementation

## Date: 2026-04-29

## Request

Add conditional JavaScript that redirects visitors from `aksarbenarc.net` to `https://www.aksarbenarc.org`, preserving the URL path (suffix).

## Implementation

### File Modified

`src/_layouts/base.njk`

### Code Added

The following JavaScript was added to the `<head>` section of the base layout template:

```javascript
<script>
  // Redirect from aksarbenarc.net to aksarbenarc.org preserving the path
  if (window.location.hostname.indexOf('aksarbenarc.net') !== -1) {
    window.location.replace('https://www.aksarbenarc.org' + window.location.pathname + window.location.search + window.location.hash);
  }
</script>
```

### Placement Rationale

The script was placed in the `<head>` section, before the CSS link, to ensure:
1. The redirect executes as early as possible
2. Minimal page content loads before redirection
3. Better user experience with faster redirect

### Behavior

- **Trigger**: When the hostname contains `aksarbenarc.net` (covers both `aksarbenarc.net` and `www.aksarbenarc.net`)
- **Action**: Redirects to `https://www.aksarbenarc.org` with the same path, query string, and hash fragment
- **Method**: Uses `window.location.replace()` which does not create a browser history entry (user cannot "back" to the .net domain)

### Examples

| Original URL | Redirects To |
|-------------|--------------|
| `http://aksarbenarc.net/` | `https://www.aksarbenarc.org/` |
| `http://aksarbenarc.net/meetings/` | `https://www.aksarbenarc.org/meetings/` |
| `http://www.aksarbenarc.net/blog/?page=2` | `https://www.aksarbenarc.org/blog/?page=2` |
| `https://aksarbenarc.net/about/#contact` | `https://www.aksarbenarc.org/about/#contact` |

## Notes

- This is a client-side redirect. For SEO purposes, a server-side 301 redirect at the DNS/hosting level is also recommended.
- The script runs on every page since it's in the base layout template used by all pages.
