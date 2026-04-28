import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, CheckCircle, AlertCircle, ArrowRight, Building2, Shield } from "lucide-react";
import "./auth.css";

function Register() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", username: "", password: "", confirmPassword: "", phone: "", city: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const pwStrength = (pw) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };
  const strength = pwStrength(formData.password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"][strength] || "";
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"][strength] || "";

  const validateForm = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email address";
    if (!formData.username.trim()) e.username = "Username is required";
    else if (formData.username.length < 3) e.username = "Username must be at least 3 characters";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 6) e.password = "Password must be at least 6 characters";
    if (!formData.confirmPassword) e.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword) e.confirmPassword = "Passwords do not match";
    if (!formData.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10,}$/.test(formData.phone.replace(/[^\d]/g, ""))) e.phone = "Enter a valid phone number";
    if (!formData.city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        if (users.some((u) => u.username === formData.username)) {
          setErrors({ submit: "Username already exists. Please choose another." });
          setIsLoading(false);
          return;
        }
        users.push({ id: Date.now(), fullName: formData.fullName, email: formData.email, username: formData.username, password: formData.password, phone: formData.phone, city: formData.city, createdAt: new Date().toISOString(), role: "citizen" });
        localStorage.setItem("users", JSON.stringify(users));
        setSuccess(true);
        setTimeout(() => navigate("/login", { state: { message: "Registration successful! Please login." } }), 2500);
      } catch {
        setErrors({ submit: "Registration failed. Please try again." });
      }
      setIsLoading(false);
    }, 1200);
  };

  const fields = [
    { name: "fullName", label: "Full Name", placeholder: "Enter your full name", type: "text", icon: <User size={17} />, half: true },
    { name: "email", label: "Email Address", placeholder: "Enter your email", type: "email", icon: <Mail size={17} />, half: true },
    { name: "username", label: "Username", placeholder: "Choose a unique username", type: "text", icon: <User size={17} />, half: false },
    { name: "phone", label: "Phone Number", placeholder: "Enter your phone number", type: "tel", icon: <Phone size={17} />, half: true },
    { name: "city", label: "City", placeholder: "Enter your city", type: "text", icon: <MapPin size={17} />, half: true },
  ];

  return (
    <div className="sc-auth-root">
      <div className="sc-auth-panel sc-auth-left">
        <div className="sc-panel-inner">
          <Link to="/" className="sc-brand-logo">
            <div className="sc-logo-icon"><Building2 size={22} /></div>
            <span>Smart City</span>
          </Link>
          <div className="sc-hero-text">
            <h1>Join your<br />community today.</h1>
            <p>Create your account and get instant access to all city services, issue reporting, and community features.</p>
          </div>
          <div className="sc-register-perks">
            {[
              { icon: <Shield size={18} />, title: "Secure & Verified", desc: "Your data is encrypted and protected" },
              { icon: <Building2 size={18} />, title: "50+ City Services", desc: "Access everything in one place" },
              { icon: <MapPin size={18} />, title: "Stay Connected", desc: "Get real-time updates from your city" },
            ].map((p, i) => (
              <div className="sc-perk-card" key={i}>
                <div className="sc-perk-icon">{p.icon}</div>
                <div>
                  <div className="sc-perk-title">{p.title}</div>
                  <div className="sc-perk-desc">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sc-panel-decor" />
      </div>

      <div className="sc-auth-panel sc-auth-right">
        <div className="sc-form-wrap sc-form-wrap--wide">
          {success ? (
            <div className="sc-success-screen">
              <div className="sc-success-icon"><CheckCircle size={48} /></div>
              <h2>Account Created!</h2>
              <p>Your Smart City account has been set up successfully. Redirecting you to sign in…</p>
              <div className="sc-success-bar"><div className="sc-success-bar-fill" /></div>
            </div>
          ) : (
            <>
              <div className="sc-form-header">
                <h2>Create your account</h2>
                <p>Join thousands of citizens on Smart City</p>
              </div>

              {errors.submit && <div className="sc-alert sc-alert-error"><AlertCircle size={16} /><span>{errors.submit}</span></div>}

              <form onSubmit={handleSubmit} className="sc-form">
                <div className="sc-form-grid">
                  {fields.slice(0, 2).map(f => (
                    <div className={`sc-field ${f.half ? "sc-field--half" : ""}`} key={f.name}>
                      <label>{f.label}</label>
                      <div className={`sc-input-box ${errors[f.name] ? "sc-input-error" : ""} ${formData[f.name] ? "sc-input-filled" : ""}`}>
                        <span className="sc-input-icon">{f.icon}</span>
                        <input type={f.type} name={f.name} placeholder={f.placeholder} value={formData[f.name]} onChange={handleChange} />
                      </div>
                      {errors[f.name] && <span className="sc-field-error"><AlertCircle size={12} />{errors[f.name]}</span>}
                    </div>
                  ))}
                </div>

                <div className="sc-field">
                  <label>Username</label>
                  <div className={`sc-input-box ${errors.username ? "sc-input-error" : ""} ${formData.username ? "sc-input-filled" : ""}`}>
                    <span className="sc-input-icon"><User size={17} /></span>
                    <input type="text" name="username" placeholder="Choose a unique username" value={formData.username} onChange={handleChange} />
                    {formData.username.length >= 3 && !errors.username && <CheckCircle size={16} className="sc-input-valid" />}
                  </div>
                  {errors.username && <span className="sc-field-error"><AlertCircle size={12} />{errors.username}</span>}
                </div>

                <div className="sc-form-grid">
                  <div className="sc-field sc-field--half">
                    <label>Password</label>
                    <div className={`sc-input-box ${errors.password ? "sc-input-error" : ""} ${formData.password ? "sc-input-filled" : ""}`}>
                      <span className="sc-input-icon"><Lock size={17} /></span>
                      <input type={showPassword ? "text" : "password"} name="password" placeholder="Create a strong password" value={formData.password} onChange={handleChange} autoComplete="new-password" />
                      <button type="button" className="sc-eye-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                    </div>
                    {formData.password && (
                      <div className="sc-pw-strength">
                        <div className="sc-pw-bars">
                          {[1,2,3,4,5].map(n => <div key={n} className="sc-pw-bar" style={{ background: n <= strength ? strengthColor : "#e5e7eb" }} />)}
                        </div>
                        <span style={{ color: strengthColor }}>{strengthLabel}</span>
                      </div>
                    )}
                    {errors.password && <span className="sc-field-error"><AlertCircle size={12} />{errors.password}</span>}
                  </div>

                  <div className="sc-field sc-field--half">
                    <label>Confirm Password</label>
                    <div className={`sc-input-box ${errors.confirmPassword ? "sc-input-error" : ""} ${formData.confirmPassword ? "sc-input-filled" : ""}`}>
                      <span className="sc-input-icon"><Lock size={17} /></span>
                      <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password" />
                      <button type="button" className="sc-eye-btn" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                    </div>
                    {formData.confirmPassword && formData.password === formData.confirmPassword && <span className="sc-field-match"><CheckCircle size={13} /> Passwords match</span>}
                    {errors.confirmPassword && <span className="sc-field-error"><AlertCircle size={12} />{errors.confirmPassword}</span>}
                  </div>
                </div>

                <div className="sc-form-grid">
                  {fields.slice(3).map(f => (
                    <div className="sc-field sc-field--half" key={f.name}>
                      <label>{f.label}</label>
                      <div className={`sc-input-box ${errors[f.name] ? "sc-input-error" : ""} ${formData[f.name] ? "sc-input-filled" : ""}`}>
                        <span className="sc-input-icon">{f.icon}</span>
                        <input type={f.type} name={f.name} placeholder={f.placeholder} value={formData[f.name]} onChange={handleChange} />
                      </div>
                      {errors[f.name] && <span className="sc-field-error"><AlertCircle size={12} />{errors[f.name]}</span>}
                    </div>
                  ))}
                </div>

                <button type="submit" className="sc-btn-primary" disabled={isLoading}>
                  {isLoading ? <span className="sc-spinner" /> : <><span>Create Account</span><ArrowRight size={17} /></>}
                </button>
              </form>

              <div className="sc-divider"><span>or</span></div>
              <p className="sc-switch-text">Already have an account?{" "}<Link to="/login" className="sc-text-link sc-text-link--bold">Sign in</Link></p>
              <Link to="/" className="sc-back-link">← Back to Home</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;
