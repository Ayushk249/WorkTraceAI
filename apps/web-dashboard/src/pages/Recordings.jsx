import { useState } from "react";
import { recordings as initialRecordings } from "../data/mockData";

function Recordings({ onOpenSop }) {
  const [recordingList, setRecordingList] = useState(initialRecordings);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const canOpenSop = (recording) =>
    recording.sopStatus === "Needs Review" || recording.sopStatus === "Approved";

  const retryGeneration = (recordingId) => {
    setRecordingList((currentRecordings) =>
      currentRecordings.map((recording) =>
        recording.id === recordingId
          ? { ...recording, sopStatus: "Generating" }
          : recording
      )
    );
  };

  const filteredRecordings = recordingList
    .filter((recording) => {
      const keyword = searchTerm.toLowerCase();

      return (
        recording.workflowName.toLowerCase().includes(keyword) ||
        recording.sopStatus.toLowerCase().includes(keyword) ||
        recording.recordingStatus.toLowerCase().includes(keyword)
      );
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      if (sortOrder === "newest") {
        return dateB - dateA;
      }

      return dateA - dateB;
    });

  return (
    <div>
      <div className="page-header">
        <h1>Recordings</h1>
        <p>Recorded workflows.</p>
      </div>

      <div className="list-controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search recordings..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <div className="sort-tabs">
          <button
            className={sortOrder === "newest" ? "sort-tab active" : "sort-tab"}
            onClick={() => setSortOrder("newest")}
          >
            Newest first
          </button>

          <button
            className={sortOrder === "oldest" ? "sort-tab active" : "sort-tab"}
            onClick={() => setSortOrder("oldest")}
          >
            Oldest first
          </button>
        </div>
      </div>

      <div className="table-card recordings-card">
        <div className="table-row table-head recordings-table">
          <span>Workflow</span>
          <span>Duration</span>
          <span>Events</span>
          <span>Screenshots</span>
          <span>SOP Status</span>
          <span>Action</span>
        </div>

        {filteredRecordings.length === 0 ? (
          <div className="empty-table-message">
           <strong>No recordings found</strong>
           <p>Try searching by workflow name or status.</p>
          </div>
        ) : (
          filteredRecordings.map((recording) => (
            <div className="table-row recordings-table" key={recording.id}>
              <div>
                <strong>{recording.workflowName}</strong>
                <p className="muted-text">
                    {recording.date} · {recording.source}
                </p>
             </div>

              <span>{recording.duration}</span>
              <span>{recording.events}</span>
              <span>{recording.screenshots}</span>

              <span
                className={`status ${recording.sopStatus
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {recording.sopStatus}
              </span>

              {canOpenSop(recording) ? (
                <button
                  className="action-button"
                  onClick={() => onOpenSop(recording.sopId)}
                >
                  {recording.sopStatus === "Approved" ? "View SOP" : "Review SOP"}
                </button>
              ) : recording.sopStatus === "Failed" ? (
                <button
                  className="action-button"
                  onClick={() => retryGeneration(recording.id)}
                >
                  Retry
                </button>
              ) : (
                <button className="action-button disabled-button" disabled>
                  Generating...
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Recordings;