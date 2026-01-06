import React, { createContext, useContext, useMemo, useState } from "react";
import { ProgressStore, TaskState } from "./types";
import {
  loadProgress,
  resetProgress as resetProgressStorage,
  saveProgress,
  setDocNote,
  setSettings,
  updateTaskState
} from "./storage";

interface ProgressContextValue {
  progress: ProgressStore;
  updateTask: (taskId: string, update: Partial<TaskState>) => void;
  updateDocNote: (docId: string, note: string) => void;
  updateSettings: (settings: Partial<ProgressStore["settings"]>) => void;
  importProgress: (store: ProgressStore) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressStore>(() => loadProgress());

  const updateTask = (taskId: string, update: Partial<TaskState>) => {
    setProgress((prev) => updateTaskState(prev, taskId, update));
  };

  const updateDocNote = (docId: string, note: string) => {
    setProgress((prev) => setDocNote(prev, docId, note));
  };

  const updateSettings = (settings: Partial<ProgressStore["settings"]>) => {
    setProgress((prev) => setSettings(prev, settings));
  };

  const importProgress = (store: ProgressStore) => {
    setProgress(store);
  };

  const resetProgress = () => {
    resetProgressStorage();
    setProgress(loadProgress());
  };

  const value = useMemo(
    () => ({
      progress,
      updateTask,
      updateDocNote,
      updateSettings,
      importProgress,
      resetProgress
    }),
    [progress]
  );

  React.useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}
