# Backlog

Ideas and planned work for Copy Heading Link.

## Ideas

## In progress

## Done

- Initial plugin: command to copy a wikilink to the heading under the
  cursor, aliased to the heading text (e.g.
  `[[2026-08-20#Meeting notes|Meeting notes]]`)
  - Existing community plugins (Heading Linker, Heading Linker and Refactor)
    output markdown-style `[text](<./file.md#heading>)` links, or don't
    document a setting for aliased wikilinks, so this small plugin does just
    that one thing
  - Uses `metadataCache` + the active editor's cursor position to find the
    nearest heading above the cursor
