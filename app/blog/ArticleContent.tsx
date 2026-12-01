import { Fragment } from "react";

export function sectionId(heading: string) { return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
// Intentionally small, safe editorial format: text, H2 headings, bullets, and links.
// HTML is rendered as text; there is no MDX execution or raw HTML injection.
function Inline({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^\s)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/);
    if (!match || !/^(https:\/\/|\/(?!\/))/.test(match[2])) return <Fragment key={i}>{part}</Fragment>;
    return <a key={i} href={match[2]}>{match[1]}</a>;
  });
}
export default function ArticleContent({ body }: { body: string }) {
  return body.split(/\n\s*\n/).map((block, i) => {
    if (block.startsWith("## ")) { const title = block.slice(3).trim(); return <h2 key={i} id={sectionId(title)}>{title}</h2>; }
    if (block.startsWith("- ")) return <ul key={i}>{block.split("\n").map((line, j) => <li key={j}><Inline text={line.replace(/^- /, "")} /></li>)}</ul>;
    return <p key={i}><Inline text={block} /></p>;
  });
}
