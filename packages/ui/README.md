# @rwdlol/ui

Accessible Astro components made with Tailwind CSS v4.

Your website gives the texts to the components, so you can use any language.
Three texts are still written in English inside the package: "Skip to content" and "Back to top"
in `Default`, and "Your page" in an empty `DeviceMockup`.

## Folders

The folders are the same as in `need-to-create/`, where the design pictures are.

```
packages/ui/
  components/   small parts: ui/ (Button, Input, Radio, ...), dialog/ (CouponDialog, ProductPicks), FaqList
  parts/        pieces of a page: ServiceHeader, ShareBar, SiteFooter
  sections/     big blocks: SearchCategories, TeamMember, ProjectDetails, landing/ (Hero, Pricing, ...)
  pages/        page layouts: BaseLayout, landing/ (SaaS, App, Pricing, ProviderReview)
  webapp/       the to-do and calendar screens, with their own parts/
  index.ts      the list of everything
```

## New component

1. Make `components/Button.astro` (or in `sections/`, `pages/`).
2. Add one line to `index.ts`.
3. Add sample values in `packages/book/examples.ts` and one sentence in `packages/book/descriptions.ts`.
   The component book at `/book/` then shows it.

The package has only the HTML of the components with Tailwind classes. It has no CSS file.
Tailwind and the styles belong to your project, so you can change them.

## How to use it

1. Install Tailwind in your project: `npm install @rwdlol/ui tailwindcss @tailwindcss/vite`

2. Turn it on in `astro.config.mjs`:

   ```js
   import tailwindcss from "@tailwindcss/vite";

   export default defineConfig({ vite: { plugins: [tailwindcss()] } });
   ```

3. Make `src/styles/global.css` and copy this into it. The components need these names:
   without `--text-title`, for example, the big title looks like normal text.
   You can change every value.

   ```css
   @import "tailwindcss" source(none);

   @source "../pages";
   @source "../../node_modules/@rwdlol/ui";

   /* Colors, sizes and screen widths. Change them here. */
   @theme {
     --spacing: 4px;

     --color-background: #fefefe;
     --color-surface: #ffffff;
  --color-muted: #f5f5f7;
     --color-headline: #171717;
     --color-text: #333333;
     --color-text-hint: #66666b;
     --color-border: #d9d9de;
     --color-primary: #0061d9;
     --color-primary-hover: #004ca8;
     --color-primary-light: #eaf2fd;
     --color-success: #107c10;
     --color-success-light: #edf7ed;
     --color-warning: #ff9500;
     --color-warning-light: #fff5e6;
     --color-error: #c81616;
     --color-error-light: #fdeeee;

     --font-sans:
       system-ui, "Segoe UI", "Noto Sans", "Noto Sans Arabic", Tahoma, sans-serif;

     --text-*: initial;
     --text-small: 14rem;
  --text-base: 16rem;
     --text-h1: 36rem;
     --text-h2: 32rem;
     --text-h3: 24rem;
     --text-h4: 20rem;
  --text-lead: 18rem;
  --text-section: 22rem;
  --text-title: 44rem;

     --radius-*: initial;
     --radius-sm: 4px;

     --container-*: initial;

     --breakpoint-*: initial;
     --breakpoint-tablet: 768px;
     --breakpoint-laptop: 1024px;
   }

   /* How plain HTML tags look. */
   @layer base {
     /* This makes 1rem equal to 1px. */
     html {
       font-size: 6.25%;
       scrollbar-gutter: stable;
     }

     body {
       display: flex;
       flex-direction: column;
       min-height: 100vh;
       font-family: var(--font-sans);
       font-size: var(--text-base);
       line-height: 1.6;
       color: var(--color-text);
       background-color: var(--color-background);
     }

     h1,
     h2,
     h3,
     h4 {
       font-weight: 700;
       line-height: 1.3;
       color: var(--color-headline);
     }

     h1 {
       font-size: var(--text-h1);
     }
     h2 {
       font-size: var(--text-h2);
     }
     h3 {
       font-size: var(--text-h3);
     }
     h4 {
       font-size: var(--text-h4);
     }

     /* Arabic letters need more space between lines. */
     :lang(ar),
     :lang(fa),
     :lang(ckb) {
       line-height: 1.8;
     }

     :focus-visible {
       outline: 3px solid var(--color-primary);
       outline-offset: 2px;
     }

     button,
     summary {
       cursor: pointer;
     }
   }
   ```

4. Import it in your page and use a component:

   ```astro
   ---
   import { Button } from "@rwdlol/ui";
   import "../styles/global.css";
   ---

   <Button label="Send" />
   ```

The `Default` layout links to `/favicon.svg` and `/favicon.png`. Put both into your `public/` folder.

For icons there is a second package, [`@rwdlol/icon`](../icon/README.md).
