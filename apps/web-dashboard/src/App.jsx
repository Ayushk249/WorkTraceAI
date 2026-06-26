import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/Overview";
import Recordings from "./pages/Recordings";
import SOPs from "./pages/SOPs";
import Walkthroughs from "./pages/Walkthroughs";
import Login from "./pages/Login";
import { initialRecordings, initialSops } from "./data/mockData";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("Overview");
  const [recordings, setRecordings] = useState(initialRecordings);
  const [sops, setSops] = useState(initialSops);
  const [selectedSopId, setSelectedSopId] = useState(null);
  const [selectedWalkthroughId, setSelectedWalkthroughId] = useState(null);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  // 你原来的 getLinkedRecording / updateSop / renderPage 都保持不变

  const getLinkedRecording = (sop) =>
    recordings.find((recording) => recording.id === sop.recordingId);

  const getSopSource = (sop) => {
    const linkedRecording = getLinkedRecording(sop);
    return linkedRecording?.source || "Unknown Source";
  };

  const updateSop = (updatedSop) => {
    // Currently updates frontend state only.
    // In future backend integration, an API call can be added here
    // to persist SOP edits, approval, publishing status, and workflow name changes.

    setSops((currentSops) =>
      currentSops.map((sop) => (sop.id === updatedSop.id ? updatedSop : sop))
    );

    setRecordings((currentRecordings) =>
      currentRecordings.map((recording) =>
        recording.sopId === updatedSop.id
          ? {
              ...recording,
              workflowName: updatedSop.sourceRecording,
              sopStatus: updatedSop.status,
            }
          : recording
      )
    );
  };

  const retryGeneration = (recordingId) => {
    // Currently updates frontend state only.
    // Retry means re-running SOP generation from the existing recording data,
    // not recording the workflow again.
    // In future backend integration, an API call can be added here
    // to trigger SOP regeneration for this recording
      setRecordings((currentRecordings) =>
      currentRecordings.map((recording) =>
        recording.id === recordingId
          ? { ...recording, sopStatus: "Generating" }
          : recording
      )
    );
  };

  const openSopFromRecording = (sopId) => {
    setSelectedSopId(sopId);
    setActivePage("Generated SOPs");
  };

  const openWalkthrough = (sopId) => {
    setSelectedWalkthroughId(sopId);
    setActivePage("Walkthroughs");
  };

  const renderPage = () => {
    if (activePage === "Overview") {
      return (
        <Overview
          recordings={recordings}
          sops={sops}
          setActivePage={setActivePage}
        />
      );
    }

    if (activePage === "Recordings") {
      return (
        <Recordings
          recordings={recordings}
          onOpenSop={openSopFromRecording}
          onOpenWalkthrough={openWalkthrough}
          onRetryGeneration={retryGeneration}
        />
      );
    }

    if (activePage === "Generated SOPs") {
      return (
        <SOPs
          sops={sops}
          updateSop={updateSop}
          getSopSource={getSopSource}
          selectedSopId={selectedSopId}
          clearSelectedSopId={() => setSelectedSopId(null)}
          onOpenWalkthrough={openWalkthrough}
        />
      );
    }

    if (activePage === "Walkthroughs") {
      return (
        <Walkthroughs
          sops={sops}
          getSopSource={getSopSource}
          selectedWalkthroughId={selectedWalkthroughId}
          clearSelectedWalkthroughId={() => setSelectedWalkthroughId(null)}
        />
      );
    }
  };

  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;