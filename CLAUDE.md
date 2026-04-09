# Stack Picker

Interactive tool for navigating, comparing, and assembling a JavaScript technology stack. Users pick tools from categorized layers, see cross-layer overlaps, get conflict warnings, and export their selections as text.

## Project structure

```
index.html      # HTML shell: meta tags, links to CSS/JS, page skeleton
styles.css      # All CSS (~470 lines). Dark theme, custom properties, responsive
app.js          # All JS logic (~790 lines). Data, state, rendering, interactions
favicon.svg     # SVG favicon (accent-colored > caret)
Makefile        # Dev server: `make serve`
README.md       # Project README
LICENSE         # MIT license
CLAUDE.md       # This file
```

## Architecture

Three files compose the app:

1. **`styles.css`** — Dark theme with CSS custom properties. JetBrains Mono for UI chrome, DM Sans for body. Color system uses named vars (`--accent`, `--green`, `--amber`, `--coral`, `--pink`, `--teal`) each with a solid and `-dim` (alpha) variant. Per-category chip colors are defined as `.sc-{categoryId}` classes.

2. **`index.html`** — Static skeleton: search input, `#categories` container (populated by JS), and the fixed-bottom `#stack-summary` bar containing `#stack-items` and `#stack-warnings`. Includes meta tags for SEO and Open Graph.

3. **`app.js`** — All logic. No framework, no modules, plain DOM manipulation via `innerHTML` re-renders. Key data structures and functions described below.

### Data structures

All defined as `const` at the top of `app.js`:

- **`CATEGORIES`** — Array of `{ id, name, desc }`. 22 categories. The `id` is used as the key everywhere (selections, CSS classes, conflict rules). Order here determines display order and copy-text order.

- **`TOOLS`** — Array of `{ name, layers[], desc, alts }`. 163 tools. `layers` is an array of category IDs this tool belongs to. Multi-layer tools get an amber overlap dot and auto-select/highlight across all their categories.

- **`URLS`** — Object mapping tool name → homepage URL string. Every tool in TOOLS should have a corresponding entry. Displayed in the right-click detail pane as a clickable link (`target="_blank"`).

- **`CONFLICTS`** — Array of rule objects, ~50 rules. Each rule has:
	- `tool`: the tool name this rule applies to (must match a TOOLS entry)
	- `requires`: array of tool names — at least one must be selected (e.g. React Router requires React or Preact)
	- `requiresAny`: same as `requires`, used for looser dependencies (e.g. Apollo Server needs any server framework)
	- `warns`: array of tool names — selecting both triggers an overlap warning
	- `requiresNone`: boolean — informational, no dependency check (e.g. Supabase Auth)
	- `msg`: human-readable explanation shown in the warning

- **`NOTES`** — Object mapping category ID → guidance string. One short opinionated note per category shown at the top of the expanded category body.

### State

- `selections` — Object of `{ [categoryId]: Set<toolName> }`. A tool can appear in multiple category sets simultaneously (no deduplication).
- `expandedCats` — `Set<categoryId>`. Which categories are open. Starts with `runtime`, `ui`, `meta`.
- `focusedTool` — `string | null`. Currently right-clicked tool showing detail pane.
- `searchQuery` — `string`. Filters tools across all categories.

### Key functions

- `render()` — Full re-render. Rebuilds `#categories` innerHTML and updates the stack summary bar + warnings. Called after every state change.
- `toggleSelection(catId, toolName)` — Select/deselect. When selecting a multi-layer tool, auto-adds to all its categories. When deselecting, removes from all.
- `removeFromStackCat(catId, toolName)` — Removes a tool from one specific category only (the `×` button on stack chips).
- `removeFromStack(toolName)` — Removes from all categories (used internally).
- `getWarnings()` — Evaluates all CONFLICTS rules against current selections. Returns array of `{ tool, msg, type }`.
- `copyStack()` — Generates one line per category with selections, copies to clipboard. No deduplication — a multi-layer tool appears under every category it was selected in.
- `setFocus(toolName)` — Toggles detail pane (triggered by right-click / contextmenu).
- `handleSearch(query)` — Filters + auto-expands matching categories.

### UI interactions

- **Left-click pill** → toggle selection in that category
- **Right-click pill** → show/hide detail pane (description, layers, alternatives, homepage link)
- **Stack bar** (fixed bottom) → appears when ≥1 tool selected. Shows all selections grouped by category with colored chips. `×` removes from that category only.
- **Copy button** → copies stack as text to clipboard, one line per category
- **Clear all** → resets everything
- **Search** → filters tools by name, description, or layer ID
- **Cross-highlighting** — if a tool is selected in one category, it gets a teal border in all other categories it belongs to

### Responsive behavior

- `max-width: 960px` centered layout
- Mobile breakpoint at 640px hides category descriptions
- Stack summary bar has `max-height: 40vh` with internal scroll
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
- **Right-click for details** — unconventional but avoids cluttering the UI with expand buttons. The `contextmenu` event is intercepted.
- **innerHTML re-renders** — the entire categories DOM is rebuilt on each render(). This is fine for the current scale (~200 elements). If performance becomes an issue, switch to targeted DOM updates.

## Adding new tools

1. Add entry to `TOOLS` array in `app.js` with `{ name, layers: [...], desc, alts }`
2. Add homepage URL to `URLS` map in `app.js`
3. If the tool has framework dependencies, add a rule to `CONFLICTS`
4. If it belongs to a new category, add the category to `CATEGORIES`, add a `NOTES` entry, and add a `.sc-{id}` CSS class in `styles.css` with appropriate colors

## Adding new categories

1. Add to `CATEGORIES` array in `app.js` (order matters — it's the display order)
2. Add a `.sc-{id}` CSS class in `styles.css` following the pattern: `background: var(--{color}-dim); color: var(--{color});`
3. Add a `NOTES[id]` entry with brief guidance
4. Add tools with the new category ID in their `layers` array

## Development

Run `make serve` to start a local preview server at `http://localhost:8000`.

## Known limitations / future ideas

These have been discussed but not implemented:

- **Preset stacks** — one-click templates ("React + Next.js starter", "Vue full-stack", "Minimal vanilla")
- **Export as package.json** — generate a skeleton with selected tools as dependencies
- **Light/dark mode toggle** — currently dark-only
- **Persistent state** — selections are lost on page reload (localStorage or URL hash encoding)
- **Compatibility matrix** — beyond simple warnings, show which tools work well together
