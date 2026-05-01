# Stack Picker

Interactive tool for navigating, comparing, and assembling a JavaScript technology stack. Users pick tools from categorized layers, see cross-layer overlaps, get conflict warnings, and export their selections as text.

## Project structure

```
index.html          # HTML shell: meta tags (SEO, OG, Twitter cards), links to CSS/JS, page skeleton
styles.css          # All CSS. Dark theme, custom properties, responsive
data.js             # Catalog data: CATEGORIES, TOOLS, URLS, CONFLICTS, NOTES, PRESETS. CATALOG_UPDATED_AT stamp at top.
app.js              # All JS logic. State, rendering, interactions
favicon.svg         # SVG favicon (accent-colored > caret)
og-image.png        # Open Graph screenshot
screenshot.js       # Playwright script to capture og-image.png (`make screenshot`)
Makefile            # Dev server: `make serve`; `make screenshot` regenerates og-image.png
CNAME               # Custom domain for GitHub Pages
README.md           # Project README
LICENSE             # MIT license
CLAUDE.md           # This file
.nojekyll           # Disables Jekyll processing on GitHub Pages
.gitignore          # OS artifacts, node_modules
.github/workflows/pages.yml  # GitHub Actions: auto-deploy to GitHub Pages on push to main
```

## Architecture

Three files compose the app:

1. **`styles.css`** — Dark theme with CSS custom properties. JavaScript-inspired palette: pure charcoal base (`#111111`/`#1a1a1a`), JS yellow accent (`#F7DF1E`), Node.js green (`#56C870`), React cyan (`#61DAFB`) for cross-highlight, orange (`#FF9800`) for warnings. Inter for all UI text (loaded via Google Fonts alongside DM Sans). All borders are 2px. Color system uses named vars (`--accent`, `--green`, `--amber`, `--teal`) each with a solid and `-dim` (alpha) variant. Stack chips use `.stack-group-chips .stack-chip` for uniform accent coloring — there is no per-category `.sc-{id}` class system.

2. **`index.html`** — Static skeleton: search input, `#categories` container (populated by JS), the fixed-bottom `#stack-summary` bar, and the `#detail-overlay` / `#detail-sheet` bottom sheet used for tool details. Includes meta tags for SEO and Open Graph.

3. **`app.js`** — All logic. No framework, no modules, plain DOM manipulation via `innerHTML` re-renders. Key data structures and functions described below.

### Data structures

All defined as `const` in `data.js`:

- **`CATEGORIES`** — Array of `{ id, name, desc }`. 24 categories. The `id` is used as the key everywhere (selections, CSS classes, conflict rules). Order here determines display order and copy-text order.

- **`TOOLS`** — Array of `{ name, layers[], desc, alts }`. ~190 tools. `layers` is an array of category IDs this tool belongs to. Multi-layer tools auto-select/highlight across all their categories.

- **`URLS`** — Object mapping tool name → homepage URL string. Every tool in TOOLS should have a corresponding entry. Displayed in the detail bottom sheet as a clickable link (`target="_blank"`).

- **`CONFLICTS`** — Array of rule objects, ~50 rules. Each rule has:
	- `tool`: the tool name this rule applies to (must match a TOOLS entry)
	- `requires`: array of tool names — at least one must be selected (e.g. React Router requires React or Preact)
	- `requiresAny`: same as `requires`, used for looser dependencies (e.g. Apollo Server needs any server framework)
	- `warns`: array of tool names — selecting both triggers an overlap warning
	- `requiresNone`: boolean — informational, no dependency check (e.g. Supabase Auth)
	- `conflictsWithAny`: array of tool names — tool is incompatible with all of them (e.g. Qwik conflicts with React/Vue/Svelte)
	- `msg`: human-readable explanation shown in the warning

- **`NOTES`** — Object mapping category ID → guidance string. One short opinionated note per category shown at the top of the expanded category body.

- **`PRESETS`** — Array of `{ id, label, tools[] }`. Four curated quick-start stacks. `tools` is an array of tool names (must match `TOOLS` entries). Rendered as buttons above the category list; applying a preset clears selections and re-populates from the tool list.

### State

- `selections` — Object of `{ [categoryId]: Set<toolName> }`. A tool can appear in multiple category sets simultaneously (no deduplication).
- `expandedCats` — `Set<categoryId>`. Which categories are open. Starts with `runtime`, `ui`, `meta`.
- `focusedTool` — `string | null`. Tool whose details are shown in the bottom sheet overlay.
- `searchQuery` — `string`. Filters tools across all categories.
- `pendingFocus` — `object | null`. Queued focus target (type + catId/tool) restored after the next `render()` DOM rebuild.

`PRESETS` is defined as a `const` in `data.js`. Browser caching can cause a stale `data.js` to be served alongside a fresh `app.js`, breaking references. If `PRESETS` is ever moved, keep it in the same file as its consumers to avoid this split.

