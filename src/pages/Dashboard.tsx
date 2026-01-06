import { useMemo } from "react";
import { loadDocs } from "../data/docs";
import { collectTasks } from "../data/tasks";
import { getResolvedStatus } from "../data/storage";
import { useProgress } from "../data/progressContext";

function percent(done: number, total: number): number {
  if (total === 0) {
    return 0;
  }
  return Math.round((done / total) * 100);
}

export default function Dashboard() {
  const docs = useMemo(() => loadDocs(), []);
  const allTasks = useMemo(() => collectTasks(docs), [docs]);
  const { progress } = useProgress();

  const resolvedTasks = useMemo(
    () =>
      allTasks.map((task) => ({
        ...task,
        status: getResolvedStatus(task.status, progress.tasksState[task.id])
      })),
    [allTasks, progress.tasksState]
  );

  const doneCount = resolvedTasks.filter((task) => task.status === "done").length;
  const overallPercent = percent(doneCount, resolvedTasks.length);

  const nextTasks = resolvedTasks
    .filter((task) => task.status !== "done")
    .slice(0, 6);

  const recentUpdates = resolvedTasks
    .filter((task) => progress.tasksState[task.id])
    .sort((a, b) => {
      const aDate = progress.tasksState[a.id]?.updatedAt || "";
      const bDate = progress.tasksState[b.id]?.updatedAt || "";
      return bDate.localeCompare(aDate);
    })
    .slice(0, 6);

  const docProgress = docs.map((doc) => {
    const tasks = resolvedTasks.filter((task) => task.sourceDoc === doc.path);
    const docDone = tasks.filter((task) => task.status === "done").length;
    return {
      id: doc.id,
      title: doc.title,
      done: docDone,
      total: tasks.length
    };
  });

  return (
    <section className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Gesamtstatus der Docs, Tasks und Runbooks.</p>
      </div>

      <div className="grid grid-3">
        <div className="panel">
          <h2>Overall Progress</h2>
          <div className="progress-line">
            <div className="progress-bar" style={{ width: `${overallPercent}%` }} />
          </div>
          <div className="muted">
            {doneCount} / {resolvedTasks.length} erledigt ({overallPercent}%)
          </div>
        </div>

        <div className="panel">
          <h2>Next Tasks</h2>
          {nextTasks.length === 0 ? (
            <p className="muted">Alles erledigt oder keine Tasks gefunden.</p>
          ) : (
            <ul className="compact-list">
              {nextTasks.map((task) => (
                <li key={task.id}>
                  <span className={`status-dot ${task.status}`} />
                  <span>{task.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel">
          <h2>Recent Updates</h2>
          {recentUpdates.length === 0 ? (
            <p className="muted">Noch keine Updates gespeichert.</p>
          ) : (
            <ul className="compact-list">
              {recentUpdates.map((task) => (
                <li key={task.id}>
                  <span className={`status-dot ${task.status}`} />
                  <span>{task.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="panel">
        <h2>Docs Progress</h2>
        <div className="progress-list">
          {docProgress.map((doc) => {
            const ratio = percent(doc.done, doc.total);
            return (
              <div key={doc.id} className="progress-row">
                <div className="progress-title">{doc.title}</div>
                <div className="progress-line">
                  <div className="progress-bar" style={{ width: `${ratio}%` }} />
                </div>
                <div className="progress-meta">
                  {doc.done} / {doc.total}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
