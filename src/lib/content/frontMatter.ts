// Reads the "front matter" header at the top of a lesson Markdown file:
//
//   ---
//   title: Make it blink
//   starter: e1-blink.cairo
//   guess:
//     prompt: "Before you upload: what will the light do?"
//     options:
//       - Blink once, then stop
//       - Blink again and again
//   ---
//
// Most lines are simple "key: value" pairs. A key with nothing after it
// (like "guess:") starts a small block: the indented lines below it are its
// own "key: value" pairs, and a key inside the block with nothing after it
// (like "options:") starts a list of "- item" lines. That is all our lesson
// files need, so we read them ourselves instead of adding a library.
// Anything else stops with a clear error, so a typo in a lesson file is
// caught when the site is built.

/** The simple "key: value" lines. */
export type FrontMatter = Record<string, string>;

/** One block, e.g. guess -> { prompt: "...", options: ["...", "..."] }. */
export type FrontMatterBlock = Record<string, string | string[]>;

export function parseFrontMatter(
  source: string,
  filePath: string,
): { data: FrontMatter; blocks: Record<string, FrontMatterBlock>; body: string } {
  const text = source.replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!match) {
    throw new Error(
      `Content error: ${filePath} must start with a front matter header between "---" lines.`,
    );
  }

  const data: FrontMatter = {};
  const blocks: Record<string, FrontMatterBlock> = {};
  let block: FrontMatterBlock | null = null; // the block we are inside, if any
  let list: string[] | null = null; // the list we are inside, if any

  const fail = (line: string, hint: string): never => {
    throw new Error(
      `Content error: ${filePath} has a front matter line we can't read: "${line}". ${hint}`,
    );
  };

  for (const rawLine of match[1].split("\n")) {
    const line = rawLine.trim();
    if (line === "" || line.startsWith("#")) continue; // blank line or comment
    const indented = /^\s/.test(rawLine);

    // A list item inside a block: "- Blink again and again"
    if (indented && line.startsWith("- ")) {
      if (!list) fail(line, `A "- item" line must come under a key such as "options:".`);
      list!.push(unquote(line.slice(2).trim()));
      continue;
    }

    const pair = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!pair) fail(line, `Use the form "key: value".`);
    const [, key, value] = pair!;

    if (!indented) {
      // A top-level line: a simple value, or the start of a block.
      list = null;
      if (value === "") {
        block = {};
        blocks[key] = block;
      } else {
        block = null;
        data[key] = unquote(value);
      }
    } else {
      // An indented line: a value (or the start of a list) inside the block.
      if (!block) fail(line, `Only lines under a key such as "guess:" may be indented.`);
      if (value === "") {
        list = [];
        block![key] = list;
      } else {
        list = null;
        block![key] = unquote(value);
      }
    }
  }

  return { data, blocks, body: text.slice(match[0].length) };
}

/** Removes matching quotes around a value: "Upgrade: ..." -> Upgrade: ... */
function unquote(value: string): string {
  const quoted = /^(["'])(.*)\1$/.exec(value);
  if (!quoted) return value;
  return quoted[1] === '"' ? quoted[2].replace(/\\"/g, '"') : quoted[2];
}
