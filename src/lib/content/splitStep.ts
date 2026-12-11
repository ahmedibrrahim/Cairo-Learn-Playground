import { HINT_HEADINGS, NOT_WORKING_HEADINGS, TEST_IT_MARKERS } from "./markers";

export type StepParts = {
  /** The main lesson text. */
  main: string;
  /** Text of the "Test it" paragraph (and a bullet list right after it), without its label, or null. */
  testIt: string | null;
  /** The text of each "## Hint", in order. Empty for steps without hints. */
  hints: string[];
  /** Everything after the "Not working?" heading, or null. */
  troubleshooting: string | null;
};

/** true if a line is exactly one of these headings, e.g. "## Hint". */
export function isHeading(line: string, headings: string[]): boolean {
  return headings.some((heading) => line.trim() === `## ${heading}`);
}

// Splits a step's Markdown into the parts that the step page shows in
// different places.
export function splitStep(body: string): StepParts {
  let main = body.replace(/\r\n/g, "\n");
  let troubleshooting: string | null = null;

  // 1. "## Not working?" heading: everything after it is troubleshooting.
  const lines = main.split("\n");
  const headingIndex = lines.findIndex((line) => isHeading(line, NOT_WORKING_HEADINGS));
  if (headingIndex !== -1) {
    troubleshooting = lines.slice(headingIndex + 1).join("\n").trim();
    main = lines.slice(0, headingIndex).join("\n");
  }

  // 2. Each "## Hint" heading starts a hint. Its text runs to the next
  //    "##" heading; everything else stays in the main text.
  const hints: string[] = [];
  const mainLines: string[] = [];
  let inHint = false;
  for (const line of main.split("\n")) {
    if (isHeading(line, HINT_HEADINGS)) {
      hints.push("");
      inHint = true;
    } else if (inHint && !line.startsWith("## ")) {
      hints[hints.length - 1] += `${line}\n`;
    } else {
      inHint = false;
      mainLines.push(line);
    }
  }
  main = mainLines.join("\n");

  // 3. "**Test it:**" paragraph (not indented, so not inside a list).
  //    Paragraphs are separated by blank lines. A bullet list right after it
  //    belongs to it, e.g. "Write down two numbers:" and the two lines.
  let testIt: string | null = null;
  const blocks = main.split(/\n{2,}/);
  const testIndex = blocks.findIndex((block) =>
    TEST_IT_MARKERS.some((marker) => block.startsWith(marker)),
  );
  if (testIndex !== -1) {
    const block = blocks[testIndex];
    const marker = TEST_IT_MARKERS.find((m) => block.startsWith(m)) ?? "";
    let end = testIndex + 1;
    while (blocks[end]?.startsWith("- ")) end++;
    testIt = [block.slice(marker.length).trim(), ...blocks.slice(testIndex + 1, end)].join("\n\n");
    blocks.splice(testIndex, end - testIndex);
    main = blocks.join("\n\n");
  }

  return {
    main: main.trim(),
    testIt,
    hints: hints.map((hint) => hint.trim()),
    troubleshooting: troubleshooting || null,
  };
}
