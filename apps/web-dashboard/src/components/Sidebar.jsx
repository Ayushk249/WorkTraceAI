function Sidebar({ activePage, setActivePage }) {
  const menuItems = ["Overview", "Recordings", "Generated SOPs", "Walkthroughs"];

  return (
    <aside className="sidebar">
      <div className="logo">
        WorkTrace
        <span>Workflow Intelligence</span>
      </div>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={activePage === item ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;