# @rwdlol/icon

Simple SVG line icons for Astro. Each icon is one file in `icons/`.

## Install

```
npm install @rwdlol/icon
```

## Use an icon

```astro
---
import { Search } from "@rwdlol/icon";
---

<Search />
<Search width="32" height="32" />
```

An icon has the color of the text around it. It is 24px big if you do not say another size.
Give it a color with a class, like `class="text-primary"`.

You can also import one file:

```js
import Search from "@rwdlol/icon/icons/search.svg";
```

## All icons

`Accessibility`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `Calendar`, `Check`, `ChevronDown`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `Clock`, `Close`, `Document`, `Download`, `Edit`, `Error`, `ExternalLink`, `GermanFlag`, `Globe`, `Home`, `Info`, `IraqFlag`, `KurdishMan`, `KurdistanFlag`, `Location`, `Lock`, `Mail`, `Menu`, `Minus`, `Phone`, `Play`, `Plus`, `Print`, `SaudiFlag`, `Search`, `Settings`, `SignLanguage`, `Success`, `Trash`, `UaeFlag`, `Upload`, `User`, `Warning`

You see them all in the component book at `/book/foundation/icons/`.

## Flags

The flags are line icons too. Some look almost the same, like Germany and Iraq.
Do not turn flags around in right to left pages.

A flag shows a country, not a language. In a language switcher, write the name of the language.

## An icon with a meaning

Screen readers skip the icons. When an icon stands alone, give it a name:

```astro
<Search aria-hidden="false" role="img" aria-label="Search" />
```

## Right to left

Arabic, Persian and Sorani are read from right to left. Turn arrows around:

```astro
<ArrowRight class="rtl:-scale-x-100" />
```

## New icon

1. Put a 24 × 24 SVG file in `icons/`.
2. Add one line for it in `index.ts`.
3. Add its name to the list above.

In Claude Code, type `/icon` and say what you need. The skill in `.claude/skills/icon/` has the drawing rules.
