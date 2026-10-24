import { highlightCode } from "../scripts/lib/markdown.mjs";

/** Split highlighted HTML into one string per source line, closing and reopening spans at line breaks. */
export function highlightedLines(source, language) {
  const { html } = highlightCode(source, language);
  const lines = [];
  const open = [];
  let current = "";
  for (const token of html.split(/(<span[^>]*>|<\/span>|\n)/)) {
    if (token === "\n") {
      lines.push(current + "</span>".repeat(open.length));
      current = open.join("");
    } else {
      if (token.startsWith("<span")) open.push(token);
      else if (token === "</span>") open.pop();
      current += token;
    }
  }
  lines.push(current + "</span>".repeat(open.length));
  if (lines.length > 1 && lines.at(-1) === "") lines.pop();
  return lines;
}

/** Each line gets an id (#L12) and a clickable number, so a line can be linked to and highlighted. */
export const numberedCodeHtml = (lines) =>
  lines.map((line, index) => `<span class="line" id="L${index + 1}"><a class="ln" href="#L${index + 1}" aria-label="Line ${index + 1}"></a>${line || " "}</span>`).join("");
