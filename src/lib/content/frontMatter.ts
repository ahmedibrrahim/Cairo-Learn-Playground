// Reads the "front matter" header at the top of a lesson Markdown file:
//
//   ---
//   title: Make it blink
//   starter: e1-blink.cairo
//   ---
//
// Our headers only use simple "key: value" lines, so we read them ourselves
// instead of adding a library. Anything else stops with a clear error, so a
// typo in a lesson file is caught when the site is built.

export type FrontMatter = Record<string, string>;

export function parseFrontMatter(
  source: string,
  filePath: string,
): { data: FrontMatter; body: string } {
  const text = source.replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!match) {
    throw new Error(
      `Content error: ${filePath} must start with a front matter header between "---" lines.`,
    );
  }

  const data: FrontMatter = {};
  for (const rawLine of match[1].split("\n")) {
    const line = rawLine.trim();
    if (line === "" || line.startsWith("#")) continue; // blank line or comment

    const pair = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!pair) {
      throw new Error(
        `Content error: ${filePath} has a front matter line we can't read: "${line}". ` +
          `Use the form "key: value".`,
      );
    }
    data[pair[1]] = unquote(pair[2]);
  }

  return { data, body: text.slice(match[0].length) };
}

/** Removes matching quotes around a value: "Upgrade: ..." -> Upgrade: ... */
function unquote(value: string): string {
  const quoted = /^(["'])(.*)\1$/.exec(value);
  if (!quoted) return value;
  return quoted[1] === '"' ? quoted[2].replace(/\\"/g, '"') : quoted[2];
}
