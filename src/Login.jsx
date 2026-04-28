import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle, ArrowRight, Shield, Zap, Building2 } from "lucide-react";
import "./auth.css";

function Login() {
  const [page, setPage] = useState("login");
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      setTimeout(() => setSuccessMessage(""), 5000);
    }
  }, [location.state]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    if (!username.trim() || !password.trim()) { setLoginError("Please enter both username and password"); return; }
    setIsLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "admin123") {
        localStorage.setItem("user", JSON.stringify({ username, role: "admin", loginTime: new Date() }));
        navigate("/admin");
      } else {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find((u) => u.username === username && u.password === password);
        if (user) {
          localStorage.setItem("user", JSON.stringify({ username, email: user.email, fullName: user.fullName, role: "citizen", loginTime: new Date() }));
          navigate("/citizen");
        } else {
          setLoginError("Invalid credentials. Try admin / admin123 for demo.");
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setForgotError("");
    if (!forgotEmail.trim()) { setForgotError("Please enter your email address"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) { setForgotError("Please enter a valid email address"); return; }
    setTimeout(() => {
      setForgotSuccess(true);
      setTimeout(() => { setForgotSuccess(false); setForgotEmail(""); setPage("login"); }, 3000);
    }, 1000);
  };

  return (
    <div className="sc-auth-root">
      <div className="sc-auth-panel sc-auth-left">
        <div className="sc-panel-inner">
          <Link to="/" className="sc-brand-logo">
            <div className="sc-logo-icon"><Building2 size={22} /></div>
            <span>Smart City</span>
          </Link>
          <div className="sc-hero-text">
            <h1>Your city,<br />at your fingertips.</h1>
            <p>One unified platform to access government services, report issues, and stay connected with your community.</p>
          </div>
          <div className="sc-stats-row">
            {[{ icon: <Building2 size={20} />, label: "City Services", value: "50+" }, { icon: <Zap size={20} />, label: "Active Users", value: "12K+" }, { icon: <Shield size={20} />, label: "Issues Resolved", value: "98%" }].map((s, i) => (
              <div className="sc-stat-card" key={i}>
                <div className="sc-stat-icon">{s.icon}</div>
                <div className="sc-stat-val">{s.value}</div>
                <div className="sc-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="sc-features-list">
            {["Easy access to all city services", "Real-time issue tracking & updates", "Secure verified accounts", "Direct connect with city officials"].map((f, i) => (
              <div className="sc-feature-item" key={i}>
                <div className="sc-check"><CheckCircle size={15} /></div>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="sc-panel-decor" />
      </div>

      <div className="sc-auth-panel sc-auth-right">
        <div className="sc-form-wrap">
          {page === "login" && (
            <>
              {successMessage && <div className="sc-alert sc-alert-success"><CheckCircle size={16} /><span>{successMessage}</span></div>}
              <div className="sc-form-header">
                <h2>Welcome back</h2>
                <p>Sign in to your Smart City account</p>
              </div>
              {loginError && <div className="sc-alert sc-alert-error"><AlertCircle size={16} /><span>{loginError}</span></div>}
              <form onSubmit={handleLogin} className="sc-form">
                <div className="sc-field">
                  <label>Username</label>
                  <div className={`sc-input-box ${username ? "sc-input-filled" : ""}`}>
                    <User size={17} className="sc-input-icon" />
                    <input type="text" placeholder="Enter your username" value={username} onChange={(e) => { setUsername(e.target.value); setLoginError(""); }} disabled={isLoading} autoComplete="username" />
                  </div>
                </div>
                <div className="sc-field">
                  <div className="sc-label-row">
                    <label>Password</label>
                    <button type="button" className="sc-text-link" onClick={() => setPage("forgot")}>Forgot password?</button>
                  </div>
                  <div className={`sc-input-box ${password ? "sc-input-filled" : ""}`}>
                    <Lock size={17} className="sc-input-icon" />
                    <input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => { setPassword(e.target.value); setLoginError(""); }} disabled={isLoading} autoComplete="current-password" />
                    <button type="button" className="sc-eye-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                  </div>
                </div>
                <div className="sc-demo-badge"><Shield size={13} /><span>Demo — Username: <strong>admin</strong> · Password: <strong>admin123</strong></span></div>
                <button type="submit" className="sc-btn-primary" disabled={isLoading}>
                  {isLoading ? <span className="sc-spinner" /> : <><span>Sign In</span><ArrowRight size={17} /></>}
                </button>
              </form>
              <div className="sc-divider"><span>or</span></div>
              <p className="sc-switch-text">Don't have an account?{" "}<Link to="/register" className="sc-text-link sc-text-link--bold">Create account</Link></p>
              <Link to="/" className="sc-back-link">← Back to Home</Link>
            </>
          )}
          {page === "forgot" && (
            <>
              <div className="sc-form-header">
                <h2>Reset password</h2>
                <p>Enter your email and we'll send you a reset link</p>
              </div>
              {forgotSuccess && <div className="sc-alert sc-alert-success"><CheckCircle size={16} /><span>Reset link sent to <strong>{forgotEmail}</strong>. Check your inbox!</span></div>}
              {forgotError && <div className="sc-alert sc-alert-error"><AlertCircle size={16} /><span>{forgotError}</span></div>}
              <form onSubmit={handleForgotPassword} className="sc-form">
                <div className="sc-field">
                  <label>Email Address</label>
                  <div className={`sc-input-box ${forgotEmail ? "sc-input-filled" : ""}`}>
                    <Mail size={17} className="sc-input-icon" />
                    <input type="email" placeholder="Enter your registered email" value={forgotEmail} onChange={(e) => { setForgotEmail(e.target.value); setForgotError(""); }} />
                  </div>
                </div>
                <button type="submit" className="sc-btn-primary"><span>Send Reset Link</span><ArrowRight size={17} /></button>
              </form>
              <p className="sc-switch-text">Remember your password?{" "}<button className="sc-text-link sc-text-link--bold" onClick={() => setPage("login")}>Back to Sign In</button></p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
