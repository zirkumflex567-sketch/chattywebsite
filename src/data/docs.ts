import { DocRecord, Task, TaskStatus } from "./types";
import { extractTags, hashString, slugify } from "./utils";
import { loadRawDocs } from "./loaders";

const taskRegex = /^\s*[-*]\s+\[( |x|X)\]\s+(.*)$/;
const taskIdRegex = /TASK_ID:\s*([A-Za-z0-9_-]+)/;

export function parseTasksFromMarkdown(
  content: string,
  sourceDoc: string
): Task[] {
  const tasks: Task[] = [];
  const lines = content.split(/\r?\n/);
  lines.forEach((line, index) => {
    const match = line.match(taskRegex);
    if (!match) {
      return;
    }
    const doneMarker = match[1];
    const title = match[2].trim();
    const status: TaskStatus = /x/i.test(doneMarker) ? "done" : "todo";
    const idMatch = title.match(taskIdRegex);
    const lineNumber = index + 1;
    const id = idMatch
      ? idMatch[1]
      : `md_${hashString(`${sourceDoc}:${lineNumber}:${title}`)}`;
    tasks.push({
      id,
      title: title.replace(taskIdRegex, "").trim(),
      status,
      sourceDoc,
      lineRef: `L${lineNumber}`,
      tags: extractTags(title)
    });
  });
  return tasks;
}

function extractTitle(content: string, fallback: string): string {
  const lines = content.split(/\r?\n/);
  const h1 = lines.find((line) => line.startsWith("# "));
  if (h1) {
    return h1.replace(/^#\s+/, "").trim();
  }
  return fallback;
}

export function loadDocs(): DocRecord[] {
  const rawDocs = loadRawDocs();
  return Object.entries(rawDocs)
    .map(([path, content]) => {
      const filename = path.split("/").pop() || path;
      const baseName = filename.replace(/\.md$/i, "");
      const title = extractTitle(content, baseName);
      const id = slugify(baseName);
      return {
        id,
        path,
        title,
        content,
        tasks: parseTasksFromMarkdown(content, path)
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}
