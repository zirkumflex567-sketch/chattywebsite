import { useMemo, useState } from "react";
import { loadDocs } from "../data/docs";
import { collectTasks } from "../data/tasks";
import { getResolvedStatus } from "../data/storage";
import { useProgress } from "../data/progressContext";
import { TaskStatus } from "../data/types";

const statusOptions: Array<{ value: TaskStatus | "all"; label: string }> = [
  { value: "all", label: "Alle" },
  { value: "todo", label: "Todo" },
  { value: "doing", label: "Doing" },
  { value: "done", label: "Done" }
];

export default function Milestones() {
  const docs = useMemo(() => loadDocs(), []);
  const allTasks = useMemo(() => collectTasks(docs), [docs]);
  const { progress, updateTask } = useProgress();
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [query, setQuery] = useState("");

  const tasks = useMemo(() => {
    return allTasks.map((task) => ({
      ...task,
      status: getResolvedStatus(task.status, progress.tasksState[task.id])
    }));
  }, [allTasks, progress.tasksState]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    tasks.forEach((task) => task.tags.forEach((tag) => tags.add(tag)));
    return ["all", ...Array.from(tags).sort()];
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    if (statusFilter !== "all" && task.status !== statusFilter) {
      return false;
    }
    if (tagFilter !== "all" && !task.tags.includes(tagFilter)) {
      return false;
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      if (!task.title.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  return (
    <section className="page">
      <div className="page-header">
        <h1>Milestones</h1>
        <p>Tasks aus Markdown-Checklisten und milestones.json.</p>
      </div>

      <div className="toolbar">
        <div className="field">
          <label>Status</label>
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as TaskStatus | "all")
            }
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Tag</label>
          <select
            value={tagFilter}
            onChange={(event) => setTagFilter(event.target.value)}
          >
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
        <div className="field grow">
          <label>Search</label>
          <input
            type="search"
            placeholder="Titel durchsuchen..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="muted">Keine Tasks gefunden.</p>
        ) : (
          filteredTasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="task-main">
                <span className={`status-dot ${task.status}`} />
                <div>
                  <h3>{task.title}</h3>
                  <div className="muted">
                    {task.sourceDoc} · {task.lineRef}
                  </div>
                  {task.tags.length > 0 && (
                    <div className="tag-row">
                      {task.tags.map((tag) => (
                        <span key={tag} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="task-actions">
                {(["todo", "doing", "done"] as TaskStatus[]).map((status) => (
                  <button
                    key={status}
                    className={task.status === status ? "active" : ""}
                    onClick={() => updateTask(task.id, { status })}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <textarea
                className="textarea"
                rows={2}
                placeholder="Notizen..."
                value={progress.tasksState[task.id]?.notes || ""}
                onChange={(event) =>
                  updateTask(task.id, { notes: event.target.value })
                }
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
