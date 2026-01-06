const docModules = import.meta.glob("/Docs/*.md", { as: "raw", eager: true });
const dataModules = import.meta.glob("/Docs/_data/*.json", { as: "raw", eager: true });

export function loadRawDocs(): Record<string, string> {
  const docs: Record<string, string> = {};
  Object.entries(docModules).forEach(([path, content]) => {
    docs[path] = content as string;
  });
  return docs;
}

export function loadJsonData<T>(filename: string): T | null {
  const entry = Object.entries(dataModules).find(([path]) =>
    path.endsWith(`/Docs/_data/${filename}`)
  );
  if (!entry) {
    return null;
  }
  try {
    return JSON.parse(entry[1] as string) as T;
  } catch {
    return null;
  }
}
