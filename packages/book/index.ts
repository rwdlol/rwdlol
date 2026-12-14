import type { AstroIntegration } from "astro";

/** Adds the component book to a website, at the address /book/. */
export default function rwdlolBook(): AstroIntegration {
  return {
    name: "@rwdlol/book",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        injectRoute({
          pattern: "/book",
          entrypoint: "@rwdlol/book/pages/index.astro",
        });
        injectRoute({
          pattern: "/book/[name]",
          entrypoint: "@rwdlol/book/pages/component.astro",
        });
        injectRoute({
          pattern: "/book/[name]/preview",
          entrypoint: "@rwdlol/book/pages/preview.astro",
        });
      },
    },
  };
}
