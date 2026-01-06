import { useEffect, useMemo, useState } from "react";
import { buildPrompt, loadPromptTemplates } from "../data/prompts";

export default function Prompts() {
  const templates = useMemo(() => loadPromptTemplates(), []);
  const categories = useMemo(() => {
    const set = new Set<string>();
    templates.forEach((tpl) => set.add(tpl.category));
    return Array.from(set).sort();
  }, [templates]);

  const [category, setCategory] = useState(categories[0] || "");
  const [templateId, setTemplateId] = useState(templates[0]?.id || "");
  const [values, setValues] = useState<Record<string, string>>({});
  const [generated, setGenerated] = useState("");

  const filteredTemplates = templates.filter(
    (tpl) => !category || tpl.category === category
  );

  const activeTemplate =
    filteredTemplates.find((tpl) => tpl.id === templateId) ||
    filteredTemplates[0];

  useEffect(() => {
    if (filteredTemplates.length > 0 && !activeTemplate) {
      setTemplateId(filteredTemplates[0].id);
    }
  }, [filteredTemplates, activeTemplate]);

  useEffect(() => {
    if (!activeTemplate) {
      return;
    }
    setValues((prev) => {
      const nextValues: Record<string, string> = {};
      activeTemplate.variables.forEach((variable) => {
        nextValues[variable] = prev[variable] || "";
      });
      return nextValues;
    });
  }, [activeTemplate]);

  useEffect(() => {
    setGenerated("");
  }, [activeTemplate?.id]);

  const output = activeTemplate
    ? buildPrompt(activeTemplate.templateText, values)
    : "";

  const handleCopy = async () => {
    if (!generated) {
      return;
    }
    await navigator.clipboard.writeText(generated);
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Prompt Generator</h1>
        <p>Templates aus Docs/_data/prompts_library.json.</p>
      </div>

      {templates.length === 0 ? (
        <p className="muted">Keine Prompt-Templates gefunden.</p>
      ) : (
        <div className="grid grid-2">
          <div className="panel">
            <div className="field">
              <label>Category</label>
              <select
                value={category}
                onChange={(event) => {
                  const nextCategory = event.target.value;
                  setCategory(nextCategory);
                  const firstTemplate = templates.find(
                    (tpl) => tpl.category === nextCategory
                  );
                  if (firstTemplate) {
                    setTemplateId(firstTemplate.id);
                  }
                }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Template</label>
              <select
                value={activeTemplate?.id || ""}
                onChange={(event) => setTemplateId(event.target.value)}
              >
                {filteredTemplates.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.title}
                  </option>
                ))}
              </select>
            </div>

            {activeTemplate && (
              <div className="template-info">
                <h3>{activeTemplate.title}</h3>
                <p className="muted">{activeTemplate.category}</p>
              </div>
            )}

            {activeTemplate?.variables.map((variable) => (
              <div key={variable} className="field">
                <label>{variable}</label>
                <input
                  type="text"
                  value={values[variable] || ""}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      [variable]: event.target.value
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <div className="panel">
            <div className="field">
              <label>Generated Prompt</label>
              <textarea
                className="textarea"
                rows={16}
                value={generated}
                readOnly
              />
            </div>
            <div className="button-row">
              <button onClick={() => setGenerated(output)} disabled={!output}>
                Generate
              </button>
              <button onClick={handleCopy} disabled={!generated}>
                Copy to clipboard
              </button>
            </div>
            {activeTemplate?.examples?.length ? (
              <div className="examples">
                <h3>Examples</h3>
                <ul className="compact-list">
                  {activeTemplate.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
