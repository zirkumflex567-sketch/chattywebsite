import { ProgressStore, TaskState, TaskStatus } from "./types";

const STORAGE_KEY = "dev_mgmt_progress_v1";

const DEFAULT_STORE: ProgressStore = {
  version: "1.0",
  tasksState: {},
  perDocNotes: {},
  settings: {
    basePath: "",
    theme: "light"
  }
};

export function loadProgress(): ProgressStore {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { ...DEFAULT_STORE };
  }
  try {
    const parsed = JSON.parse(raw) as ProgressStore;
    return {
      ...DEFAULT_STORE,
      ...parsed,
      settings: {
        ...DEFAULT_STORE.settings,
        ...(parsed.settings || {})
      },
      tasksState: parsed.tasksState || {},
      perDocNotes: parsed.perDocNotes || {}
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

export function saveProgress(store: ProgressStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store, null, 2));
}

export function updateTaskState(
  store: ProgressStore,
  taskId: string,
  partial: Partial<TaskState>
): ProgressStore {
  const current = store.tasksState[taskId];
  const next: TaskState = {
    status: current?.status || "todo",
    notes: current?.notes,
    updatedAt: new Date().toISOString(),
    ...partial
  };
  return {
    ...store,
    tasksState: {
      ...store.tasksState,
      [taskId]: next
    }
  };
}

export function setDocNote(
  store: ProgressStore,
  docId: string,
  note: string
): ProgressStore {
  return {
    ...store,
    perDocNotes: {
      ...store.perDocNotes,
      [docId]: note
    }
  };
}

export function setSettings(
  store: ProgressStore,
  settings: Partial<ProgressStore["settings"]>
): ProgressStore {
  return {
    ...store,
    settings: {
      ...store.settings,
      ...settings
    }
  };
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getResolvedStatus(
  baseStatus: TaskStatus,
  stored?: TaskState
): TaskStatus {
  return stored?.status || baseStatus;
}