### Key functions

- `render()` — Full re-render. Rebuilds `#categories` innerHTML and updates the stack summary bar + warnings. Called after every state change.
- `renderStack(scrollToKey?)` — Updates only the stack summary bar + warnings. Called by `toggleSelection()` for live feedback without full re-render. Pass a `catId:toolName` key to auto-scroll to the chip.
- `toggleSelection(catId, toolName)` — Select/deselect. When selecting a multi-layer tool, auto-adds to all its categories. When deselecting, removes from all.
- `removeFromStackCat(catId, toolName)` — Removes a tool from one specific category only (the `×` button on stack chips).
- `getWarnings()` — Evaluates all CONFLICTS rules against current selections. Returns array of `{ tool, msg, type }`.
- `copyStack()` — Generates one line per category with selections, copies to clipboard. No deduplication — a multi-layer tool appears under every category it was selected in. Triggers `spawnParticles()` animation.
- `setFocus(toolName)` — Opens/closes the `#detail-overlay` bottom sheet. Does NOT call `render()` — directly manipulates the overlay DOM to avoid layout reflow. Pass `null` or the currently focused tool to close.
- `toggleAllCategories()` — Expands all categories if any are collapsed; collapses all otherwise.
- `scrollToCategory(catId)` — Expands a category (if collapsed) then scrolls it into view.
- `toggleCategory(catId)` — Toggles a single category open/closed; called by category header click handlers.
- `clearSearch()` — Clears the search input and resets `searchQuery` state.
- `applyPreset(id)` — Clears all selections and populates from the matching `PRESETS` entry, adding each tool to all its layers.
- `renderPresets()` — Renders the preset button bar into `#presets`. Called once on init (not on every `render()` since presets are static).
- `encodeHash()` — Serialises current selections as base64: collects all `catId:toolName` pairs in `CATEGORIES` order, joins with `,`, then `btoa()`.
- `decodeHash(raw)` — Deserialises a base64 string back into `selections`. Validates both catId and toolName against live data; silently skips unknowns.
- `pushHash()` — Calls `history.replaceState` to keep the URL hash in sync without triggering `hashchange` or polluting browser history.
- `openShortcuts()` / `closeShortcuts()` — Shows/hides the `#shortcuts-overlay` keyboard help modal.
- `spawnParticles(x, y)` — Confetti-like particle burst animation triggered on stack copy.
- `icon(name)` — Returns SVG markup for a named icon from the `ICON_PATHS` map (chevronRight, externalLink, x, triangleAlert, infoCircle).
- `fuzzyScore(query, tool)` — Ranks a tool against a search query. Returns 0–100; 0 means no match. Checks name, description, acronym, and fuzzy subsequence.
- `handleSearch(query)` — Fuzzy-matches tools and auto-expands matching categories. Called directly by clear/Escape paths for instant response.
- `debouncedSearch` — Debounced (90 ms) wrapper around `handleSearch`. Used by the search `oninput` handler to avoid redundant re-renders while typing.
- `handlePillKey(event, catId, toolName)` — Keyboard handler for pills: Enter toggles selection, Space toggles detail pane, arrows navigate.
- `handleHeaderKey(event, catId)` — Keyboard handler for category headers: Enter/Space toggles open, arrows navigate between headers and into pills.

### UI interactions

- **Left-click pill** (or **Enter**) → toggle selection in that category
- **ⓘ button on pill** (or **Space**) → open detail bottom sheet (description, layers, alternatives, homepage link)
- **Tab** → navigate between tool pills (pills have `tabindex="0"` and `role="button"`)
- **Arrow keys** → navigate between pills (Left/Right), between headers (Up/Down), from header into pills (Right), from pills to header (Up)
- **`/`** → focus the search input (when not already in an input)
- **`?`** → open the keyboard shortcuts help modal
- **Escape** → close detail pane / shortcuts modal, or clear/blur search
- **Stack bar** (fixed bottom) → appears when ≥1 tool selected. Shows all selections grouped by category with colored chips. `×` removes from that category only.
- **Copy button** → copies stack as text to clipboard, one line per category
- **Clear all** → resets everything
- **Search** → fuzzy-matches tools by name, description, acronym, and layer ID using a ranked scoring algorithm. Input is debounced at 90 ms (`debouncedSearch`); clear/Escape paths call `handleSearch` directly for instant response.
- **Cross-highlighting** — if a tool is selected in one category, it gets a teal border in all other categories it belongs to
- **Preset bar** — Row of quick-start buttons (`#presets`) rendered above the category list. Clicking one clears current selections and applies the preset. Defined in `PRESETS` inside `data.js`.
- **URL hash** — Selections are encoded as base64 in the URL hash and updated on every state change via `pushHash()` / `history.replaceState`. Loading a URL with a hash restores the full selection. Browser back/forward is handled via a `hashchange` listener.
- **Keyboard shortcuts modal** — `#shortcuts-overlay` / `#shortcuts-sheet` overlay listing all keybindings. Triggered by `?` key or the fixed `#help-btn` button (bottom-right corner).

