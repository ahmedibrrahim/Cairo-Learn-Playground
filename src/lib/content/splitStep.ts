import { NOT_WORKING_HEADINGS, TEST_IT_MARKERS } from "./markers";

export type StepParts = {
  /** The main lesson text. */
  main: string;
  /** Text of the "Test it" paragraph (and a bullet list right after it), without its label, or null. */
  testIt: string | null;
  /** Everything after the "Not working?" heading, or null. */
  troubleshooting: string | null;
};

// Splits a step's Markdown into the three parts that the step page shows in
// different places.
export function splitStep(body: string): StepParts {
  let main = body.replace(/\r\n/g, "\n");
  let troubleshooting: string | null = null;

  // 1. "## Not working?" heading: everything after it is troubleshooting.
  const lines = main.split("\n");
  const headingIndex = lines.findIndex((line) =>
    NOT_WORKING_HEADINGS.some((h) => line.trim() === `## ${h}`),
  );
  if (headingIndex !== -1) {
    troubleshooting = lines.slice(headingIndex + 1).join("\n").trim();
    main = lines.slice(0, headingIndex).join("\n");
  }

  // 2. "**Test it:**" paragraph (not indented, so not inside a list).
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

  return { main: main.trim(), testIt, troubleshooting: troubleshooting || null };
}
