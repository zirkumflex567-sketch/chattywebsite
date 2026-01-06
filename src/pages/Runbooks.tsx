import { useMemo } from "react";
import { loadRunbookSnippets } from "../data/runbooks";

export default function Runbooks() {
  const snippets = useMemo(() => loadRunbookSnippets(), []);

  const handleCopy = async (content: string) => {
    await navigator.clipboard.writeText(content);
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Runbooks</h1>
        <p>Copyable Cursor/Codex Prompts aus der Runbook-Doku.</p>
      </div>

      {snippets.length === 0 ? (
        <p className="muted">Keine Runbook-Snippets gefunden.</p>
      ) : (
        <div className="grid grid-2">
          {snippets.map((snippet) => (
            <div key={snippet.id} className="panel">
              <h3>{snippet.title}</h3>
              <div className="muted">{snippet.sourceDoc}</div>
              <pre className="code-block">{snippet.content}</pre>
              <button onClick={() => handleCopy(snippet.content)}>
                Copy prompt
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
