# Copy Heading Link

An Obsidian plugin that copies a wikilink to the heading under your cursor,
aliased to the heading text, e.g.
`[[2026-08-20#Seasons of life|Seasons of life]]`.

## Usage

Place the cursor anywhere below a heading (including on the heading line
itself) and run **Copy link to heading under cursor** from the command
palette — bind it to a hotkey for quicker access. The link to the nearest
heading above the cursor is copied to the clipboard.

## Development

```bash
npm install
npm run dev    # watch mode
npm run build  # production build
```

Copy `main.js` and `manifest.json` into
`<vault>/.obsidian/plugins/copy-heading-link/`, then enable it in
Obsidian's Community Plugins settings.
