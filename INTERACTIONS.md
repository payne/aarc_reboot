# Interaction Log - aarc_reboot

## 2026-01-04

### Session Setup
- Established interaction logging for this project folder
- Created INTERACTIONS.md to track all work sessions
- Configured for summary-level detail (tasks completed and key decisions)
- Directory initialized (was empty at start)

### 11ty Website Development
- Created static website using Eleventy (11ty) v2.0.1
- Implemented mobile-first responsive design with large, readable fonts
- Built collapsible hamburger menu with sliding left rail navigation
- Created 7 bookmarkable pages:
  - Home (index) - Welcome and club overview
  - Meetings - Monthly meeting schedules
  - About Us - Club history and officers
  - Area Ham-Fests - Event calendar
  - Area NETs - Radio net schedules
  - Area Repeaters - Repeater directory
  - Calendar - Full events calendar
- Project structure:
  - `/src/_layouts/base.njk` - Base template with navigation
  - `/src/css/style.css` - Responsive CSS with hamburger menu
  - `/src/js/menu.js` - Menu toggle functionality
  - `.eleventy.js` - 11ty configuration
  - `package.json` - Dependencies
- All pages successfully built and verified
- Created README.md with usage instructions
- Added .gitignore for version control

### Key Technical Decisions
- Used Nunjucks (.njk) templating for layouts
- Markdown (.md) for page content (easier to edit)
- Mobile-first CSS approach with larger base font (18px)
- Fixed position hamburger button for easy access
- Overlay backdrop for mobile menu UX
- CSS custom properties for easy theming
- Accessibility features: ARIA labels, keyboard support (ESC key closes menu)

### DRAFT Watermark Addition
- Added semi-transparent "DRAFT" watermark to all pages
- Implementation: CSS ::before pseudo-element on body
- Watermark features:
  - Large text (150px), rotated -45 degrees
  - Semi-transparent (5% opacity black)
  - Fixed position, centered on viewport
  - Non-interactive (pointer-events: none)
  - Always visible behind content (z-index layering)
- Site successfully rebuilt with watermark

---

## 2026-04-20 (session 3)

### Meetings page section reorder

- Moved "Visitors Welcome" to the top of the page (before the next meeting box)
- Moved "Special Meetings" to the bottom of the page (after the past meetings table)

---

## 2026-04-20 (session 2)

### Meetings page upcoming/past tables

- Created `src/js/meetings_tables.js` — client-side script that fetches `/_data/meetings.json`, splits meetings into upcoming (>= today) and past (< today), and renders each as an HTML table into `#upcoming-meetings-table` and `#past-meetings-table` divs; past meetings are shown most-recent first
- Updated `src/meetings.md` — replaced hardcoded past meeting entries with the two dynamic `<div>` placeholders and a `<script>` tag loading `meetings_tables.js`; both tables update automatically based on the browser's current date with no rebuild required

---

## 2026-04-20

### Dynamic Next Meeting Display

- Converted `src/_data/next_meeting.json` (single object) to `src/_data/meetings.json` (array of meeting objects)
- Each meeting uses an ISO date string (`"date": "2026-04-10"`) for reliable date comparison
- Created `src/_data/next_meeting.js` — Eleventy JS data file that reads `meetings.json` at build time, sorts by date, picks the first meeting on or after today (falls back to last meeting), and returns a formatted object so existing templates work unchanged
- Added `src/js/next_meeting.js` — client-side script that fetches `/_data/meetings.json` in the browser, recalculates the next meeting based on the current date, and updates the DOM; no rebuild required when meetings.json changes
- Updated `src/_includes/next_meeting.njk` to keep server-rendered fallback content (no flash) and load the client-side script
- Two meetings now in `meetings.json`: April 10 (Ham Radio Village) and May 8, 2026 (Outreach / Dudley KD0NMD)

---

## 2026-06-10

### showMoneyDetails Build Flag

Added a build-time flag to control whether financial details are included in the generated site. This addresses the suggestion from AE0EG (discussed in the 5/8/2026 meeting minutes) to phase out finances on the website.

#### Configuration

The flag is set in `src/_data/buildConfig.js`:
```javascript
module.exports = {
  showMoneyDetails: false  // Set to true to include financial details
};
```

#### Files Created

1. **`src/_data/buildConfig.js`** — Build configuration with `showMoneyDetails: false`
2. **`src/blog/2026-05-07-money1/2026-05-07-money1.11tydata.js`** — Directory data file that uses computed permalink to exclude money articles from build

#### Files Modified

1. **`.eleventy.js`**
   - Added import for `buildConfig`
   - Modified blog collection filter to exclude articles with `moneyArticle: true` when `showMoneyDetails` is false

2. **`src/blog/2026-04-10-meeting-minutes/2026-04-10-meeting-minutes.md`**
   - Wrapped Treasurer's report in `{% if buildConfig.showMoneyDetails %}` conditional
   - Shows "*Financial details are not published on this site.*" when hidden

3. **`src/blog/2026-03-13-meeting-minutes/2026-03-13-meeting-minutes.md`**
   - Wrapped Treasurer's report and donation amounts in conditionals

4. **`src/blog/2026-03-26-K0UNO-donation/2026-03-26-K0UNO-donation.md`**
   - Wrapped specific dollar amounts in conditional
   - Equipment donation story remains visible

5. **`src/blog/2026-05-07-money1/Earmarks.md`**
   - Added `moneyArticle: true` to frontmatter
   - Article completely excluded from build when `showMoneyDetails` is false

#### Behavior Summary

When `showMoneyDetails: false`:
- Treasurer's reports show placeholder text
- Specific dollar amounts hidden in donation articles
- Articles marked `moneyArticle: true` are excluded from output and blog listings
- Non-financial content remains visible

To re-enable: set `showMoneyDetails: true` in `src/_data/buildConfig.js` and rebuild.

---
