# Stack Picker

Interactive tool for navigating, comparing, and assembling a JavaScript technology stack.

Pick tools from 22 categorized layers, see cross-layer overlaps, get conflict warnings, and export your selections as text.

## Features

- **22 categories** covering the full JS ecosystem: runtime, bundler, UI, meta-framework, styling, testing, deployment, and more
- **163 tools** with descriptions, alternatives, and homepage links
- **Cross-layer highlighting** for tools that span multiple categories
- **Conflict warnings** when tools have missing dependencies or overlapping concerns
- **Search** to filter tools by name, description, or category
- **Copy to clipboard** exports your stack as formatted text
- **Dark theme** with a clean, minimal interface
- **Zero dependencies** besides Google Fonts CDN

## Usage

Open `index.html` in any modern browser, or visit the [GitHub Pages site](https://github.com/nicholasgriffintn/stack-picker).

- **Left-click** a tool pill to select/deselect it
- **Right-click** a tool pill to view details (description, layers, alternatives, homepage)
- Selected tools appear in the **stack bar** at the bottom
- Click **copy** to copy your stack to the clipboard

## Development

```bash
make serve
```

Opens a local server at `http://localhost:8000` using Python's built-in HTTP server.

## License

[MIT](LICENSE)
