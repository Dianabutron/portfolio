import type { ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { children: string; svgs: Record<string, string> };

/** Renders case-study Markdown with GFM tables/task lists and inlined local SVG charts. */
export function CaseMarkdown({ children, svgs }: Props) {
  const components: Components = {
    // A paragraph that only holds an image becomes a <figure> (no <figure> inside <p>).
    p({ node, children }) {
      const only = node?.children.length === 1 ? node.children[0] : undefined;
      if (only && only.type === "element" && only.tagName === "img") return <>{children}</>;
      return <p>{children}</p>;
    },
    img({ src, alt }) {
      const key = typeof src === "string" ? src : "";
      const svg = svgs[key];
      if (!svg) return null;
      return (
        <figure className="case-figure">
          <div className="case-chart" dangerouslySetInnerHTML={{ __html: svg }} />
          {alt && <figcaption>{alt}</figcaption>}
        </figure>
      );
    },
    a({ href, children }) {
      const external = href?.startsWith("http");
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
    table({ children }) {
      return (
        <div className="case-table">
          <table>{children}</table>
        </div>
      );
    },
  };

  return (
    <div className="case-md">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 text-xl font-semibold">{children}</h3>;
}
