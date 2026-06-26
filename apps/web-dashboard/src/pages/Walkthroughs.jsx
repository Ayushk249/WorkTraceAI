import { useEffect, useState } from "react";

function Walkthroughs({
  sops,
  getSopSource,
  selectedWalkthroughId,
  clearSelectedWalkthroughId,
}) {
  const [selectedWalkthrough, setSelectedWalkthrough] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [exportMessage, setExportMessage] = useState("");

  const publishedSops = sops.filter((sop) => sop.status === "Published");

  useEffect(() => {
    if (selectedWalkthroughId) {
      const walkthroughToOpen = publishedSops.find(
        (sop) => sop.id === selectedWalkthroughId
      );

      if (walkthroughToOpen) {
        setSelectedWalkthrough(walkthroughToOpen);
        setCurrentStepIndex(0);
        setExportMessage("");
      }

      clearSelectedWalkthroughId?.();
    }
  }, [selectedWalkthroughId, clearSelectedWalkthroughId, publishedSops]);

  const filteredWalkthroughs = publishedSops.filter((sop) => {
    const searchValue = searchText.toLowerCase();

    const title = sop.title || "";
    const sourceRecording = sop.sourceRecording || "";
    const source = getSopSource(sop);

    return (
      title.toLowerCase().includes(searchValue) ||
      sourceRecording.toLowerCase().includes(searchValue) ||
      source.toLowerCase().includes(searchValue)
    );
  });

  const openWalkthrough = (sop) => {
    setSelectedWalkthrough(sop);
    setCurrentStepIndex(0);
    setExportMessage("");
  };

  const closeWalkthrough = () => {
    setSelectedWalkthrough(null);
    setExportMessage("");
  };

  const exportWalkthrough = (walkthrough) => {
    const exportData = {
      title: walkthrough.sourceRecording || walkthrough.title || "Walkthrough",
      platform: getSopSource(walkthrough),
      status: walkthrough.status || "Published",
      steps: walkthrough.steps || [],
      screenshotsCount: walkthrough.screenshotsCount || 0,
    };

    console.log("Export requested:", exportData);

    setExportMessage(
      "Export requested. PDF generation is to be completed."
    );
  };

  if (selectedWalkthrough) {
    const currentStep = selectedWalkthrough.steps[currentStepIndex];
    const isFirstStep = currentStepIndex === 0;
    const isLastStep =
      currentStepIndex === selectedWalkthrough.steps.length - 1;

    return (
      <div>
        <button className="back-button" onClick={closeWalkthrough}>
          ← Back to Walkthroughs
        </button>

        <div className="walkthrough-header">
          <div>
            <h1>{selectedWalkthrough.sourceRecording}</h1>
            <p>
              {getSopSource(selectedWalkthrough)} · Step {currentStepIndex + 1}{" "}
              of {selectedWalkthrough.steps.length}
            </p>
          </div>

          <button
            className="action-button"
            onClick={() => exportWalkthrough(selectedWalkthrough)}
          >
            Export
          </button>
        </div>

        {exportMessage && <div className="save-message">{exportMessage}</div>}

        <div className="walkthrough-card">
          <div className="walkthrough-screenshot">
            {currentStep.screenshot}
          </div>

          <div className="walkthrough-content">
            <span className="step-label">Step {currentStep.step}</span>

            <h2>{currentStep.title}</h2>

            <p>{currentStep.description}</p>

            <div className="walkthrough-navigation">
              <button
                className="secondary-button"
                disabled={isFirstStep}
                onClick={() => {
                  setCurrentStepIndex((currentIndex) => currentIndex - 1);
                  setExportMessage("");
                }}
              >
                Previous
              </button>

              <button
                className="primary-button"
                disabled={isLastStep}
                onClick={() => {
                  setCurrentStepIndex((currentIndex) => currentIndex + 1);
                  setExportMessage("");
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Walkthroughs</h1>
        <p>Published step-by-step guides.</p>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search walkthroughs..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <span>{filteredWalkthroughs.length} walkthroughs</span>
      </div>

      {filteredWalkthroughs.length === 0 ? (
        <div className="empty-state">
          <h3>No walkthroughs found</h3>
          <p>Try searching by workflow name or source.</p>
        </div>
      ) : (
        <div className="sop-grid">
          {filteredWalkthroughs.map((sop) => (
            <div className="sop-grid-card" key={sop.id}>
              <div className="sop-preview">
                <div className="preview-window">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>

              <div className="sop-card-body">
                <div>
                  <span className="app-label">{getSopSource(sop)}</span>
                  <h3>{sop.sourceRecording}</h3>
                  <p>
                    {sop.stepsCount} steps · {sop.screenshotsCount} screenshots
                  </p>
                </div>

                <div className="sop-card-footer">
                  <span className="status published">Published</span>

                  <button
                    className="action-button"
                    onClick={() => openWalkthrough(sop)}
                  >
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Walkthroughs;