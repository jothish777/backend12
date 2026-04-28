import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AlertCircle, MessageSquare, Home, Phone, CheckCircle, LogOut, Sun, Droplets, Zap, Trash2, LayoutDashboard, FileText, ArrowRight, Bell, MapPin, Shield, Wrench, Building2, Upload, X, Sparkles } from "lucide-react";
import "./App.css";

/* ── Confetti ── */
function Confetti({ active }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const pieces = Array.from({length: 120}, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      r: 4 + Math.random() * 6,
      color: ["#2563eb","#10b981","#f59e0b","#ef4444","#7c3aed","#06b6d4"][Math.floor(Math.random()*6)],
      vx: (Math.random()-0.5)*4,
      vy: 3 + Math.random()*4,
      rot: Math.random()*360,
      vrot: (Math.random()-0.5)*6,
      alpha: 1,
    }));
    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      let alive = false;
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vrot; p.alpha -= 0.012;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot * Math.PI/180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
          ctx.restore();
        }
      });
      if (alive) animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [active]);
  if (!active) return null;
  return <canvas ref={canvasRef} className="confetti-canvas"/>;
}

/* ── Toast ── */
function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type==="success" && <CheckCircle size={15}/>}
          {t.type==="error"   && <AlertCircle size={15}/>}
          {t.type==="info"    && <Bell size={15}/>}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Skeleton ── */
function SkeletonCards() {
  return (
    <div className="citizen-dash-grid">
      {[1,2,3,4].map(i=><div key={i} className="skeleton-card" style={{height:90}}/>)}
    </div>
  );
}

