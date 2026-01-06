import { useMemo, useState } from "react";
import { loadAssets } from "../data/assets";

export default function Assets() {
  const assets = useMemo(() => loadAssets(), []);
  const [query, setQuery] = useState("");

  const filtered = assets.filter((asset) => {
    if (!query.trim()) {
      return true;
    }
    const q = query.toLowerCase();
    return (
      String(asset.name || "").toLowerCase().includes(q) ||
      String(asset.category || "").toLowerCase().includes(q) ||
      String(asset.source || "").toLowerCase().includes(q)
    );
  });

  return (
    <section className="page">
      <div className="page-header">
        <h1>Assets</h1>
        <p>Asset Registry aus Docs/_data/assets.json.</p>
      </div>

      <div className="toolbar">
        <div className="field grow">
          <label>Search</label>
          <input
            type="search"
            placeholder="Assets durchsuchen..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-3">
        {filtered.length === 0 ? (
          <p className="muted">Keine Assets gefunden.</p>
        ) : (
          filtered.map((asset) => (
            <div key={asset.id || asset.name} className="panel">
              <h3>{asset.name || "Untitled"}</h3>
              <div className="muted">{asset.category || "Unkategorisiert"}</div>
              <div className="asset-meta">
                {asset.source && <span>Quelle: {asset.source}</span>}
                {asset.license && <span>Lizenz: {asset.license}</span>}
                {asset.status && <span>Status: {asset.status}</span>}
              </div>
              {asset.url && (
                <a href={asset.url} target="_blank" rel="noreferrer">
                  {asset.url}
                </a>
              )}
              {asset.notes && <p className="muted">{asset.notes}</p>}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
