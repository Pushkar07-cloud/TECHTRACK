import { useEffect, useState } from "react";
import type { TabId } from "../types";
import "./Navbar.css";

const TABS: { id: TabId; label: string }[] = [
  { id: "search", label: "Search" },
  { id: "status", label: "Live status" },
  { id: "route", label: "Route" },
  { id: "insights", label: "Insights" },
];

function formatIST(date: Date): string {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

interface NavbarProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

export default function Navbar({ activeTab, onNavigate }: NavbarProps) {
  // A real ticking clock, labelled IST like station display boards.
  // Not used for ETA math.
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => onNavigate("search")}
        >
          <span className="navbar-dot" aria-hidden="true" />
          <span className="navbar-brand-text">
            RailETA
            <span className="navbar-credit">by TechTrack</span>
          </span>
        </button>

        <div className="navbar-links" role="tablist" aria-label="Sections">
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`navbar-link ${
                activeTab === tab.id ? "navbar-link--active" : ""
              }`}
              onClick={() => onNavigate(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="navbar-right">
          <span className="navbar-clock mono" aria-label="Current time, IST">
            {formatIST(now)} IST
          </span>
          <button
            type="button"
            className="navbar-cta"
            onClick={() => onNavigate("search")}
          >
            Track a train
          </button>
        </div>
      </nav>
    </header>
  );
}
