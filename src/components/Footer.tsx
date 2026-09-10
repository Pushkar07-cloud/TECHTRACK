import type { TabId } from "../types";
import "./Footer.css";

interface FooterProps {
  onNavigate: (tab: TabId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="section-inner footer-inner">
        <div className="footer-brand">
          <span className="footer-dot" aria-hidden="true" />
          <div>
            <div className="footer-brand-name">RailETA</div>
            <div className="footer-brand-credit mono">
              Designed &amp; built by TechTrack
            </div>
          </div>
        </div>

        <p className="footer-note">
          Running status, platforms and route timings for trains departing
          New Delhi, across Indian Railways.
        </p>

        <div className="footer-links">
          <button type="button" onClick={() => onNavigate("search")}>
            Search
          </button>
          <button type="button" onClick={() => onNavigate("status")}>
            Live status
          </button>
          <button type="button" onClick={() => onNavigate("route")}>
            Route
          </button>
          <button type="button" onClick={() => onNavigate("insights")}>
            Insights
          </button>
        </div>
      </div>
    </footer>
  );
}
