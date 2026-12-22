


function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>Dashboard</h1>
        <p>Manage your tasks and stay productive.</p>
      </div>

      <div className="topbar-right">
        <div className="user-profile">
          <div className="user-avatar">U</div>
          <div className="user-info">
            <h4>User</h4>
            <span>Workspace</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
