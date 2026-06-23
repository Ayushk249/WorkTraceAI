import { useEffect, useState } from "react";
import { generatedSops, recordings } from "../data/mockData";

function SOPs({ selectedSopId, clearSelectedSopId }) {
  const [sops, setSops] = useState(generatedSops);
  const [selectedSop, setSelectedSop] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const getLinkedRecording = (sop) =>
    recordings.find((recording) => recording.id === sop.recordingId);

  const getSopSource = (sop) => {
    const linkedRecording = getLinkedRecording(sop);
    return linkedRecording?.source || "Unknown Source";
  };

  useEffect(() => {
    if (selectedSopId) {
      const sopToOpen = sops.find((sop) => sop.id === selectedSopId);

      if (sopToOpen) {
        setSelectedSop(sopToOpen);
      }

      clearSelectedSopId?.();
    }
  }, [selectedSopId, clearSelectedSopId, sops]);

  const updateSelectedSop = (updatedSop) => {
    setSelectedSop(updatedSop);

    setSops((currentSops) =>
      currentSops.map((sop) => (sop.id === updatedSop.id ? updatedSop : sop))
    );
  };

  const handleStepChange = (stepNumber, field, value) => {
    const updatedSteps = selectedSop.steps.map((step) =>
      step.step === stepNumber ? { ...step, [field]: value } : step
    );

    updateSelectedSop({
      ...selectedSop,
      steps: updatedSteps,
      updatedAt: "2026-06-23",
    });

    setSaveMessage("");
  };

  const handleScreenshotIssueToggle = (stepNumber) => {
    const updatedSteps = selectedSop.steps.map((step) =>
      step.step === stepNumber
        ? { ...step, screenshotIssue: !step.screenshotIssue }
        : step
    );

    updateSelectedSop({
      ...selectedSop,
      steps: updatedSteps,
      updatedAt: "2026-06-23",
    });

    setSaveMessage("");
  };

  const handleReviewerNotesChange = (value) => {
    updateSelectedSop({
      ...selectedSop,
      reviewerNotes: value,
      updatedAt: "2026-06-23",
    });

    setSaveMessage("");
  };

  const saveDraft = () => {
    updateSelectedSop({
      ...selectedSop,
      status: "Needs Review",
      updatedAt: "2026-06-23",
    });

    setSaveMessage("Draft saved.");
  };

  const approveSop = () => {
    updateSelectedSop({
      ...selectedSop,
      status: "Approved",
      updatedAt: "2026-06-23",
    });

    setSaveMessage("");
  };

  const createNewRevision = () => {
    updateSelectedSop({
      ...selectedSop,
      status: "Needs Review",
      updatedAt: "2026-06-23",
    });

    setSaveMessage("New revision created.");
  };

  const filteredSops = sops.filter((sop) => {
    const searchValue = searchText.toLowerCase();

    const title = sop.title || "";
    const sourceRecording = sop.sourceRecording || "";
    const source = getSopSource(sop);
    const status = sop.status || "";

    return (
      title.toLowerCase().includes(searchValue) ||
      sourceRecording.toLowerCase().includes(searchValue) ||
      source.toLowerCase().includes(searchValue) ||
      status.toLowerCase().includes(searchValue)
    );
  });

  if (selectedSop) {
    const isApproved = selectedSop.status === "Approved";

    return (
      <div>
        <button className="back-button" onClick={() => setSelectedSop(null)}>
          ← Back to all SOPs
        </button>

        <div className="sop-detail-header">
          <div>
            <h1>{isApproved ? "Approved SOP" : "SOP Review"}</h1>
            <p>
              {selectedSop.title} · Updated {selectedSop.updatedAt}
            </p>
          </div>

          <span
            className={`status ${selectedSop.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {selectedSop.status}
          </span>
        </div>

        {isApproved && (
          <div className="review-banner approved">
            <p>Ready for onboarding use.</p>
          </div>
        )}

        {saveMessage && <div className="save-message">{saveMessage}</div>}

        <div className="sop-actions">
          {isApproved ? (
            <>
              <button className="primary-button" onClick={createNewRevision}>
                Create New Revision
              </button>

              <button className="action-button">Export SOP</button>
            </>
          ) : (
            <>
              <button className="primary-button" onClick={saveDraft}>
                Save Draft
              </button>

              <button className="action-button" onClick={approveSop}>
                Approve SOP
              </button>
            </>
          )}
        </div>

        <div className="sop-card">
          <h2>{isApproved ? "Approved Content" : "Review and Edit SOP"}</h2>

          {selectedSop.steps.map((item) => (
            <div className="sop-step review-step" key={item.step}>
              <div>
                <div className="screenshot-placeholder">{item.screenshot}</div>

                <p className="muted-text">Captured at {item.timestamp}</p>

                <button
                  className={
                    item.screenshotIssue
                      ? "screenshot-issue-button active"
                      : "screenshot-issue-button"
                  }
                  onClick={() => handleScreenshotIssueToggle(item.step)}
                  disabled={isApproved}
                >
                  {item.screenshotIssue
                    ? "Screenshot issue flagged"
                    : "Flag screenshot issue"}
                </button>
              </div>

              <div>
                <span className="step-label">Step {item.step}</span>

                <label className="field-label">Step title</label>
                <input
                  className="review-input"
                  value={item.title}
                  disabled={isApproved}
                  onChange={(event) =>
                    handleStepChange(item.step, "title", event.target.value)
                  }
                />

                <label className="field-label">Description</label>
                <textarea
                  className="review-textarea"
                  value={item.description}
                  disabled={isApproved}
                  onChange={(event) =>
                    handleStepChange(
                      item.step,
                      "description",
                      event.target.value
                    )
                  }
                />

                <details className="original-draft">
                  <summary>View original draft</summary>

                  <div>
                    <strong>{item.originalTitle}</strong>
                    <p>{item.originalDescription}</p>
                  </div>
                </details>
              </div>
            </div>
          ))}

          <div className="reviewer-notes">
            <label className="field-label">Reviewer Notes</label>
            <textarea
              className="review-textarea notes"
              placeholder="Add review notes or approval comments..."
              value={selectedSop.reviewerNotes}
              disabled={isApproved}
              onChange={(event) => handleReviewerNotesChange(event.target.value)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Generated SOPs</h1>
        <p>Review and manage SOPs.</p>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search SOPs..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <span>{filteredSops.length} SOPs</span>
      </div>

      {filteredSops.length === 0 ? (
        <div className="empty-state">
          <h3>No SOPs found</h3>
          <p>Try searching by workflow name, source, or status.</p>
        </div>
      ) : (
        <div className="sop-grid">
          {filteredSops.map((sop) => (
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
                  <h3>{sop.title}</h3>
                  <p>
                    {sop.stepsCount} steps · {sop.screenshotsCount} screenshots
                  </p>
                </div>

                <div className="sop-card-footer">
                  <span
                    className={`status ${sop.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {sop.status}
                  </span>

                  <button
                    className="action-button"
                    onClick={() => {
                      setSelectedSop(sop);
                      setSaveMessage("");
                    }}
                  >
                    {sop.status === "Approved" ? "View SOP" : "Review SOP"}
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

export default SOPs;