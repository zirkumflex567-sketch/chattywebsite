import { DocRecord, Task } from "./types";
import { loadMilestoneTasks } from "./milestones";

export function collectTasks(docs: DocRecord[]): Task[] {
  const docTasks = docs.flatMap((doc) => doc.tasks);
  const milestoneTasks = loadMilestoneTasks();
  return [...docTasks, ...milestoneTasks];
}
