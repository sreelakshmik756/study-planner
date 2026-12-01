
function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <header className="header">
      <div className="header-left">
        <h1>Dashboard</h1>
        <p>Welcome back! Ready to study today?</p>
      </div>

      <div className="header-right">
        <div className="header-date">
          <span>📅</span>
          <span>{today}</span>
        </div>

        <div className="profile">
          <div className="profile-avatar">S</div>
          <div>
            <h4>Sreelakshmi</h4>
            <small>Keep learning!</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
