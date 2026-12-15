import type { AstroIntegration } from "astro";
import { foundation } from "./foundation";

/** Adds the component book to a website, at the address /book/. */
export default function rwdlolBook(): AstroIntegration {
  return {
    name: "@rwdlol/book",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        /* "prerender" keeps the book static, also on a server-rendered website. */
        const addPage = (pattern: string, file: string) =>
          injectRoute({
            pattern,
            entrypoint: `@rwdlol/book/pages/${file}.astro`,
            prerender: true,
          });

        addPage("/book", "index");
        addPage("/book/[name]", "component");
        addPage("/book/[name]/preview", "preview");

        for (const { name } of foundation.flatMap((group) => group.pages)) {
          addPage(`/book/foundation/${name}`, `foundation/${name}`);
        }
      },
    },
  };
}
