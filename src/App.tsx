import { useState } from "react";
import Navbar from "./components/Navbar";
import TrainSearch from "./components/TrainSearch";
import TrainStatus from "./components/TrainStatus";
import RouteTimeline from "./components/RouteTimeline";
import Insights from "./components/Insights";
import Footer from "./components/Footer";
import { defaultTrainNumber } from "./data/mockTrains";
import type { TabId } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("search");

  // The one train currently "selected" — driven by either searching for a
  // train or clicking a row in the status board. The Route tab reads this
  // to decide which route to draw.
  const [selectedTrainNumber, setSelectedTrainNumber] =
    useState(defaultTrainNumber);

  return (
    <>
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} />
      <main className="view-main">
        {activeTab === "search" && (
          <TrainSearch
            selectedTrainNumber={selectedTrainNumber}
            onSelectTrain={setSelectedTrainNumber}
          />
        )}
        {activeTab === "status" && (
          <TrainStatus
            selectedTrainNumber={selectedTrainNumber}
            onSelectTrain={setSelectedTrainNumber}
          />
        )}
        {activeTab === "route" && (
          <RouteTimeline selectedTrainNumber={selectedTrainNumber} />
        )}
        {activeTab === "insights" && <Insights />}
      </main>
      <Footer onNavigate={setActiveTab} />
    </>
  );
}
