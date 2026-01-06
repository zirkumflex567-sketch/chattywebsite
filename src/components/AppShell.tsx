import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/docs", label: "Docs" },
  { to: "/milestones", label: "Milestones" },
  { to: "/assets", label: "Assets" },
  { to: "/prompts", label: "Prompts" },
  { to: "/runbooks", label: "Runbooks" },
  { to: "/settings", label: "Settings" }
];

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-title">Dev Management Suite</span>
          <span className="brand-subtitle">Offline-first Console</span>
        </div>
        <nav className="app-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
