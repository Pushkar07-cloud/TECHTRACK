import { mockTrains, type Train } from "../data/mockTrains";
import "./TrainStatus.css";

function statusLabel(train: Train): string {
  if (train.status === "boarding") return "Boarding";
  if (train.status === "delayed") return `Late by ${train.delayMinutes} min`;
  return "Right time";
}

interface TrainStatusProps {
  selectedTrainNumber: string;
  onSelectTrain: (trainNumber: string) => void;
}

export default function TrainStatus({
  selectedTrainNumber,
  onSelectTrain,
}: TrainStatusProps) {
  return (
    <section className="section status-section">
      <div className="section-inner">
        <div className="section-index">002 — Live status</div>
        <h1 className="section-heading">Next departures from New Delhi</h1>
        <p className="section-sub">
          Select a train to see its full route.
        </p>

        <div className="status-board">
          <div className="status-row status-row--head" aria-hidden="true">
            <span>Train</span>
            <span>Destination</span>
            <span>Zone</span>
            <span>PF</span>
            <span>Sch.</span>
            <span>ETA</span>
            <span>Status</span>
          </div>

          {mockTrains.map((train) => (
            <button
              type="button"
              className={`status-row ${
                train.number === selectedTrainNumber
                  ? "status-row--active"
                  : ""
              }`}
              key={train.number}
              onClick={() => onSelectTrain(train.number)}
              aria-pressed={train.number === selectedTrainNumber}
            >
              <span className="status-train">
                <span className="mono status-number">{train.number}</span>
                <span className="status-name">{train.name}</span>
                <span className={`status-type status-type--${train.type
                  .toLowerCase()
                  .replace(" ", "-")}`}>
                  {train.type}
                </span>
              </span>

              <span className="status-dest">
                <span className="mono">{train.fromCode}</span>
                <span className="status-dest-arrow">→</span>
                <span className="mono">{train.toCode}</span>
                <span className="status-dest-city">{train.toCity}</span>
              </span>

              <span className="mono status-zone">{train.zone}</span>
              <span className="mono status-mono">{train.platform}</span>
              <span className="mono status-mono">{train.scheduled}</span>
              <span className="mono status-eta">
                {train.etaMinutes}
                <span className="status-eta-unit">min</span>
              </span>

              <span className={`status-flag status-flag--${train.status}`}>
                <span className="status-flag-dot" aria-hidden="true" />
                {statusLabel(train)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
