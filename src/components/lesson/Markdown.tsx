import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import ReactMarkdown, { type Components, type ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";
import { TIP_LABELS } from "@/lib/content/markers";
import { ImagePlaceholder } from "./ImagePlaceholder";

type Props = {
  source: string;
  /** Web address of the project's pictures, e.g. /content-files/kit/pathway/project/images */
  imageBase: string;
  /** File names that exist in images/; anything else shows a placeholder. */
  availableImages: string[];
  labels: { imagePlaceholder: string; tip: string };
};

// Turns lesson Markdown into page content, drawing a few things our own way:
// - inline code (block and button names) is always left-to-right,
// - missing pictures become placeholders, real ones are never mirrored,
// - "**Tip:** ..." paragraphs become tip boxes.
// Raw HTML inside the Markdown is ignored, which keeps pages safe.
export function Markdown({ source, imageBase, availableImages, labels }: Props) {
  const components: Components = {
    h2: ({ children }) => (
      <h2 className="mt-8 mb-3 text-2xl font-bold text-brand-dark">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2 text-xl font-bold text-brand-dark">{children}</h3>
    ),
    p: ({ node, children }) =>
      isTip(node) ? (
        <div className="my-4 flex gap-3 rounded-2xl bg-amber-50 p-4 text-neutral-900 ring-1 ring-amber-200">
          {/* mt-1 lines the icon up with the first line of text. */}
          <Lightbulb className="mt-1 size-5 shrink-0 text-ink-3" />
          <div>
            <strong>{labels.tip}</strong> {dropFirst(children)}
          </div>
        </div>
      ) : (
        <p className="my-3 leading-relaxed">{children}</p>
      ),
    ul: ({ children }) => <ul className="my-3 list-disc space-y-2 ps-6">{children}</ul>,
    ol: ({ children }) => <ol className="my-3 list-decimal space-y-3 ps-6">{children}</ol>,
    li: ({ children }) => <li className="leading-relaxed ps-1">{children}</li>,
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    a: ({ href, children }) => (
      <a href={href} className="font-bold text-brand-dark underline" target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
    // Block names, buttons and values from the (English) playground.
    code: ({ children }) => (
      <code dir="ltr" className="rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em] text-neutral-900">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre dir="ltr" className="my-4 overflow-x-auto rounded-xl bg-neutral-100 p-4 text-start">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto">
        <table className="w-full border-collapse text-start">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-neutral-300 bg-brand/10 px-3 py-2 text-start font-bold">{children}</th>
    ),
    td: ({ children }) => <td className="border border-neutral-300 px-3 py-2">{children}</td>,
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
          className="my-4 block h-auto w-full rounded-2xl"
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
