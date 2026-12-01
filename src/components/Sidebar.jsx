
function Sidebar({ activePage, onPageChange }) {
  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "My Subjects", icon: "📚" },
    { name: "Study Tasks", icon: "📝" },
    { name: "Schedule", icon: "📅" },
    { name: "Progress", icon: "📊" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>📖</span>
        <h2>Study Planner</h2>
      </div>

      <p className="menu-heading">MENU</p>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`menu-item ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => onPageChange(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>🎯 Stay focused!</p>
        <small>Small steps make big progress.</small>
      </div>
    </aside>
  );
}

export default Sidebar;