export default function CitizenPortal() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [toasts, setToasts] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [citizenName, setCitizenName] = useState("");
  const [email, setEmail] = useState("");
  const [issueType, setIssueType] = useState("general");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);
  const fileRef = useRef(null);
  const [myReports, setMyReports] = useState([
    { id:"#48291", type:"Pothole", desc:"Large pothole near bus stop, Main Street", status:"resolved",    time:"3 days ago" },
    { id:"#48105", type:"Street Light", desc:"Street light out near Park Avenue",   status:"in-progress", time:"5 days ago" },
    { id:"#47903", type:"Water Supply", desc:"No water supply since morning",       status:"submitted",   time:"1 week ago" },
  ]);

  const addToast = (message, type="success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  };

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { navigate("/login"); return; }
    const u = JSON.parse(stored);
    setUser(u);
    setCitizenName(u.fullName || u.username || "");
    setEmail(u.email || "");
    setTimeout(() => setLoading(false), 800);
  }, [navigate]);

  const handleLogout = () => { localStorage.removeItem("user"); navigate("/"); };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f && f.size > 5 * 1024 * 1024) { addToast("File must be under 5MB", "error"); return; }
    setAttachedFile(f || null);
  };

  const handleSubmitIssue = (e) => {
    e.preventDefault();
    setFormError("");
    if (!citizenName.trim() || !email.trim() || !description.trim()) { setFormError("Please fill in all required fields."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFormError("Please enter a valid email address."); return; }
    setIsSubmitting(true);
    setTimeout(() => {
      const id = `#${Math.floor(10000 + Math.random() * 90000)}`;
      setMyReports(prev => [{ id, type: issueType.charAt(0).toUpperCase() + issueType.slice(1), desc: description, status:"submitted", time:"Just now" }, ...prev]);
      setDescription(""); setLocation(""); setIssueType("general"); setAttachedFile(null);
      setIsSubmitting(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
      addToast(`Issue reported! Ticket ${id}`, "success");
      setActiveTab("reports");
    }, 1400);
  };

  const statusConfig = {
    submitted:    { color:"#2563eb", bg:"rgba(37,99,235,0.1)",  label:"Submitted"    },
    "in-progress":{ color:"#f59e0b", bg:"rgba(245,158,11,0.1)", label:"In Progress"  },
    resolved:     { color:"#10b981", bg:"rgba(16,185,129,0.1)", label:"Resolved"     },
  };

  const quickActions = [
    { label:"Report Issue", icon:<AlertCircle size={20}/>, color:"#ef4444", bg:"rgba(239,68,68,0.1)", tab:"report" },
    { label:"View Reports", icon:<FileText size={20}/>,    color:"#2563eb", bg:"rgba(37,99,235,0.1)", tab:"reports" },
    { label:"City Services", icon:<Wrench size={20}/>,    color:"#7c3aed", bg:"rgba(124,58,237,0.1)", tab:"services" },
    { label:"Emergency",    icon:<Phone size={20}/>,       color:"#ef4444", bg:"rgba(239,68,68,0.08)", link:"tel:100" },
  ];

  const infoCards = [
    { icon:<Sun size={17}/>,    color:"#f59e0b", bg:"rgba(245,158,11,0.1)", title:"Weather",          body:"28°C · Sunny · Humidity 60%" },
    { icon:<Droplets size={17}/>,color:"#06b6d4",bg:"rgba(6,182,212,0.1)",  title:"Water Supply",     body:"Normal — All zones active"    },
    { icon:<Zap size={17}/>,    color:"#2563eb", bg:"rgba(37,99,235,0.1)",  title:"Power Status",     body:"All zones operational"         },
    { icon:<Trash2 size={17}/>, color:"#10b981", bg:"rgba(16,185,129,0.1)", title:"Waste Collection", body:"Next pickup: Tomorrow 7 AM"   },
    { icon:<Phone size={17}/>,  color:"#ef4444", bg:"rgba(239,68,68,0.1)",  title:"Emergency Lines",  body:"Police 100 · Fire 101 · Ambulance 102" },
    { icon:<Shield size={17}/>, color:"#7c3aed", bg:"rgba(124,58,237,0.1)", title:"Safety Index",     body:"City safety level: Green ✓"    },
  ];

  if (!user) return null;

  return (
    <div className="citizen-portal">
      <Confetti active={showConfetti}/>
      <Toast toasts={toasts}/>

      <div className="citizen-header">
        <div className="citizen-header-inner">
          <div className="citizen-welcome">
            <h1>Hello, {user.fullName || user.username} 👋</h1>
            <p>Welcome to your Smart City citizen dashboard</p>
          </div>
          <div className="citizen-header-actions">
            <Link to="/" className="citizen-btn-outline"><Home size={14}/> Home</Link>
            <button className="citizen-btn-outline" onClick={handleLogout}><LogOut size={14}/> Sign Out</button>
          </div>
        </div>
      </div>

      <div className="citizen-content">
        {/* Tabs */}
        <div className="citizen-tabs">
          {[
            { id:"dashboard", icon:<LayoutDashboard size={14}/>, label:"Dashboard"     },
            { id:"report",    icon:<AlertCircle size={14}/>,     label:"Report Issue"  },
            { id:"reports",   icon:<FileText size={14}/>,        label:"My Reports"    },
            { id:"services",  icon:<Zap size={14}/>,             label:"Services"      },
          ].map(tab=>(
            <button key={tab.id} className={`citizen-tab ${activeTab===tab.id?"active":""}`} onClick={()=>setActiveTab(tab.id)}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* DASHBOARD TAB */}
        {activeTab==="dashboard" && (
          <>
            {loading ? <SkeletonCards/> : (
              <div className="citizen-dash-grid">
                {[
                  { label:"My Reports",  value:myReports.length, icon:<FileText size={18}/>,    color:"#2563eb", bg:"rgba(37,99,235,0.1)"  },
                  { label:"Resolved",    value:myReports.filter(r=>r.status==="resolved").length, icon:<CheckCircle size={18}/>, color:"#10b981", bg:"rgba(16,185,129,0.1)" },
                  { label:"In Progress", value:myReports.filter(r=>r.status==="in-progress").length, icon:<AlertCircle size={18}/>, color:"#f59e0b", bg:"rgba(245,158,11,0.1)" },
                  { label:"Notifications", value:3, icon:<Bell size={18}/>,   color:"#7c3aed", bg:"rgba(124,58,237,0.1)" },
                ].map((s,i)=>(
                  <div key={i} className="citizen-stat-card">
                    <div className="csc-icon" style={{background:s.bg,color:s.color}}>{s.icon}</div>
                    <div><div className="csc-label">{s.label}</div><div className="csc-value">{s.value}</div></div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Actions */}
            <div className="quick-actions-section">
              <h2 className="quick-actions-title"><Sparkles size={18}/> Quick Actions</h2>
              <div className="quick-actions-grid">
                {quickActions.map((a,i)=>(
                  a.link
                    ? <a key={i} href={a.link} className="quick-action-card">
                        <div className="qa-icon" style={{background:a.bg,color:a.color}}>{a.icon}</div>
                        <span>{a.label}</span>
                      </a>
                    : <button key={i} className="quick-action-card" onClick={()=>setActiveTab(a.tab)}>
                        <div className="qa-icon" style={{background:a.bg,color:a.color}}>{a.icon}</div>
                        <span>{a.label}</span>
                      </button>
                ))}
              </div>
            </div>

            <div className="citizen-info-grid">
              {infoCards.map((c,i)=>(
                <div key={i} className="citizen-info-card">
                  <div className="cic-header">
                    <div className="cic-icon" style={{background:c.bg,color:c.color}}>{c.icon}</div>
                    <div className="cic-title">{c.title}</div>
                  </div>
                  <div className="cic-body">{c.body}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* REPORT TAB */}
        {activeTab==="report" && (
          <div className="issue-form-card">
            <h2><AlertCircle size={20} color="#2563eb"/> Report an Issue</h2>
            {formError && (
              <div style={{display:"flex",alignItems:"center",gap:9,padding:"12px 16px",borderRadius:10,fontSize:13.5,background:"rgba(254,242,242,0.9)",border:"1.5px solid #fca5a5",color:"#991b1b",marginBottom:20}}>
                <AlertCircle size={15}/> {formError}
              </div>
            )}
            <form onSubmit={handleSubmitIssue}>
              <div className="issue-form-grid">
                <div className="issue-field"><label>Your Name *</label><input type="text" placeholder="Full name" value={citizenName} onChange={e=>setCitizenName(e.target.value)}/></div>
                <div className="issue-field"><label>Email Address *</label><input type="email" placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
              </div>
              <div className="issue-form-grid" style={{marginBottom:16}}>
                <div className="issue-field">
                  <label>Issue Type</label>
                  <select value={issueType} onChange={e=>setIssueType(e.target.value)}>
                    <option value="general">General</option>
                    <option value="pothole">Pothole / Road Damage</option>
                    <option value="streetlight">Street Light</option>
                    <option value="water">Water Supply</option>
                    <option value="garbage">Garbage Collection</option>
                    <option value="pollution">Pollution</option>
                    <option value="safety">Safety Issue</option>
                  </select>
                </div>
                <div className="issue-field"><label>Location</label><input type="text" placeholder="Street name, area..." value={location} onChange={e=>setLocation(e.target.value)}/></div>
              </div>
              <div className="issue-field" style={{marginBottom:16}}>
                <label>Description *</label>
                <textarea placeholder="Describe the issue in detail..." rows={4} value={description} onChange={e=>setDescription(e.target.value)}/>
              </div>

              {/* File attachment */}
              <div className="issue-field" style={{marginBottom:20}}>
                <label>Attach Photo (optional, max 5MB)</label>
                <div className="file-upload-area" onClick={()=>fileRef.current?.click()}>
                  {attachedFile ? (
                    <div className="file-upload-preview">
                      <Upload size={16} color="#2563eb"/>
                      <span>{attachedFile.name}</span>
                      <button type="button" className="file-remove-btn" onClick={e=>{e.stopPropagation();setAttachedFile(null);}}><X size={14}/></button>
                    </div>
                  ) : (
                    <div className="file-upload-placeholder">
                      <Upload size={20} color="var(--text-secondary)"/>
                      <span>Click to upload a photo</span>
                      <span className="file-upload-hint">PNG, JPG, WEBP up to 5MB</span>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleFileChange}/>
              </div>

              <button type="submit" className="issue-submit-btn" disabled={isSubmitting}>
                {isSubmitting
                  ? <><span style={{width:16,height:16,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite"}}/> Submitting...</>
                  : <><MessageSquare size={15}/> Submit Report</>
                }
              </button>
            </form>
          </div>
        )}

        {/* REPORTS TAB */}
        {activeTab==="reports" && (
          <div className="issue-form-card">
            <h2><FileText size={20} color="#2563eb"/> My Reports</h2>
            {myReports.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon"><FileText size={40}/></div>
                <h3>No reports yet</h3>
                <p>You haven't submitted any issue reports. Help improve your city by reporting problems you see.</p>
                <button className="issue-submit-btn" style={{width:"auto"}} onClick={()=>setActiveTab("report")}>
                  <AlertCircle size={15}/> Report an Issue
                </button>
              </div>
            ) : (
              <div className="reports-list">
                {myReports.map((r,i)=>{
                  const sc = statusConfig[r.status] || statusConfig.submitted;
                  return (
                    <div key={i} className="report-item">
                      <div className="report-status-dot" style={{background:sc.color}}/>
                      <div className="report-body">
                        <div className="report-type">{r.type} <span style={{color:"var(--text-secondary)",fontWeight:400,fontSize:12.5}}>{r.id}</span></div>
                        <div className="report-desc">{r.desc}</div>
                      </div>
                      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5}}>
                        <span className="report-badge" style={{background:sc.bg,color:sc.color}}>{sc.label}</span>
                        <span className="report-time">{r.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab==="services" && (
          <div className="issue-form-card">
            <h2><Zap size={20} color="#2563eb"/> Quick Access</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:14}}>
              {[
                { to:"/services",       icon:<Wrench size={20}/>,   label:"All Services",    color:"#2563eb", bg:"rgba(37,99,235,0.1)"  },
                { to:"/infrastructure", icon:<Building2 size={20}/>, label:"Infrastructure",  color:"#06b6d4", bg:"rgba(6,182,212,0.1)"  },
                { to:"/cities",         icon:<MapPin size={20}/>,    label:"City Info",       color:"#10b981", bg:"rgba(16,185,129,0.1)" },
              ].map((item,i)=>(
                <Link key={i} to={item.to} style={{textDecoration:"none"}}>
                  <div className="management-card" style={{padding:20,gap:10}}>
                    <div className="mc-icon" style={{background:item.bg,color:item.color}}><item.icon size={20} color={item.color}/></div>
                    <div className="mc-title">{item.label}</div>
                    <div className="mc-arrow" style={{color:item.color}}>Go <ArrowRight size={13}/></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
