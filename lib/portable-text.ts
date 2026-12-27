import type { PortableTextBlock } from "./types";

/** Turns paragraphs into the Portable Text blocks the pages render. Text between ** is bold. */
export function textToBlocks(paragraphs: string[]): PortableTextBlock[] {
  return paragraphs.map((text, i) => ({
    _type: "block",
    _key: `p${i}`,
    style: "normal",
    children: text
      .split("**")
      .map((part, j) => ({ _type: "span", _key: `s${j}`, text: part, marks: j % 2 ? ["strong"] : [] }))
      .filter((span) => span.text),
    markDefs: [],
  }));
}
