# Update Stack Picker Catalog

You are updating the stack-picker's tool catalog in `data.js`. This is a JavaScript-ecosystem technology picker — all data lives in four constants in that file: `TOOLS`, `URLS`, `CONFLICTS`, and `NOTES`.

## Step 0 — Read current state

1. Read `data.js` fully to understand every existing entry in `TOOLS`, `URLS`, `CONFLICTS`, and `NOTES`.
2. Read the `CATALOG_UPDATED_AT` date comment at the top of `data.js` to know when this was last run.
3. Note today's date for the update stamp.

## Step 1 — Validate URLs

For every entry in the `URLS` map, fetch the URL (use WebFetch with a HEAD-like check or load the page) and verify it resolves (no 404, no redirect to a "project archived" page). Work in batches to stay efficient.

- **Dead link**: Search the web for the tool's current homepage and update the URL.
- **Redirect**: If it permanently redirected, update to the final URL.
- **Archived/deprecated project**: Flag it for review in Step 4.

Report a summary of URL changes.

## Step 2 — Audit tools for staleness

For each tool in `TOOLS`, assess whether it is still actively maintained and relevant in the current JS ecosystem. Use web search to check:

- Has the project been archived or officially deprecated?
- Has there been a release or meaningful commit in the last 18 months?
- Has a successor emerged that the community has broadly adopted?

**Actions:**
- **Deprecated/archived tools**: Remove from `TOOLS`, `URLS`, and any `CONFLICTS` rules that reference them. List removals clearly.
- **Renamed tools**: Update the `name` field, URL, and all references in `CONFLICTS` and other tools' `alts` fields.
- **Stale descriptions**: Update `desc` if the tool's positioning has materially changed (e.g., new major version with different focus).
- **Stale alternatives**: Update `alts` if better alternatives have emerged or listed alternatives are now dead.

## Step 3 — Discover new tools

Search for notable new or newly-popular JS ecosystem tools that belong in existing categories. Criteria for inclusion:

- Significant community adoption (GitHub stars, npm downloads, industry buzz)
- Fills a real slot in one of the 22 existing categories
- Not a niche library — it should be something a developer assembling a stack would plausibly consider

For each new tool:
1. Add to `TOOLS` with `{ name, layers: [...], desc, alts }` — follow the existing voice/style of descriptions (concise, opinionated, ~1-2 sentences)
2. Add homepage to `URLS`
3. Add `CONFLICTS` rules if it has framework dependencies (e.g., requires React) or overlaps with specific other tools
4. Update `alts` on existing tools that compete with the new entry

Do NOT add new categories unless explicitly asked. Limit additions to tools that clearly deserve inclusion — quality over quantity.

## Step 4 — Review conflicts and notes

- **CONFLICTS**: Check that every `tool` and every name in `requires`/`requiresAny`/`warns`/`conflictsWithAny` arrays still exists in `TOOLS`. Remove orphaned rules. Add new rules for newly-added tools that have framework dependencies.
- **NOTES**: Review each category note. If the ecosystem consensus has shifted (e.g., a new default emerged), update the note. Keep them short and opinionated.

## Step 5 — Stamp and summarize

Update the comment at the very top of `data.js`:

```js
// CATALOG_UPDATED_AT: YYYY-MM-DD
```

Then provide a summary to the user:
- URLs fixed
- Tools removed (with reason)
- Tools added (with category)
- Conflicts updated
- Notes changed
- Any tools flagged for manual review (ambiguous status)

## Guidelines

- Preserve existing code style: tabs, no trailing commas in arrays/objects, single-line entries in TOOLS/URLS where possible.
- Do not reorder existing entries unnecessarily — add new tools at the end of their category group in the `TOOLS` array.
- Every tool in `TOOLS` MUST have a corresponding `URLS` entry.
- Keep `desc` fields concise (~100 chars max). Opinionated is good.
- When in doubt about removing a tool, flag it for review rather than deleting.
- Make all edits directly in `data.js` — do not modify `app.js`.
