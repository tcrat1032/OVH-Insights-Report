import { Fragment, type ReactNode } from "react";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * Renders a string containing markdown-style links — `[label](/path)` — as
 * plain `<a href>` anchors, so in-text links stay normal links rather than
 * buttons. Anything without a link renders as plain text.
 */
const InlineLinks = ({ text }: { text: string }) => {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(LINK_PATTERN.source, "g");
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      nodes.push(<Fragment key={`text-${cursor}`}>{text.slice(cursor, match.index)}</Fragment>);
    }
    nodes.push(
      <a
        key={`link-${match.index}`}
        href={match[2]}
        className="font-semibold text-[hsl(var(--deep-blue))] hover:underline"
      >
        {match[1]}
      </a>,
    );
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) {
    nodes.push(<Fragment key={`text-${cursor}`}>{text.slice(cursor)}</Fragment>);
  }

  return <>{nodes}</>;
};

export default InlineLinks;
