// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import rwdlolBook from "@rwdlol/book";

export default defineConfig({
  site: "https://www.rwd.lol",
  base: "/",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: "always",
  },
  integrations: [rwdlolBook()],
  vite: {
    plugins: [tailwindcss()],
  },
});
