import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import ReactMarkdown, { type Components, type ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";
import { TIP_LABELS } from "@/lib/content/markers";
import { Link } from "@/i18n/navigation";
import { InlineCode } from "@/components/ui/InlineCode";
import { ImagePlaceholder } from "./ImagePlaceholder";

type Props = {
  source: string;
  /** Web address of the project's pictures, e.g. /content-files/kit/pathway/project/images */
  imageBase: string;
  /** File names that exist in images/; anything else shows a placeholder. */
  availableImages: string[];
  labels: { imagePlaceholder: string; tip: string };
};

const LINK_CLASSES = "font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800";

// Turns lesson Markdown into page content, drawing a few things our own way:
// - inline code (block and button names) is always left-to-right,
// - missing pictures become placeholders, real ones are never mirrored,
// - "**Tip:** ..." paragraphs become tip boxes.
// Raw HTML inside the Markdown is ignored, which keeps pages safe.
export function Markdown({ source, imageBase, availableImages, labels }: Props) {
  const components: Components = {
    // Headings are Ink (set for all headings in globals.css): H2 24 px bold,
    // H3 20 px semibold (brand kit section 4.2).
    h2: ({ children }) => <h2 className="mt-8 mb-3 text-2xl font-bold">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-6 mb-2 text-xl font-semibold">{children}</h3>,
    p: ({ node, children }) =>
      isTip(node) ? (
        // A tip is a calm info box: light teal with a teal icon (section 3.3).
        <div className="my-4 flex gap-3 rounded-md border border-brand-100 bg-brand-50 p-4">
          {/* mt-1 lines the icon up with the first line of text. */}
          <Lightbulb className="mt-1 size-5 shrink-0 text-brand-700" />
          <div>
            <strong>{labels.tip}</strong> {dropFirst(children)}
          </div>
        </div>
      ) : (
        <p className="my-3 leading-relaxed">{children}</p>
      ),
    ul: ({ children }) => <ul className="my-3 list-disc space-y-2 ps-6">{children}</ul>,
    // `start` keeps the numbering when a picture or a paragraph sits between
    // two numbered steps: the next one shows "4.", not "1." again.
    ol: ({ children, start }) => (
      <ol start={start} className="my-3 list-decimal space-y-3 ps-6">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed ps-1">{children}</li>,
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    // Links are Teal 700 (5.2:1 on white) and underlined. A link to another
    // page of this site starts with "/learn" (no /en or /ar): it keeps the
    // learner's language and opens in the same tab. Other links get a new tab.
    a: ({ href, children }) =>
      href?.startsWith("/") ? (
        <Link href={href} className={LINK_CLASSES}>
          {children}
        </Link>
      ) : (
        <a href={href} className={LINK_CLASSES} target="_blank" rel="noreferrer">
          {children}
        </a>
      ),
    // Block names, buttons and values from the (English) playground.
    code: ({ children }) => <InlineCode>{children}</InlineCode>,
    // A code block (brand kit section 7.9): dark background, code font,
    // always left-to-right. The [&_code] classes undo the inline-code look
    // for the <code> element that sits inside every code block, including
    // "keep on one line" (whitespace-pre keeps the code's own line breaks).
    pre: ({ children }) => (
      <pre
        dir="ltr"
        className="my-4 overflow-x-auto rounded-md bg-(--code-bg) p-4 text-start font-mono text-sm leading-[1.375rem] text-(--code-text) [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em] [&_code]:text-inherit [&_code]:whitespace-pre"
      >
        {children}
      </pre>
    ),
    // Tables get a rounded outer border from the box around them. Each cell
    // only draws the lines between cells: a line on its "start" side (none
    // for the first column) and a line between rows.
    // Table text is 16 px (the kit's Body size) with snug cells, so wide
    // tables such as the Morse code table still fit beside the playground.
    // On very narrow screens the box scrolls sideways (overflow-x-auto).
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto rounded-lg border border-line">
        <table className="w-full border-collapse text-start text-base">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-s border-b border-line bg-brand-50 px-2 py-2 text-start font-semibold first:border-s-0">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-s border-t border-line px-2 py-2 first:border-s-0">{children}</td>
    ),
    img: ({ src, alt }) => {
      const fileName = typeof src === "string" ? src.split("/").pop() ?? "" : "";
      const text = alt ?? "";
      if (!availableImages.includes(fileName)) {
        return <ImagePlaceholder alt={text} label={labels.imagePlaceholder} />;
      }
      return (
        // A plain <img>: lesson pictures have no fixed size we could give
        // next/image. dir="ltr" keeps block screenshots readable.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${imageBase}/${encodeURIComponent(fileName)}`}
          alt={text}
          dir="ltr"
          loading="lazy"
          className="my-4 block h-auto w-full rounded-lg"
        />
      );
    },
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {source}
    </ReactMarkdown>
  );
}

// Types of the Markdown "tree" nodes react-markdown gives our components.
type Element = NonNullable<ExtraProps["node"]>;
type ElementContent = Element["children"][number];

/** True when a paragraph starts with **Tip:** (or **نصيحة:**). */
function isTip(node: Element | undefined): boolean {
  const first = node?.children[0];
  return (
    first?.type === "element" &&
    first.tagName === "strong" &&
    TIP_LABELS.includes(textOf(first).trim())
  );
}

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

/** The paragraph's content without its first part (the bold "Tip:" label). */
function dropFirst(children: ReactNode): ReactNode {
  return Array.isArray(children) ? children.slice(1) : null;
}
