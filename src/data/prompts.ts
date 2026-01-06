import { PromptTemplate } from "./types";
import { loadJsonData } from "./loaders";

interface PromptLibraryData {
  prompts?: Array<Record<string, unknown>>;
  templates?: PromptTemplate[];
}

const variableRegex = /\{\{\s*([a-zA-Z0-9_-]+)\s*\}\}/g;

function extractVariables(templateText: string): string[] {
  const vars = new Set<string>();
  let match: RegExpExecArray | null = null;
  while ((match = variableRegex.exec(templateText)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
}

export function loadPromptTemplates(): PromptTemplate[] {
  const data = loadJsonData<PromptLibraryData>("prompts_library.json");
  if (!data) {
    return [];
  }

  if (Array.isArray(data.templates)) {
    return data.templates.map((template) => ({
      ...template,
      variables:
        template.variables?.length && template.variables.length > 0
          ? template.variables
          : extractVariables(template.templateText),
      examples: template.examples || []
    }));
  }

  if (Array.isArray(data.prompts)) {
    return data.prompts.map((entry, index) => {
      const title = String(entry.title || `Prompt ${index + 1}`);
      const category = String(entry.category || "General");
      const description = String(entry.description || "");
      const templateText = String(
        entry.templateText ||
          `Create ${title}. Context: ${description}\nVariables: {{theme}}, {{style}}, {{constraints}}`
      );
      return {
        id: String(entry.id || `prompt_${index + 1}`),
        title,
        category,
        templateText,
        variables: extractVariables(templateText),
        examples: Array.isArray(entry.examples) ? (entry.examples as string[]) : []
      };
    });
  }

  return [];
}

export function buildPrompt(
  templateText: string,
  values: Record<string, string>
): string {
  return templateText.replace(variableRegex, (_, varName) => {
    return values[varName] || "";
  });
}
