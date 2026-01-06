import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import Dashboard from "./pages/Dashboard";
import Docs from "./pages/Docs";
import Milestones from "./pages/Milestones";
import Assets from "./pages/Assets";
import Prompts from "./pages/Prompts";
import Runbooks from "./pages/Runbooks";
import Settings from "./pages/Settings";
import { useProgress } from "./data/progressContext";
import { useEffect } from "react";

export default function App() {
  const { progress } = useProgress();

  useEffect(() => {
    document.documentElement.dataset.theme = progress.settings.theme;
  }, [progress.settings.theme]);

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/docs/*" element={<Docs />} />
        <Route path="/milestones" element={<Milestones />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/prompts" element={<Prompts />} />
        <Route path="/runbooks" element={<Runbooks />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
