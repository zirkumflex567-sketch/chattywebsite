import { Task } from "./types";
import { hashString, slugify } from "./utils";
import { loadJsonData } from "./loaders";

interface MilestoneData {
  milestones?: Array<{
    phaseId: string | number;
    phaseName: string;
    tasks?: Array<{
      taskId: string;
      title: string;
      subtasks?: Array<{
        id: string;
        title: string;
        completed?: boolean;
      }>;
      completed?: boolean;
    }>;
  }>;
}

export function loadMilestoneTasks(): Task[] {
  const data = loadJsonData<MilestoneData>("milestones.json");
  if (!data?.milestones?.length) {
    return [];
  }
  const tasks: Task[] = [];
  data.milestones.forEach((phase) => {
    const phaseTag = `phase-${slugify(String(phase.phaseName))}`;
    const phaseId = String(phase.phaseId);
    phase.tasks?.forEach((task) => {
      if (task.subtasks && task.subtasks.length > 0) {
        task.subtasks.forEach((sub) => {
          const id = `ms_${hashString(`${phaseId}:${task.taskId}:${sub.id}`)}`;
          tasks.push({
            id,
            title: `${task.title} — ${sub.title}`,
            status: sub.completed ? "done" : "todo",
            sourceDoc: "milestones.json",
            lineRef: `${phaseId}.${task.taskId}.${sub.id}`,
            tags: [phaseTag, `phase-${phaseId}`, slugify(task.title)]
          });
        });
      } else {
        const id = `ms_${hashString(`${phaseId}:${task.taskId}:${task.title}`)}`;
        tasks.push({
          id,
          title: task.title,
          status: task.completed ? "done" : "todo",
          sourceDoc: "milestones.json",
          lineRef: `${phaseId}.${task.taskId}`,
          tags: [phaseTag, `phase-${phaseId}`]
        });
      }
    });
  });
  return tasks;
}
