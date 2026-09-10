import { useMemo, useState } from "react";
import { mockTrains, type Train } from "../data/mockTrains";
import "./TrainSearch.css";

const POPULAR_DESTINATIONS = [
  "Mumbai Central",
  "Howrah Jn",
  "Bhopal Jn",
  "Varanasi Jn",
  "Chennai Central",
  "Bengaluru Jn",
];

interface TrainSearchProps {
  selectedTrainNumber: string;
  onSelectTrain: (trainNumber: string) => void;
}

// Matches a train against a single query if it appears in its number, name,
// origin or destination — so "12002", "Shatabdi", "New Delhi" and "Bhopal"
// all work from either field.
function matchesQuery(train: Train, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    train.number.toLowerCase().includes(q) ||
    train.name.toLowerCase().includes(q) ||
    train.fromCity.toLowerCase().includes(q) ||
    train.fromCode.toLowerCase().includes(q) ||
    train.toCity.toLowerCase().includes(q) ||
    train.toCode.toLowerCase().includes(q)
  );
}

export default function TrainSearch({
  selectedTrainNumber,
  onSelectTrain,
}: TrainSearchProps) {
  const [from, setFrom] = useState("New Delhi");
  const [to, setTo] = useState("Mumbai Central");

  const results = useMemo(
    () =>
      mockTrains.filter(
        (train) => matchesQuery(train, from) && matchesQuery(train, to)
      ),
    [from, to]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (results.length > 0) {
      onSelectTrain(results[0].number);
    }
  }

  return (
    <section className="section search-section">
      <div className="section-inner">
        <div className="section-index">001 — Search</div>
        <h1 className="section-heading">Where are you headed?</h1>
        <p className="section-sub">
          Search by station or train number to see running status and the
          full route, from New Delhi to Rajdhani, Shatabdi and Vande Bharat
          routes across the network.
        </p>

        <form className="search-form" onSubmit={handleSubmit}>
          <label className="search-field">
            <span>From</span>
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Departure station"
            />
          </label>

          <span className="search-divider" aria-hidden="true" />

          <label className="search-field">
            <span>To</span>
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Destination station"
            />
          </label>

          <button type="submit" className="search-submit">
            Search
          </button>
        </form>

        <div className="search-chips">
          <span className="search-chips-label">Popular routes</span>
          <div className="search-chips-row">
            {POPULAR_DESTINATIONS.map((city) => (
              <button
                type="button"
                key={city}
                className={`search-chip ${to === city ? "search-chip--active" : ""}`}
                onClick={() => setTo(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="search-results">
          <span className="search-chips-label">
            {results.length === 0
              ? "No trains match"
              : `${results.length} train${results.length === 1 ? "" : "s"} match`}
          </span>

          {results.length > 0 ? (
            <div className="search-results-list">
              {results.map((train) => (
                <button
                  type="button"
                  key={train.number}
                  className={`search-result ${
                    train.number === selectedTrainNumber
                      ? "search-result--active"
                      : ""
                  }`}
                  onClick={() => onSelectTrain(train.number)}
                  aria-pressed={train.number === selectedTrainNumber}
                >
                  <span className="mono search-result-number">
                    {train.number}
                  </span>
                  <span className="search-result-name">{train.name}</span>
                  <span className="search-result-route mono">
                    {train.fromCode} → {train.toCode}
                  </span>
                  <span className="search-result-eta mono">
                    ETA {train.etaMinutes} min
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="search-results-empty">
              Try a different station name or a train number instead.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
