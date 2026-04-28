import "./App.css";
import { ShieldCheck, User, Building2, Zap, MapPin, Bell, ArrowRight, CheckCircle, Star, ChevronRight, Wrench, AlertCircle, TrendingUp, Activity, FileText, Phone } from "lucide-react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Login from "./Login";
import Register from "./Register";
import AdminDashboard from "./AdminDashboard";
import Cities from "./Cities";
import Services from "./Services";
import Infrastructure from "./Infrastructure";
import CitizenPortal from "./CitizenPortal";
import About from "./About";
import FAQ from "./FAQ";
import PageTransition from "./PageTransition";

function ProtectedRoute({ children, requiredRole }) {
  const stored = localStorage.getItem("user");
  if (!stored) return <Navigate to="/login" replace />;
  const user = JSON.parse(stored);
  if (requiredRole && user.role !== requiredRole)
    return <Navigate to={user.role === "admin" ? "/admin" : "/citizen"} replace />;
  return children;
}

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-inner">
        <div className="notfound-code">404</div>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="notfound-btn">← Back to Home</Link>
      </div>
    </div>
  );
}

/* ── Dashboard Preview SVG mockup ── */
function DashboardMockup() {
  return (
    <div className="dash-mockup-wrap">
      <div className="dash-mockup-browser">
        <div className="dash-mockup-bar">
          <span className="dmb-dot" style={{background:"#ef4444"}}/>
          <span className="dmb-dot" style={{background:"#f59e0b"}}/>
          <span className="dmb-dot" style={{background:"#10b981"}}/>
          <span className="dmb-url">smartcity.gov.in/citizen</span>
        </div>
        <div className="dash-mockup-body">
          {/* mini header */}
          <div className="dmb-header">
            <div className="dmb-header-left">
              <div className="dmb-avatar"/>
              <div><div className="dmb-greeting"/>
              <div className="dmb-sub-line"/></div>
            </div>
            <div className="dmb-notif-dot"/>
          </div>
          {/* mini stat cards */}
          <div className="dmb-stats">
            {[{c:"#2563eb"},{c:"#10b981"},{c:"#f59e0b"},{c:"#7c3aed"}].map((s,i)=>(
              <div key={i} className="dmb-stat-card">
                <div className="dmb-stat-icon" style={{background:s.c+"22",color:s.c}}/>
                <div className="dmb-stat-lines"><div/><div/></div>
              </div>
            ))}
          </div>
          {/* mini chart */}
          <div className="dmb-chart-card">
            <div className="dmb-chart-title"/>
            <div className="dmb-chart-bars">
              {[60,80,45,90,70,55,85].map((h,i)=>(
                <div key={i} className="dmb-bar" style={{height:`${h}%`}}/>
              ))}
            </div>
          </div>
          {/* mini report items */}
          <div className="dmb-reports">
            {[{c:"#10b981"},{c:"#f59e0b"},{c:"#2563eb"}].map((r,i)=>(
              <div key={i} className="dmb-report-item">
                <div className="dmb-report-dot" style={{background:r.c}}/>
                <div className="dmb-report-lines"><div/><div/></div>
                <div className="dmb-report-badge" style={{background:r.c+"22",color:r.c}}/>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Floating cards */}
      <div className="hero-card-float hcf-1">
        <CheckCircle size={18} color="#10b981"/>
        <div><div className="hcf-title">Issue Resolved</div><div className="hcf-sub">Pothole — Main St</div></div>
      </div>
      <div className="hero-card-float hcf-2">
        <Bell size={18} color="#2563eb"/>
        <div><div className="hcf-title">City Alert</div><div className="hcf-sub">Water supply restored</div></div>
      </div>
      <div className="hero-card-float hcf-3">
        <TrendingUp size={18} color="#f59e0b"/>
        <div><div className="hcf-title">98% Resolved</div><div className="hcf-sub">This month</div></div>
      </div>
    </div>
  );
}

function Home() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const stats = [
    { value: "50+", label: "City Services" },
    { value: "12K+", label: "Active Citizens" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support Available" },
  ];

  const features = [
    { icon: <Zap size={22}/>, title: "Real-time Updates", desc: "Instant notifications on city services, issues, and announcements directly to your device.", color: "#2563eb" },
    { icon: <MapPin size={22}/>, title: "Issue Reporting", desc: "Report potholes, streetlights, water leaks and track resolution status in real-time.", color: "#10b981" },
    { icon: <Bell size={22}/>, title: "Smart Alerts", desc: "Receive emergency alerts, weather warnings, and important city notifications instantly.", color: "#f59e0b" },
    { icon: <ShieldCheck size={22}/>, title: "Secure Platform", desc: "End-to-end encryption and verified accounts ensure your data stays private and safe.", color: "#ef4444" },
    { icon: <Wrench size={22}/>, title: "Service Management", desc: "Access all government services from water bills to licenses from a single dashboard.", color: "#7c3aed" },
    { icon: <TrendingUp size={22}/>, title: "Analytics & Insights", desc: "Data-driven insights to help the city make better decisions for residents.", color: "#06b6d4" },
  ];

  const steps = [
    { step: "01", title: "Create Account", desc: "Sign up with your name, email, and city in under 2 minutes." },
    { step: "02", title: "Access Services", desc: "Browse and use all 50+ city services from your dashboard." },
    { step: "03", title: "Report & Track", desc: "Submit issues with photos and track their resolution in real-time." },
  ];

  const testimonials = [
    { name: "Priya Sharma", city: "Hyderabad", rating: 5, text: "Reporting a pothole used to take weeks. With Smart City I submitted, tracked, and it was fixed in 3 days!" },
    { name: "Ravi Kumar", city: "Bangalore", rating: 5, text: "The platform is incredibly intuitive. All my utility bills and service requests in one place — amazing." },
    { name: "Anita Reddy", city: "Chennai", rating: 5, text: "Real-time notifications about water supply schedules have made life so much easier for our family." },
  ];

  const partners = [
    "Ministry of Urban Dev.", "Smart India Mission", "ISO 27001 Certified",
    "NASSCOM Member", "Digital India Partner", "GOI Recognised"
  ];

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg-grid"/>
        <div className="hero-bg-glow"/>
        <div className="hero-content">
          <div className="hero-badge"><Zap size={13}/><span>One Platform for All City Services</span></div>
          <h1 className="hero-title">Making Cities<br/><span className="hero-title-accent">Smarter & Safer</span></h1>
          <p className="hero-subtitle">Connect with your city like never before. Report issues, access services, and stay informed — all from one powerful platform built for modern citizens.</p>
          <div className="hero-cta-row">
            <Link to="/register" className="hero-btn-primary">Get Started Free <ArrowRight size={17}/></Link>
            <Link to="/login" className="hero-btn-secondary">Sign In</Link>
          </div>
          <div className="hero-trust">
            <div className="hero-avatars">
              {["P","R","A","M","S"].map((l,i)=>(
                <div key={i} className="hero-avatar" style={{background:["#2563eb","#10b981","#f59e0b","#ef4444","#7c3aed"][i]}}>{l}</div>
              ))}
            </div>
            <span>Trusted by <strong>12,000+</strong> citizens</span>
          </div>
        </div>
        <div className="hero-cards-visual">
          <DashboardMockup/>
        </div>
      </section>

      {/* PARTNER / TRUST BAR */}
      <section className="partner-bar">
        <div className="partner-bar-inner">
          <span className="partner-bar-label">Recognised & certified by</span>
          <div className="partner-logos">
            {partners.map((p,i)=>(
              <div key={i} className="partner-logo-item">{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar">
        <div className="stats-bar-inner">
          {stats.map((s,i)=>(
            <div className="stats-bar-item" key={i}>
              <div className="stats-bar-value">{s.value}</div>
              <div className="stats-bar-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-wrap">
          <div className="section-tag">Features</div>
          <h2 className="section-title">Everything Your City Needs</h2>
          <p className="section-sub">A complete suite of tools designed to bridge the gap between citizens and city administration.</p>
          <div className="features-grid">
            {features.map((f,i)=>(
              <div className="feature-card" key={i}>
                <div className="feature-icon" style={{background:f.color+"18",color:f.color}}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="section-wrap">
          <div className="section-tag">How It Works</div>
          <h2 className="section-title">Get Started in 3 Steps</h2>
          <p className="section-sub">Simple, fast, and free. Join thousands of citizens already using Smart City.</p>
          <div className="steps-row">
            {steps.map((s,i)=>(
              <div className="step-card" key={i}>
                <div className="step-number">{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < steps.length-1 && <ChevronRight size={24} className="step-arrow"/>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTAL CARDS */}
      <section className="portals-section">
        <div className="section-wrap" style={{paddingTop:0}}>
          <div className="section-tag">Portals</div>
          <h2 className="section-title">Choose your portal</h2>
          <p className="section-sub">Two dedicated experiences — one for citizens, one for city administrators.</p>
          <div className="portals-grid">
            <div className="portal-card portal-admin">
              <ShieldCheck size={36}/>
              <h3>Admin Portal</h3>
              <p>Full control over city operations, services, infrastructure, and citizen reports.</p>
              <Link to="/login" className="portal-card-btn">Enter Admin Portal →</Link>
            </div>
            <div className="portal-card portal-citizen">
              <User size={36}/>
              <h3>Citizen Portal</h3>
              <p>Report issues, track status, pay bills, and access all 50+ city services.</p>
              <Link to="/login" className="portal-card-btn">Enter Citizen Portal →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-wrap">
          <div className="section-tag">Testimonials</div>
          <h2 className="section-title">What Citizens Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((t,i)=>(
              <div className="testimonial-card" key={i}>
                <div className="testimonial-stars">
                  {Array(t.rating).fill(0).map((_,j)=><Star key={j} size={15} fill="#f59e0b" color="#f59e0b"/>)}
                </div>
                <p>"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-city">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2>Ready to connect with your city?</h2>
          <p>Join 12,000+ citizens already using Smart City to make their communities better.</p>
          <div className="cta-btns">
            <Link to="/register" className="cta-btn-primary">Create Free Account <ArrowRight size={18}/></Link>
            <Link to="/login" className="cta-btn-secondary">Sign In</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  useEffect(() => { document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light"); }, [darkMode]);

  return (
    <div className="app-wrapper">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
      <div className="app-content">
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/faq" element={<FAQ/>}/>
            <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard/></ProtectedRoute>}/>
            <Route path="/citizen" element={<ProtectedRoute requiredRole="citizen"><CitizenPortal/></ProtectedRoute>}/>
            <Route path="/cities" element={<ProtectedRoute><Cities/></ProtectedRoute>}/>
            <Route path="/services" element={<ProtectedRoute><Services/></ProtectedRoute>}/>
            <Route path="/infrastructure" element={<ProtectedRoute><Infrastructure/></ProtectedRoute>}/>
            <Route path="*" element={<NotFound/>}/>
          </Routes>
        </PageTransition>
      </div>
      <Footer/>
    </div>
  );
}
export default App;
