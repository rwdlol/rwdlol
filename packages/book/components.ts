import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import { descriptions } from "./descriptions";
import { examples } from "./examples";

export interface BookComponent {
  name: string;
  group: string;
  folders: string[];
  label: string;
  description: string;
  Component: AstroComponentFactory;
  types: string;
  examples: (object & { slotText?: string })[];
  code: string;
}

/* Reads the files, so a new component shows up here by itself. */
const files = import.meta.glob<AstroComponentFactory>(
  "../ui/{components,parts,sections,pages,webapp}/**/*.astro",
  {
    import: "default",
    eager: true,
  },
);
const sources = import.meta.glob<string>(
  "../ui/{components,parts,sections,pages,webapp}/**/*.astro",
  {
    query: "?raw",
    import: "default",
    eager: true,
  },
);

export const groups = ["components", "parts", "sections", "pages", "webapp"];

/** "landing-pages" and "LandingPages" both become "Landing pages". */
export function toWords(name: string) {
  if (name === "ui") return "UI";
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

function isKnownName(
  name: string,
): name is Extract<keyof typeof examples, string> {
  return name in examples;
}

/** Cuts every "interface" and "type" out of a component file. */
function findTypes(source: string) {
  /* The second pattern ends at the ";" that is not followed by more of the type. */
  const types = source.match(
    /^interface [\s\S]*?^\}|^type [\s\S]*?;$(?!\n[ \t}|&])/gm,
  );
  return types?.join("\n\n") ?? "";
}

function writeSetting([name, value]: [string, unknown]) {
  if (value === true) return `  ${name}`;
  if (typeof value === "string") return `  ${name}="${value}"`;
  return `  ${name}={${JSON.stringify(value, null, 2).replaceAll("\n", "\n  ")}}`;
}

/** Writes the code you would type to get this example. */
function writeCode(
  componentName: string,
  { slotText, ...settings }: object & { slotText?: string },
) {
  const lines = Object.entries(settings).map(writeSetting);
  const start = [`<${componentName}`, ...lines];
  if (!slotText) return [...start, "/>"].join("\n");

  const openTag = lines.length === 0 ? [`<${componentName}>`] : [...start, ">"];
  return [...openTag, `  ${slotText}`, `</${componentName}>`].join("\n");
}

/* A path looks like "../ui/sections/Header.astro". */
export const components: BookComponent[] = Object.entries(files).map(
  ([path, Component]) => {
    /* "..", "ui", the group, then maybe folders, then the file. */
    const [group = "", ...folders] = path.split("/").slice(2);
    const name = (folders.pop() ?? "").replace(".astro", "");
    const settingsList = isKnownName(name) ? examples[name] : [];

    return {
      name,
      group,
      folders,
      label: group === "pages" ? toWords(name) : name,
      description: isKnownName(name) ? descriptions[name] : "",
      Component,
      types: findTypes(sources[path] ?? ""),
      examples: settingsList,
      code: settingsList
        .map((settings) => writeCode(name, settings))
        .join("\n\n"),
    };
  },
);
