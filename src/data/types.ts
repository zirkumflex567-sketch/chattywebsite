export type TaskStatus = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  sourceDoc: string;
  lineRef: string;
  tags: string[];
  notes?: string;
  updatedAt?: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  templateText: string;
  variables: string[];
  examples: string[];
}

export interface TaskState {
  status: TaskStatus;
  notes?: string;
  updatedAt: string;
}

export interface ProgressStore {
  version: string;
  tasksState: Record<string, TaskState>;
  perDocNotes: Record<string, string>;
  settings: {
    basePath: string;
    theme: "light" | "dark";
  };
}

export interface DocRecord {
  id: string;
  path: string;
  title: string;
  content: string;
  tasks: Task[];
}

export interface RunbookSnippet {
  id: string;
  title: string;
  content: string;
  sourceDoc: string;
}
