# @rwdlol/ui

Accessible Astro components made with Tailwind CSS v4.

Your website gives the texts to the components, so you can use any language.
Three texts are still written in English inside the package: "Skip to content" and "Back to top"
in `Default`, and "Your page" in an empty `DeviceMockup`.

## Folders

```
packages/ui/
  components/   small parts: Button, Input, Card, ...
  sections/     big parts of a page: Header, Hero, Footer, Form
  parts/        small pieces used inside components and layouts
  pages/        page layouts: Default, layouts/, landing-pages/
  mockups/      the device pictures of DeviceMockup
  index.ts      the list of everything
```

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

## Components

| Component         | What it is                                |
| ----------------- | ----------------------------------------- |
| Default           | The frame of every page                   |
| Header            | Site name and a menu up to three levels   |
| Breadcrumbs       | Shows where this page is                  |
| SideMenu          | The menu next to a sub page               |
| Footer            | Links and copyright at the bottom         |
| Hero              | Big welcome area                          |
| Card              | A box with a title, text and a link       |
| Accordion         | Questions that open and close             |
| Alert             | A colored message                         |
| Button            | A button, or a link that looks like one   |
| Link              | A text link                               |
| Input             | One field of a form                       |
| Form              | A form that sends its data to your API    |
| LanguageSwitcher  | Links to the same page in other languages |
| SignLanguageVideo | A video in sign language                  |
| Switch            | A setting you turn on or off              |
| PageTitle         | The big title at the start of a page      |
| Section           | One part of a page with its heading       |
| SideNav           | A menu on the side                        |
| SegmentedControl  | A few choices side by side                |
| DeviceMockup      | A page shown on iPhone, iPad or MacBook   |
| CompanyLandingPage | A start page for a company              |
| AppLandingPage     | A start page for an app                 |
| ServiceLandingPage | A start page for one service            |

## Page layouts

The layouts follow the [navigation patterns of the Helsinki Design System](https://hds.hel.fi/patterns/navigation/examples/).
Use the smallest one that is enough.
What you write between the tags is the content of the page.

| Layout                     | Use it for                | Parts                                                   |
| -------------------------- | ------------------------- | ------------------------------------------------------- |
| HouseLayout                | a small website           | Header, Hero, content, Footer                           |
| NavigationalBalanceLayout  | a middle sized website    | Header, Breadcrumbs, Hero, content, links, Footer       |
| MultiLevelNavigationLayout | a big website             | top bar, languages, Breadcrumbs, Hero, cards, all links |
| SubPageLayout              | a page deep inside        | Header, Breadcrumbs, SideMenu, content, Footer          |

```astro
---
import { HouseLayout } from "@rwdlol/ui";
import "../styles/global.css";
---

<HouseLayout
  page={{ lang: "en", dir: "ltr", title: "Community house", robots: "index, follow" }}
  header={{
    siteName: "Community house",
    homeHref: "/",
    menuLabel: "Menu",
    navigationLabel: "Main",
    links: [{ label: "Events", href: "/events/" }],
  }}
  footer={{ links: [], copyright: "© 2026", navigationLabel: "Footer" }}
>
  <p>Welcome!</p>
</HouseLayout>
```

A menu link can hold more links, up to three levels:

```js
links: [
  {
    label: "Services",
    href: "/services/",
    links: [{ label: "Passport", href: "/services/passport/" }],
  },
];
```

## Server-side rendering

The components work with static pages and with server-side rendering (`output: "server"` and an adapter such as `@astrojs/node`).

## Rules

- Write `rem` only for font sizes. Use `px` for everything else (`p-4` is 16px).
- For left and right, use `ms-`, `me-`, `ps-`, `pe-` and `border-s-`. Then Arabic and Kurdish pages look right.

## Send a form to your API

```astro
<Form
  name="contact"
  action="https://example.com/api/contact"
  fields={[{ name: "email", type: "email", label: "Email", errorMessage: "Enter your email", required: true }]}
  submitLabel="Send"
  errorTitle="There is a problem"
  errorMessage="Please correct the marked fields."
  successTitle="Sent"
  successMessage="Thank you."
  failureTitle="Not sent"
  failureMessage="Please try again later."
/>
```

Your API gets a `POST` request with JSON like `{ "email": "name@example.com" }`.
Answer with status 200 and the form shows the success message.

- The API must check the data again. Checks in the browser can be skipped by anyone.
- If the API is on another domain, it must allow your website (CORS).
- Never put a secret key in `action`, because everyone can read it.

## Component book

The package [`@rwdlol/book`](../book/README.md) shows every component, its settings (types) and an example.
