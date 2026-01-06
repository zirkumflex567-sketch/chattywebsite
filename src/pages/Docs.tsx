import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadDocs } from "../data/docs";
import { renderMarkdown } from "../data/markdown";
import { useProgress } from "../data/progressContext";

export default function Docs() {
  const docs = useMemo(() => loadDocs(), []);
  const location = useLocation();
  const navigate = useNavigate();
  const { progress, updateDocNote } = useProgress();
  const [query, setQuery] = useState("");

  const pathParts = location.pathname.split("/").filter(Boolean);
  const activeId = pathParts[1] || docs[0]?.id;
  const activeDoc = docs.find((doc) => doc.id === activeId) || docs[0];

  const html = activeDoc
    ? renderMarkdown(activeDoc.content, progress.settings.basePath)
    : "";

  return (
    <section className="page split">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Docs</h2>
          <p className="muted">Markdown Browser</p>
        </div>
        <div className="field">
          <label>Search</label>
          <input
            type="search"
            placeholder="Titel oder Inhalt..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="sidebar-list">
          {docs
            .filter((doc) => {
              if (!query.trim()) {
                return true;
              }
              const q = query.toLowerCase();
              return (
                doc.title.toLowerCase().includes(q) ||
                doc.content.toLowerCase().includes(q)
              );
            })
            .map((doc) => (
            <button
              key={doc.id}
              className={`sidebar-item ${doc.id === activeId ? "active" : ""}`}
              onClick={() => navigate(`/docs/${doc.id}`)}
            >
              <span>{doc.title}</span>
            </button>
          ))}
        </div>
      </aside>

      <div className="content">
        {activeDoc ? (
          <>
            <div className="page-header">
              <h1>{activeDoc.title}</h1>
              <p className="muted">Quelle: {activeDoc.path}</p>
            </div>
            <article
              className="markdown"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <div className="panel">
              <h3>Doc Notes</h3>
              <textarea
                className="textarea"
                rows={4}
                placeholder="Notizen pro Dokument..."
                value={progress.perDocNotes[activeDoc.id] || ""}
                onChange={(event) => updateDocNote(activeDoc.id, event.target.value)}
              />
            </div>
          </>
        ) : (
          <p className="muted">Keine Markdown-Dateien gefunden.</p>
        )}
      </div>
    </section>
  );
}
