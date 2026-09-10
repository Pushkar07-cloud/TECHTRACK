import { getTrainRoute, mockTrains, defaultTrainNumber } from "../data/mockTrains";
import "./RouteTimeline.css";

interface RouteTimelineProps {
  selectedTrainNumber: string;
}

export default function RouteTimeline({
  selectedTrainNumber,
}: RouteTimelineProps) {
  const train =
    mockTrains.find((t) => t.number === selectedTrainNumber) ??
    mockTrains.find((t) => t.number === defaultTrainNumber)!;

  const { stops, currentSpeedKmph, nextStopName, distanceToNextKm } =
    getTrainRoute(train.number);

  return (
    <section className="section route-section">
      <div className="section-inner">
        <div className="section-index">003 — Route</div>
        <h1 className="section-heading">
          {train.number} · {train.name}
        </h1>
        <p className="section-sub">
          {train.fromCity} → {train.toCity}
        </p>

        <div className="route-meta">
          <div className="route-meta-item">
            <span className="mono route-meta-label">Next stop</span>
            <span className="route-meta-value">{nextStopName}</span>
          </div>
          <div className="route-meta-item">
            <span className="mono route-meta-label">Distance remaining</span>
            <span className="route-meta-value">{distanceToNextKm} km</span>
          </div>
          <div className="route-meta-item">
            <span className="mono route-meta-label">Current speed</span>
            <span className="route-meta-value">{currentSpeedKmph} km/h</span>
          </div>
        </div>

        <ol className="timeline">
          {stops.map((stop) => (
            <li
              key={stop.code}
              className={`timeline-stop timeline-stop--${stop.state}`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <span className="mono timeline-code">{stop.code}</span>
              <span className="timeline-name">{stop.name}</span>
              <span className="mono timeline-time">
                Day {stop.day} · {stop.time}
              </span>
              <span className="timeline-detail">
                {stop.haltMinutes === null
                  ? "Terminus"
                  : `Halt ${stop.haltMinutes} min`}
                <span className="timeline-detail-sep">·</span>
                {stop.distanceKm} km
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
