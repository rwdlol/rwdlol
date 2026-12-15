# Backup

The first version of the components, saved on 2026-12-15 so you can write your own one by one.
Nothing in this folder is used by the website, and `tsconfig.json` skips it.

```
backup/
  ui/     everything that was in packages/ui (components, sections, pages, parts, mockups, README)
  book/   the old book frame, pages, examples and descriptions
  site/   design-system.astro and test.astro as they were
```

To bring one component back, copy its file into `packages/ui/` and add a line to `packages/ui/index.ts`.
