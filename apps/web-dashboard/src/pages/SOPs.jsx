import { useEffect, useState } from "react";

function SOPs({
  sops,
  updateSop,
  getSopSource,
  selectedSopId,
  clearSelectedSopId,
  onOpenWalkthrough,
}) {
  const [draftSop, setDraftSop] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const getTodayDate = () => {
    // Returns date and time for easier testing in the frontend prototype.
    const now = new Date();

    return now.toLocaleString("en-AU", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const createDraftCopy = (sop) => ({
    ...sop,
    steps: sop.steps.map((step) => ({ ...step })),
  });

  useEffect(() => {
    if (selectedSopId) {
      const sopToOpen = sops.find((sop) => sop.id === selectedSopId);

      if (sopToOpen) {
        if (sopToOpen.status === "Published") {
          onOpenWalkthrough(sopToOpen.id);
        } else {
          setDraftSop(createDraftCopy(sopToOpen));
          setSaveMessage("");
        }
      }

      clearSelectedSopId?.();
    }
  }, [selectedSopId, clearSelectedSopId, sops, onOpenWalkthrough]);

  const closeDetail = () => {
    setDraftSop(null);
    setSaveMessage("");
  };

  const handleWorkflowNameChange = (value) => {
    setDraftSop({
      ...draftSop,
      sourceRecording: value,
      title: value,
    });

    setSaveMessage("");
  };

  const handleStepChange = (stepNumber, field, value) => {
    const updatedSteps = draftSop.steps.map((step) =>
      step.step === stepNumber ? { ...step, [field]: value } : step
    );

    setDraftSop({
      ...draftSop,
      steps: updatedSteps,
    });

    setSaveMessage("");
  };

  const handleScreenshotIssueToggle = (stepNumber) => {
    const updatedSteps = draftSop.steps.map((step) =>
      step.step === stepNumber
        ? { ...step, screenshotIssue: !step.screenshotIssue }
        : step
    );

    setDraftSop({
      ...draftSop,
      steps: updatedSteps,
    });

    setSaveMessage("");
  };

  const handleReviewerNotesChange = (value) => {
    setDraftSop({
      ...draftSop,
      reviewerNotes: value,
    });

    setSaveMessage("");
  };

  const saveDraft = () => {
    const savedDraft = {
      ...draftSop,
      status: "Needs Review",
      updatedAt: getTodayDate(),
    };

    updateSop(savedDraft);
    setDraftSop(createDraftCopy(savedDraft));
    setSaveMessage("Draft saved locally.");
  };

  const approveSop = () => {
    const approvedSop = {
      ...draftSop,
      status: "Approved",
      updatedAt: getTodayDate(),
    };

    updateSop(approvedSop);
    setDraftSop(createDraftCopy(approvedSop));
    setSaveMessage("");
  };

  const editAsDraft = () => {
    const draftRevision = {
      ...draftSop,
      status: "Needs Review",
      updatedAt: getTodayDate(),
    };

    updateSop(draftRevision);
    setDraftSop(createDraftCopy(draftRevision));
    setSaveMessage("Draft revision created locally.");
  };

  const publishSop = () => {
    const publishedSop = {
      ...draftSop,
      status: "Published",
      updatedAt: getTodayDate(),
    };

    updateSop(publishedSop);
    setSaveMessage("");
    setDraftSop(null);
    onOpenWalkthrough(publishedSop.id);
  };

  const filteredSops = sops.filter((sop) => {
    const searchValue = searchText.toLowerCase();

    const workflowName = sop.sourceRecording || "";
    const title = sop.title || "";
    const source = getSopSource(sop);
    const status = sop.status || "";

    return (
      workflowName.toLowerCase().includes(searchValue) ||
      title.toLowerCase().includes(searchValue) ||
      source.toLowerCase().includes(searchValue) ||
      status.toLowerCase().includes(searchValue)
    );
  });

  if (draftSop) {
    const isApproved = draftSop.status === "Approved";
    const isEditable = draftSop.status === "Needs Review";

    return (
      <div>
        <button className="back-button" onClick={closeDetail}>
          ← Back to all SOPs
        </button>

        <div className="sop-detail-header">
          <div>
            <h1>{isApproved ? "Approved SOP" : "SOP Review"}</h1>
            <p>
              {draftSop.sourceRecording} · Updated {draftSop.updatedAt}
            </p>
          </div>

          <span
            className={`status ${draftSop.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {draftSop.status}
          </span>
        </div>

        {isApproved && (
          <div className="review-banner approved">
            <p>Ready to publish as a walkthrough.</p>
          </div>
        )}

        {saveMessage && <div className="save-message">{saveMessage}</div>}

        <div className="sop-actions">
          {isApproved ? (
            <>
              <button className="primary-button" onClick={editAsDraft}>
                Edit as Draft
              </button>

              <button className="action-button" onClick={publishSop}>
                Publish
              </button>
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

          <div className="reviewer-notes">
            <label className="field-label">Workflow Name</label>
            <input
              className="review-input"
              value={draftSop.sourceRecording}
              disabled={!isEditable}
              onChange={(event) => handleWorkflowNameChange(event.target.value)}
            />

            <p className="muted-text">
              This name will be used across Recordings, Generated SOPs, and
              Walkthroughs after saving.
            </p>
          </div>

          {draftSop.steps.map((item) => (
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
                  disabled={!isEditable}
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
                  disabled={!isEditable}
                  onChange={(event) =>
                    handleStepChange(item.step, "title", event.target.value)
                  }
                />

                <label className="field-label">Description</label>
                <textarea
                  className="review-textarea"
                  value={item.description}
                  disabled={!isEditable}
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
              value={draftSop.reviewerNotes}
              disabled={!isEditable}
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
          <p>Try searching by workflow name, platform, or status.</p>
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
                  <h3>{sop.sourceRecording}</h3>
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
                      if (sop.status === "Published") {
                        onOpenWalkthrough(sop.id);
                      } else {
                        setDraftSop(createDraftCopy(sop));
                        setSaveMessage("");
                      }
                    }}
                  >
                    {sop.status === "Published"
                      ? "Open Walkthrough"
                      : sop.status === "Approved"
                      ? "View SOP"
                      : "Review SOP"}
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