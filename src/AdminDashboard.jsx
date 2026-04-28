import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Wrench, AlertCircle, MessageSquare, Building2, Users, Clock, CheckCircle, TrendingUp, Activity, Settings, LogOut, ArrowRight, Wifi, Database, Server, Shield } from "lucide-react";
import "./App.css";

/* SVG Line Chart */
function LineChart({ data }) {
  const W = 500, H = 120, pad = { top:12, right:16, bottom:28, left:36 };
  const iW = W - pad.left - pad.right;
  const iH = H - pad.top - pad.bottom;
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value)) - 10;
  const xs = data.map((_, i) => pad.left + (i / (data.length - 1)) * iW);
  const ys = data.map(d => pad.top + iH - ((d.value - min) / (max - min)) * iH);
  const linePath = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x},${ys[i]}`).join(" ");
  const areaPath = `${linePath} L${xs[xs.length-1]},${pad.top+iH} L${xs[0]},${pad.top+iH} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="line-chart-svg">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* Y axis lines */}
      {[0,0.25,0.5,0.75,1].map((t,i) => (
        <g key={i}>
          <line x1={pad.left} y1={pad.top + iH * (1-t)} x2={W-pad.right} y2={pad.top + iH * (1-t)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3,3"/>
          <text x={pad.left-6} y={pad.top + iH * (1-t) + 4} textAnchor="end" fontSize="9" fill="var(--text-secondary)">{Math.round(min + t * (max - min))}</text>
        </g>
      ))}
      {/* Area */}
      <path d={areaPath} fill="url(#chartGrad)"/>
      {/* Line */}
      <path d={linePath} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {/* Dots + X labels */}
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={xs[i]} cy={ys[i]} r="4" fill="#2563eb" stroke="var(--card-bg)" strokeWidth="2"/>
          <text x={xs[i]} y={H-6} textAnchor="middle" fontSize="9" fill="var(--text-secondary)">{d.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState(null);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { navigate("/login"); return; }
    const u = JSON.parse(stored);
    if (u.role !== "admin") { navigate("/citizen"); return; }
    setAdminUser(u);
  }, [navigate]);

  const handleLogout = () => { localStorage.removeItem("user"); navigate("/"); };

  const stats = [
    { title:"City Locations", value:"3",  subtitle:"Active locations",   icon:MapPin,        color:"#2563eb", bg:"rgba(37,99,235,0.1)"  },
    { title:"Public Services", value:"6",  subtitle:"Total services",     icon:Wrench,        color:"#10b981", bg:"rgba(16,185,129,0.1)" },
    { title:"Open Issues",     value:"12", subtitle:"Pending resolution", icon:AlertCircle,   color:"#ef4444", bg:"rgba(239,68,68,0.1)"  },
    { title:"New Feedback",    value:"8",  subtitle:"From citizens",      icon:MessageSquare, color:"#f59e0b", bg:"rgba(245,158,11,0.1)" },
  ];

  const chartData = [
    { label:"Mon", value:42 },{ label:"Tue", value:68 },{ label:"Wed", value:35 },
    { label:"Thu", value:82 },{ label:"Fri", value:57 },{ label:"Sat", value:29 },{ label:"Sun", value:51 },
  ];

  const recentActivity = [
    { action:"Issue Reported",      description:"Pothole on Main Street — Zone 4",       time:"2h ago", status:"open",      icon:AlertCircle   },
    { action:"Service Updated",     description:"Public Transportation Status Changed",   time:"4h ago", status:"completed", icon:CheckCircle   },
    { action:"Citizen Feedback",    description:"New complaint about waste management",   time:"1d ago", status:"pending",   icon:MessageSquare },
    { action:"Infrastructure Alert",description:"Water pressure fluctuation detected",    time:"2d ago", status:"resolved",  icon:Activity      },
    { action:"New Registration",    description:"47 new citizens joined this week",       time:"3d ago", status:"completed", icon:Users         },
  ];

  const managementSections = [
    { title:"City Information", description:"Manage locations, details, and services", icon:Building2, color:"#2563eb", link:"/cities"         },
    { title:"Public Services",  description:"View and update all city services",       icon:Wrench,    color:"#10b981", link:"/services"        },
    { title:"Infrastructure",   description:"Monitor and manage city infrastructure",  icon:Building2, color:"#06b6d4", link:"/infrastructure"  },
    { title:"Users & Permissions",description:"Control user access and roles",          icon:Users,     color:"#7c3aed", link:"#"               },
  ];

  const systemHealth = [
    { label:"API Server",    status:"Online", uptime:"99.98%", icon:<Server size={15}/>,   color:"#10b981" },
    { label:"Database",      status:"Online", uptime:"99.95%", icon:<Database size={15}/>, color:"#10b981" },
    { label:"CDN / Network", status:"Online", uptime:"100%",   icon:<Wifi size={15}/>,     color:"#10b981" },
    { label:"Security Scan", status:"Clean",  uptime:"Passed", icon:<Shield size={15}/>,   color:"#2563eb" },
  ];

  const colorMap = { open:"#ef4444", completed:"#10b981", pending:"#f59e0b", resolved:"#06b6d4" };
  const bgMap   = { open:"rgba(239,68,68,0.1)", completed:"rgba(16,185,129,0.1)", pending:"rgba(245,158,11,0.1)", resolved:"rgba(6,182,212,0.1)" };

  if (!adminUser) return (
    <div className="admin-dashboard">
      <div className="skeleton-page">
        {[1,2,3,4].map(i=><div key={i} className="skeleton-card"/>)}
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-left">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, <strong>{adminUser.fullName || adminUser.username}</strong> · Administrator</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/" className="admin-btn-outline">← Home</Link>
          <button className="admin-btn-outline" title="Settings"><Settings size={15}/></button>
          <button className="admin-btn-outline" onClick={handleLogout}><LogOut size={15}/> Sign Out</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s,i)=>(
          <div key={i} className="stat-card-pro">
            <div className="scp-header">
              <span className="scp-title">{s.title}</span>
              <div className="scp-icon" style={{background:s.bg}}><s.icon size={18} color={s.color}/></div>
            </div>
            <div className="scp-value">{s.value}</div>
            <div className="scp-sub">{s.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Two column: chart + activity */}
      <div className="admin-two-column">
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-card-title">Issue Reports — Last 7 Days</div>
              <div style={{fontSize:12,color:"var(--text-secondary)",marginTop:3}}>Daily count of citizen-submitted issues</div>
            </div>
            <span className="chart-badge">↑ 12% vs last week</span>
          </div>
          <LineChart data={chartData}/>
          <div className="chart-legend">
            <div className="chart-legend-item"><div className="chart-legend-dot" style={{background:"#2563eb"}}/> Issue count</div>
            <div style={{fontSize:12,color:"var(--text-secondary)"}}>Total this week: <strong style={{color:"var(--text-primary)"}}>364</strong></div>
          </div>
        </div>
        <div className="activity-card">
          <div className="activity-card-title">Recent Activity</div>
          <div className="activity-list">
            {recentActivity.map((a,i)=>(
              <div key={i} className="activity-item">
                <div className="activity-icon" style={{background:bgMap[a.status]}}>
                  <a.icon size={15} color={colorMap[a.status]}/>
                </div>
                <div className="activity-body">
                  <div className="activity-action">{a.action}</div>
                  <div className="activity-desc">{a.description}</div>
                </div>
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="system-health-card">
        <div className="system-health-header">
          <h3 className="chart-card-title">System Health</h3>
          <span className="chart-badge" style={{background:"rgba(16,185,129,0.1)",color:"#10b981"}}>All systems operational</span>
        </div>
        <div className="system-health-grid">
          {systemHealth.map((s,i)=>(
            <div key={i} className="system-health-item">
              <div className="shi-icon" style={{background:s.color+"18",color:s.color}}>{s.icon}</div>
              <div className="shi-body">
                <div className="shi-label">{s.label}</div>
                <div className="shi-uptime">{s.uptime} uptime</div>
              </div>
              <div className="shi-status" style={{color:s.color}}>
                <div className="shi-dot" style={{background:s.color}}/>
                {s.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Management */}
      <div className="management-grid">
        {managementSections.map((s,i)=>(
          <Link key={i} to={s.link} className="management-card">
            <div className="mc-icon" style={{background:s.color+"18"}}><s.icon size={22} color={s.color}/></div>
            <div className="mc-title">{s.title}</div>
            <div className="mc-desc">{s.description}</div>
            <div className="mc-arrow" style={{color:s.color}}>Manage <ArrowRight size={13}/></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
