
import { useState } from "react";

function Sidebar({ activePage, onPageChange, darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "My Subjects", icon: "📚" },
    { name: "Study Tasks", icon: "📝" },
    { name: "Schedule", icon: "📅" },
    { name: "Progress", icon: "📊" }
  ];

  const handlePageChange = (page) => {
    onPageChange(page);
    setMenuOpen(false);
  };

  return (
    <aside className="sidebar">

      <div className="mobile-topbar">
        <div className="sidebar-logo">
          <span>📖</span>
          <h2>Study Planner</h2>
        </div>

        <div className="mobile-controls">

          <button
            className="hamburger-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open navigation menu"
          >
            ☰
          </button>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => handlePageChange(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>
      )}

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
