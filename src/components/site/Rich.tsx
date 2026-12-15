import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

// Turns "text with [a link](/services/surveillance)" into text plus router links, so blog
// posts and location pages can link to other pages from inside a sentence.
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link
        key={m.index}
        // The path is checked by hand in the content files; the cast only satisfies the router's types.
        to={m[2] as "/"}
        className="font-medium text-accent underline underline-offset-2 hover:text-foreground"
      >
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
