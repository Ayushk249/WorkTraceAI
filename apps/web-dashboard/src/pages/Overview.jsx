function Overview({ recordings, sops, setActivePage }) {
  const stats = [
    {
      title: "Total Recordings",
      value: recordings.length,
    },
    {
      title: "Needs Review",
      value: sops.filter((sop) => sop.status === "Needs Review").length,
    },
    {
      title: "Published SOPs",
      value: sops.filter((sop) => sop.status === "Published").length,
    },
    {
      title: "Generating",
      value: recordings.filter((recording) => recording.sopStatus === "Generating")
        .length,
    },
  ];

  const recentRecordings = recordings.slice(0, 3);
  const recentSops = sops.slice(0, 3);

  return (
    <div>
      <div className="top-row">
        <div className="page-header">
          <h1>Overview</h1>
        </div>

        <button className="primary-button">+ New Recording</button>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="home-grid">
        <section>
          <div className="section-header">
            <h2 className="section-title">Recent Recordings</h2>

            <button
              className="view-link"
              onClick={() => setActivePage("Recordings")}
            >
              View all →
            </button>
          </div>

          <div className="card-list">
            {recentRecordings.map((recording) => (
              <div className="workflow-card" key={recording.id}>
                <div className="mini-preview">
                  <span>{recording.screenshots}</span>
                  <small>captures</small>
                </div>

                <div className="workflow-info">
                  <h3>{recording.workflowName}</h3>
                  <p>
                    {recording.source} · {recording.duration} ·{" "}
                    {recording.events} events
                  </p>
                </div>

                <span
                  className={`status ${recording.sopStatus
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {recording.sopStatus}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="section-header">
            <h2 className="section-title">Recent SOPs</h2>

            <button
              className="view-link"
              onClick={() => setActivePage("Generated SOPs")}
            >
              View all →
            </button>
          </div>

          <div className="compact-sop-list">
            {recentSops.map((sop) => (
              <div className="compact-sop-card" key={sop.id}>
                <div className="sop-icon">SOP</div>

                <div>
                  <h3>{sop.title}</h3>
                  <p>
                    {sop.stepsCount} steps · {sop.screenshotsCount} screenshots
                  </p>
                </div>

                <span
                  className={`status ${sop.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {sop.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Overview;