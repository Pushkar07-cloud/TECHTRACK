import { mockTrains, trainRoutes } from "../data/mockTrains";
import "./Insights.css";

export default function Insights() {
  const totalTrains = mockTrains.length;
  const delayed = mockTrains.filter((t) => t.status === "delayed");
  const onTimeCount = totalTrains - delayed.length;
  const onTimePercent = Math.round((onTimeCount / totalTrains) * 100);

  const zones = Array.from(new Set(mockTrains.map((t) => t.zone))).sort();

  const totalNetworkKm = mockTrains.reduce((sum, train) => {
    const stops = trainRoutes[train.number]?.stops ?? [];
    const terminus = stops[stops.length - 1];
    return sum + (terminus ? terminus.distanceKm : 0);
  }, 0);

  const typeCounts = new Map<string, number>();
  for (const train of mockTrains) {
    typeCounts.set(train.type, (typeCounts.get(train.type) ?? 0) + 1);
  }
  const typeBreakdown = Array.from(typeCounts.entries()).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <section className="section insights-section">
      <div className="section-inner">
        <div className="section-index">004 — Insights</div>
        <h1 className="section-heading">How today's board is running</h1>
        <p className="section-sub">
          A quick read on the trains currently tracked out of New Delhi.
        </p>

        <div className="insights-stats">
          <div className="insights-stat">
            <span className="mono insights-stat-label">Trains tracked</span>
            <span className="insights-stat-value">{totalTrains}</span>
          </div>
          <div className="insights-stat">
            <span className="mono insights-stat-label">Running on time</span>
            <span className="insights-stat-value">{onTimePercent}%</span>
          </div>
          <div className="insights-stat">
            <span className="mono insights-stat-label">Zones represented</span>
            <span className="insights-stat-value">{zones.join(", ")}</span>
          </div>
          <div className="insights-stat">
            <span className="mono insights-stat-label">Network tracked</span>
            <span className="insights-stat-value">
              {totalNetworkKm.toLocaleString("en-IN")} km
            </span>
          </div>
        </div>

        <div className="insights-breakdown">
          <span className="mono insights-breakdown-label">By train class</span>
          <div className="insights-breakdown-list">
            {typeBreakdown.map(([type, count]) => (
              <div className="insights-breakdown-row" key={type}>
                <span className="insights-breakdown-name">{type}</span>
                <span className="mono insights-breakdown-count">
                  {count} train{count === 1 ? "" : "s"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {delayed.length > 0 && (
          <div className="insights-note">
            <span className="mono insights-note-label">Currently delayed</span>
            <p className="insights-note-text">
              {delayed
                .map((t) => `${t.name} — ${t.delayMinutes} min`)
                .join(", ")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