### Responsive behavior

- `max-width: 1140px` centered layout
- Mobile breakpoint at 768px: hides category descriptions, reduces padding, `max-height: 25vh` on stack items, wraps stack-top buttons
- Desktop: stack summary items have `max-height: 60vh` with internal scroll
- All `:hover` rules are wrapped in `@media (hover: hover)` to prevent stuck-hover on touch devices
- Detail sheet: fixed bottom sheet on mobile, centered floating card on desktop (≥768px). Backdrop click or Escape closes it.
- `ResizeObserver` + `requestAnimationFrame` dynamically adjusts page bottom padding to prevent stack bar from covering content

## Code style

- Tabs for indentation (tab size 2)
- No comments unless genuinely clarifying
- Vanilla JS only — no frameworks, no build tools
- CSS in `styles.css` using custom properties
- Descriptive variable names, no single-letter vars except loop iterators

## Design decisions

- **No deduplication** — tools appear in every selected category in both the stack bar and copied text. This is intentional so users see at a glance which tool covers each layer.
- **Dark theme only** — no light mode toggle currently. All colors are hardcoded dark values, not CSS `prefers-color-scheme`.
- **ⓘ info button for details** — small icon appended inside each pill. Hidden until pill hover on desktop (`@media (hover: hover)`), always subtly visible (opacity 0.65) on touch. Opens a fixed bottom sheet so no layout reflow occurs.
- **Stack chips use uniform accent color** — `.stack-group-chips .stack-chip` applies `--blush`/`--blush-dim` (soft JS yellow) to all stack bar chips. There is no per-category color system. The chips container class is `stack-group-chips` (not `stack-chips`). The × remove button inside each chip uses class `.chip-remove`.
- **`--pink`/`--pink-dim` and `--coral`/`--coral-dim` do not exist** — these vars were removed when the per-category `.sc-{id}` color system was dropped. The semantic palette is `--accent`, `--green`, `--amber`, `--teal` only (plus `--blush` for stack chips and `--red` for errors). The entire color system lives in the `:root` block of `styles.css` — a palette swap only requires editing that block.
- **innerHTML re-renders** — the entire categories DOM is rebuilt on each render(). This is fine for the current scale (~200 elements). If performance becomes an issue, switch to targeted DOM updates.
- **Detail sheet is outside render()** — `setFocus()` writes directly to `#detail-sheet` innerHTML and toggles `.open` on `#detail-overlay`. This avoids flickering and scroll-jump caused by inline expansion inside the categories list.

## Adding new tools

1. Add entry to `TOOLS` array in `data.js` with `{ name, layers: [...], desc, alts }`
2. Add homepage URL to `URLS` map in `data.js`
3. If the tool has framework dependencies, add a rule to `CONFLICTS`
4. If it belongs to a new category, add the category to `CATEGORIES` and add a `NOTES` entry

## Adding new categories

1. Add to `CATEGORIES` array in `data.js` (order matters — it's the display order)
2. Add a `NOTES[id]` entry in `data.js` with brief guidance
3. Add tools with the new category ID in their `layers` array

## Color states (pills & stack chips)

Four visual states, applied identically to `.pill` and `.stack-chip`:

| State | Classes | Color |
|---|---|---|
| Default | `.pill` | gray |
| Selected (single-layer) | `.pill.selected` | yellow (`--accent`) |
| Selected (multi-layer) | `.pill.selected.multi-layer` | amber (`--amber`) |
| Cross-highlighted | `.pill.cross-highlight` | teal (`--teal`) |

**Class order matters** — `.pill.selected.multi-layer` must come after `.pill.selected` in `styles.css` to override correctly.

Stack chips use `.stack-group-chips .stack-chip` (single-layer = yellow) and `.stack-group-chips .stack-chip.multi-layer` (amber). No cross-highlight state for chips.

`multi-layer` class is assigned when `tool.layers.length > 1` and the tool is selected. Applied in both `render()` and the live-update path in `toggleSelection()`.

To test cross-highlight: select a multi-layer tool, then remove it from one category via the stack bar `×` button — the pill in that category turns teal while remaining selected in others.

## Development

Run `make serve` to start a local preview server at `http://localhost:8000`.

`make screenshot` regenerates `og-image.png` using Playwright. Playwright must be cached first: `npx playwright --version`. The script auto-resolves it from the npx cache — no `npm install` needed.

Deployment is automatic: pushing to `main` triggers `.github/workflows/pages.yml`, which publishes to GitHub Pages.

## Known limitations / future ideas

These have been discussed but not implemented:

- **Export as package.json** — generate a skeleton with selected tools as dependencies
- **Light/dark mode toggle** — currently dark-only
- **Compatibility matrix** — beyond simple warnings, show which tools work well together
