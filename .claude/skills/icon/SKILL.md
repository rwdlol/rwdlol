---
name: icon
description: Draw a new icon for @rwdlol/icon, or change one, so that it matches the other icons. Use when someone asks for an icon, a symbol or a pictogram in this project.
---

# Draw an icon for @rwdlol/icon

## 1. Look first

- Read the names in `packages/icon/index.ts`. If the icon is already there, use it.
- Open two or three icons in `packages/icon/icons/` that are close to the new one. Draw like them.

## 2. Draw

Each icon is one file: `packages/icon/icons/<name>.svg`. The name is lowercase with dashes
(`bus-stop.svg`) and says what you see or what it does.

Start every file like this. Do not change these settings.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5 12h14M12 5v14"/>
</svg>
```

Rules:

- Lines only: no fill, no colors, no text, no `style`, no `id`, no groups or transforms.
- Use only `path`, `circle` and `rect`.
- Keep the lines between 2.5 and 21.5, so nothing is cut off.
- The style is thin and soft: 1.5 lines, round ends and rounded corners.
- A big circle is `cx="12" cy="12" r="9"`. A box has `rx="3.5"`, a small box `rx="1.5"`.
  Round the corners of paths too.
- Use whole or half numbers.
- Leave at least 2 units between two lines, or they run together at small sizes.
- One simple idea per icon. Few lines are better than many.
- Draw your own shape. Do not copy an icon from another library.
- A person, hand or body must be drawn with respect and must fit every culture.

## 3. Add it

1. Add one line to `packages/icon/index.ts`, in alphabetical order:
   `export { default as BusStop } from "./icons/bus-stop.svg";`
2. Add the name to the "All icons" list in `packages/icon/README.md`.

The Icons page of the component book shows it by itself.

## 4. Check it

Make a picture of the new icon at 16, 24 and 96px and look at it:

```sh
out=$(mktemp -d)
for size in 16 24 96; do
  sed 's/currentColor/#000/' packages/icon/icons/bus-stop.svg | rsvg-convert -w $size -h $size -b white -o "$out/$size.png"
done
magick "$out/16.png" "$out/24.png" "$out/96.png" -background white -gravity center +append "$out/check.png"
echo "$out/check.png"
```

Ask yourself: Do you know what it is at 16px? Does it look as heavy and as big as its neighbors?
If not, make it simpler and check again.

Then run `npm run typecheck`.

## Flags

A flag is a line icon like all others: the frame `x="2.5" y="4.5" width="19" height="15" rx="1.5"`
and lines for the stripes and the sign. Never draw writing by hand: use a simple mark instead.
Look at `icons/german-flag.svg` and `icons/uae-flag.svg`.

## Arrows and direction

Arabic, Persian and Sorani are read from right to left. Do not draw a second icon for that.
Where the icon is used, turn it with `class="rtl:-scale-x-100"`.
