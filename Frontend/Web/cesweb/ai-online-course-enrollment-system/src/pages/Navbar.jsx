import './Auth.css';

const Navbar = ({ view = "dashboard", setView, user }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "catalog", label: "Course Catalog" },
    { id: "my-courses", label: "My Courses" },
   // { id: "admin", label: "Admin" },
  ];

  return (
    <nav className="navbar">
      {/* Logo & Menu */}
      <div className="navbar-left">
        <div className="logo">
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#0F2044" />
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#0F2044" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="logo-text">EduEnroll</span>
        </div>

        <div className="nav-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView && setView(item.id)}
              className={`nav-btn ${view === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="navbar-right">
        <div className="user-info">
          <div className="user-name">{user?.name || "Alan Pulami"}</div>
          <div className="user-id">{user?.id || "STU-2025-001"}</div>
        </div>
        <div className="user-avatar">
          {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "AP"}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;