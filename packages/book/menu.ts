/* A tab holds links, and it can hold more tabs. */
export type Link = { label: string; href: string };
export type Tab = { title: string; links: (Link | Tab)[] };
