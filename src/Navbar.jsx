import { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Building2, LogOut, User, Menu, X, Moon, Sun, ChevronDown, Phone } from "lucide-react";
import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthPage = ["/login", "/register"].includes(location.pathname);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    setUser(stored ? JSON.parse(stored) : null);
  }, [location]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => { setMobileOpen(false); setDropdownOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate("/");
  };

  if (isAuthPage) return null;

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/faq", label: "FAQ" },
    ...(user?.role === "admin" ? [{ to: "/admin", label: "Dashboard" }, { to: "/cities", label: "Cities" }, { to: "/services", label: "Services" }, { to: "/infrastructure", label: "Infrastructure" }] : []),
    ...(user?.role === "citizen" ? [{ to: "/citizen", label: "My Portal" }, { to: "/services", label: "Services" }] : []),
  ];

  return (
    <>
      {/* Utility bar */}
      <div className="utility-bar">
        <div className="utility-bar-inner">
          <div className="utility-bar-left">
            <Phone size={12}/> Emergency Helpline: <strong>100 · 101 · 102</strong>
          </div>
          <div className="utility-bar-right">
            <span>🇮🇳 English</span>
            <span>|</span>
            <a href="#accessibility" aria-label="Accessibility">Accessibility ♿</a>
          </div>
        </div>
      </div>

      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        {/* Scroll progress bar */}
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />

        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon"><Building2 size={20}/></div>
            <span>Smart City</span>
          </Link>

          <div className={`navbar-links ${mobileOpen ? "open" : ""}`}>
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to}
                className={`navbar-link ${location.pathname === l.to ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}

            <div className="navbar-actions">
              <button className="navbar-icon-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle dark mode">
                {darkMode ? <Sun size={16}/> : <Moon size={16}/>}
              </button>

              {user ? (
                <div className="user-dropdown" ref={dropdownRef}>
                  <button className="user-dropdown-trigger" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <div className="user-avatar">{(user.fullName || user.username)[0].toUpperCase()}</div>
                    <span className="user-dropdown-name">{user.fullName || user.username}</span>
                    <ChevronDown size={14} className={dropdownOpen ? "rotated" : ""}/>
                  </button>
                  {dropdownOpen && (
                    <div className="user-dropdown-menu">
                      <div className="dropdown-header">
                        <div className="dropdown-avatar">{(user.fullName || user.username)[0].toUpperCase()}</div>
                        <div>
                          <div className="dropdown-name">{user.fullName || user.username}</div>
                          <div className="dropdown-role">{user.role === "admin" ? "Administrator" : "Citizen"}</div>
                        </div>
                      </div>
                      <div className="dropdown-divider"/>
                      <Link to={user.role === "admin" ? "/admin" : "/citizen"} className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                        <User size={14}/> Dashboard
                      </Link>
                      <button className="dropdown-item dropdown-item-danger" onClick={handleLogout}>
                        <LogOut size={14}/> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="navbar-auth-btns">
                  <Link to="/login" className="navbar-login-btn">Login</Link>
                  <Link to="/register" className="navbar-signup-btn">Sign Up</Link>
                </div>
              )}
            </div>
          </div>

          <button className="navbar-hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
