/* Reads the tokens from the website's own global.css, so the book is never out of date. */
import css from "/src/styles/global.css?raw";

/** readTokens("color") gives [{ name: "primary", value: "#0061d9" }, ...] */
export function readTokens(kind: string) {
  const lines = css.matchAll(new RegExp(`--${kind}-([a-z0-9-]+):\\s*([^;]+);`, "g"));
  return [...lines].map(([, name = "", value = ""]) => ({ name, value }));
}

/** The size of one spacing step, like "4px". */
export const spacingStep = Number.parseFloat(
  /--spacing:\s*([\d.]+)px/.exec(css)?.[1] ?? "4",
);
