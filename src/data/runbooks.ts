import { RunbookSnippet } from "./types";
import { loadRawDocs } from "./loaders";
import { hashString } from "./utils";

function findRunbookDoc(docs: Record<string, string>): [string, string] | null {
  const entry = Object.entries(docs).find(([path]) =>
    /runbooks|cursor|codex/i.test(path)
  );
  if (entry) {
    return entry;
  }
  return Object.entries(docs)[0] || null;
}

export function loadRunbookSnippets(): RunbookSnippet[] {
  const docs = loadRawDocs();
  const found = findRunbookDoc(docs);
  if (!found) {
    return [];
  }
  const [sourceDoc, content] = found;
  const lines = content.split(/\r?\n/);
  const snippets: RunbookSnippet[] = [];
  let currentHeading = "Runbooks";
  let listBuffer: string[] = [];
  let inCode = false;
  let codeBuffer: string[] = [];

  const flushList = () => {
    if (listBuffer.length === 0) {
      return;
    }
    const body = listBuffer.join("\n");
    snippets.push({
      id: `rb_${hashString(`${currentHeading}:${body}`)}`,
      title: `${currentHeading} - Steps`,
      content: body,
      sourceDoc
    });
    listBuffer = [];
  };

  lines.forEach((line) => {
    if (line.startsWith("```")) {
      if (inCode) {
        const body = codeBuffer.join("\n");
        snippets.push({
          id: `rb_${hashString(`${currentHeading}:${body}`)}`,
          title: `${currentHeading} - Snippet`,
          content: body,
          sourceDoc
        });
        codeBuffer = [];
        inCode = false;
      } else {
        flushList();
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeBuffer.push(line);
      return;
    }

    const headingMatch = line.match(/^###?\s+(.*)$/);
    if (headingMatch) {
      flushList();
      currentHeading = headingMatch[1].trim();
      return;
    }

    const listMatch = line.match(/^\s*(?:-\s+|\d+\.\s+)(.*)$/);
    if (listMatch) {
      listBuffer.push(listMatch[1].trim());
    }
  });

  flushList();

  return snippets;
}
