import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Recordings from "./pages/Recordings";
import SOPs from "./pages/SOPs";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [selectedSopId, setSelectedSopId] = useState(null);

  const openSopFromRecording = (sopId) => {
    setSelectedSopId(sopId);
    setActivePage("Generated SOPs");
  };

  const renderPage = () => {
    if (activePage === "Overview") {
      return <Home setActivePage={setActivePage} />;
    }

    if (activePage === "Recordings") {
      return <Recordings onOpenSop={openSopFromRecording} />;
    }

    if (activePage === "Generated SOPs") {
      return (
        <SOPs
          selectedSopId={selectedSopId}
          clearSelectedSopId={() => setSelectedSopId(null)}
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