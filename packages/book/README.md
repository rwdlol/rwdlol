# @rwdlol/book

A small component book for `@rwdlol/ui`. It shows every component, its settings (types) and an example.
The book frame is plain HTML and does not use any component of `@rwdlol/ui`, so it works while `@rwdlol/ui` is empty.
The first version of the book is saved in `backup/book/`.
The book frame has its own spacing unit of 4px (`--spacing` on the body), so it looks the same whatever your `global.css` says.
The Foundation pages show the design tokens (breakpoints, colour, shadow, spacing, typography)
and the visual assets (favicon, icons, logo).

It is private: it is used inside this repository and is not published to npm.

## Folders

```
packages/book/
  examples.ts       sample values for each component
  descriptions.ts   one sentence for each component
  components.ts     reads the components from @rwdlol/ui
  foundation.ts     the list of the Foundation pages
  tokens.ts         reads the tokens from your global.css
  parts/            Section and the menu of the book
  menu.ts           the type of the menu
  pages/            the pages of the book, foundation/ has one file for each token and asset
  BookLayout.astro  the frame with the menu on the side and the breadcrumbs
  FoundationLayout.astro  the frame of one Foundation page
  index.ts          adds the book to a website
```

## How to use it

Add it to `astro.config.mjs`. The website also needs the Tailwind plugin.

```js
import rwdlolBook from "@rwdlol/book";

export default defineConfig({ integrations: [rwdlolBook()] });
```

The book uses your own `src/styles/global.css`, so it shows the components with your colors.
Add this line to that file:

```css
@source "../../node_modules/@rwdlol/book";
```

Run `npm run dev` and open `/book/`. If the dev server was already running, restart it.

The website also needs these files:

- `src/styles/global.css`: the colour, breakpoint, spacing, font and text size pages read their values from it.
- `public/favicon.svg`, `public/favicon.png` and `public/logo.svg`: shown on the Favicon and Logo pages.

The book pages are always built as static files, also with server-side rendering.

## New Foundation page

1. Add it to the list in `foundation.ts`.
2. Make a file with the same name in `pages/foundation/`.
3. Restart the dev server.

## New component

1. Make the component in `@rwdlol/ui` and add it to its `index.ts`.
2. Add its sample values to `examples.ts` and one sentence to `descriptions.ts`. TypeScript tells you if you forget this or write a wrong value.

The book then shows the component, its types and the example code.

A folder becomes a tab inside a tab. For example `pages/landing-pages/` shows up as
Pages, then Landing pages.
