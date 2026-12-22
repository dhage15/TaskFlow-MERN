function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">T</div>
        <h2>TaskFlow</h2>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-heading">MENU</p>

        <a href="#dashboard" className="nav-link active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#tasks" className="nav-link">
          <span>☑</span>
          My Tasks
        </a>

        <a href="#completed" className="nav-link">
          <span>✓</span>
          Completed
        </a>
      </nav>

      <div className="sidebar-footer">
        <p>Stay organized.</p>
        <span>One task at a time.</span>
      </div>
    </aside>
  );
}

export default Sidebar;
