import { useRef, useState } from "react";
import { useProgress } from "../data/progressContext";
import { ProgressStore } from "../data/types";

export default function Settings() {
  const { progress, updateSettings, importProgress, resetProgress } = useProgress();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState("");

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dev_mgmt_progress.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (file: File) => {
    const text = await file.text();
    try {
      const parsed = JSON.parse(text) as ProgressStore;
      importProgress(parsed);
      setMessage("Import erfolgreich.");
    } catch {
      setMessage("Import fehlgeschlagen: ungultige JSON-Datei.");
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Import/Export, Theme, Base Path.</p>
      </div>

      <div className="grid grid-2">
        <div className="panel">
          <h2>Progress JSON</h2>
          <p className="muted">
            Exportiere oder importiere den LocalStorage-Stand.
          </p>
          <div className="button-row">
            <button onClick={handleExport}>Export JSON</button>
            <button onClick={() => fileInputRef.current?.click()}>
              Import JSON
            </button>
            <button className="danger" onClick={resetProgress}>
              Reset LocalStorage
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                handleImport(file);
              }
            }}
          />
          {message && <p className="muted">{message}</p>}
        </div>

        <div className="panel">
          <h2>UI Settings</h2>
          <div className="field">
            <label>Theme</label>
            <select
              value={progress.settings.theme}
              onChange={(event) =>
                updateSettings({ theme: event.target.value as "light" | "dark" })
              }
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div className="field">
            <label>Base Path (für Links im Markdown)</label>
            <input
              type="text"
              placeholder="/my-subfolder"
              value={progress.settings.basePath}
              onChange={(event) =>
                updateSettings({ basePath: event.target.value })
              }
            />
            <p className="muted">
              Wird verwendet, um relative Links im Markdown zu prefixen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
