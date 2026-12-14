# @rwdlol/book

A small component book for `@rwdlol/ui`. It shows every component, its settings (types) and an example.

## Folders

```
packages/book/
  examples.ts       sample values for each component
  descriptions.ts   one sentence for each component
  components.ts     reads the components from @rwdlol/ui
  pages/            the three pages of the book
  BookLayout.astro  the frame with the menu on the side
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

Run `npm run dev` and open `/book/`.

## New component

1. Make the component in `@rwdlol/ui` and add it to its `index.ts`.
2. Add its sample values to `examples.ts` and one sentence to `descriptions.ts`. TypeScript tells you if you forget this or write a wrong value.

The book then shows the component, its types and the example code.

A folder becomes a tab inside a tab. For example `pages/landing-pages/` shows up as
Pages, then Landing pages.
