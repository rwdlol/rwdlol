import type * as ui from "@rwdlol/ui";
import type { ComponentProps } from "astro/types";

/* One list for every component of @rwdlol/ui. TypeScript checks each value. */
type Examples = {
  [Name in keyof typeof ui]: (ComponentProps<(typeof ui)[Name]> & {
    /* The text written between the tags: <Button>this</Button> */
    slotText?: string;
  })[];
};

/*
 * Sample values for the book. You do not write the component again,
 * you only say which values to show it with.
 * Every { ... } in a list is shown one time.
 *
 * Example for a Button that you added to @rwdlol/ui:
 *
 *   Button: [{ label: "Continue" }, { label: "Cancel", href: "#top" }],
 *
 * The old examples are saved in backup/book/examples.ts.
 */
export const examples: Examples = {};
