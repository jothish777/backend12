import { Link } from "react-router-dom";
import { Activity, AlertTriangle, CheckCircle, Clock, Wrench, Zap, Droplets, Building2, TrendingUp, Search } from "lucide-react";
import { useState } from "react";
import "./App.css";

const infra = [
  { name:"Main Street Bridge", location:"Main Street over River Park", status:"Good", lastInspection:"2025-12-15", nextInspection:"2026-06-15", type:"Bridge", notes:"Minor concrete repairs needed on east side", progress:75 },
  { name:"Downtown Water Tower", location:"Downtown District", status:"Excellent", lastInspection:"2026-01-10", nextInspection:"2026-07-10", type:"Water", notes:"All systems functioning properly", progress:98 },
  { name:"Highway 45 Overpass", location:"Highway 45 & Oak Street", status:"Fair", lastInspection:"2025-11-20", nextInspection:"2026-05-20", type:"Bridge", notes:"Surface cracks detected, monitoring required", progress:52 },
  { name:"Central Power Substation", location:"Industrial District", status:"Good", lastInspection:"2026-02-01", nextInspection:"2026-08-01", type:"Electrical", notes:"Equipment upgrade scheduled for Q3", progress:80 },
  { name:"Sewage Treatment Plant", location:"South Zone, Industrial Belt", status:"Excellent", lastInspection:"2026-01-25", nextInspection:"2026-07-25", type:"Water", notes:"Operating at 110% efficiency", progress:95 },
  { name:"City Centre Metro Station", location:"CBD, Ring Road", status:"Good", lastInspection:"2025-12-30", nextInspection:"2026-06-30", type:"Transport", notes:"Platform resurfacing completed", progress:82 },
];

const STATUS = {
  Excellent: { color:"#10b981", bg:"rgba(16,185,129,0.1)", icon:<CheckCircle size={14}/> },
  Good:      { color:"#2563eb", bg:"rgba(37,99,235,0.1)",  icon:<Activity size={14}/> },
  Fair:      { color:"#f59e0b", bg:"rgba(245,158,11,0.1)", icon:<AlertTriangle size={14}/> },
  Poor:      { color:"#ef4444", bg:"rgba(239,68,68,0.1)",  icon:<AlertTriangle size={14}/> },
};

const TYPE_ICONS = { Bridge:<Building2 size={18}/>, Water:<Droplets size={18}/>, Electrical:<Zap size={18}/>, Transport:<Activity size={18}/> };

export default function Infrastructure() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = infra.filter(i =>
    (filterStatus==="All" || i.status===filterStatus) &&
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const counts = { Excellent: infra.filter(i=>i.status==="Excellent").length, Good: infra.filter(i=>i.status==="Good").length, Fair: infra.filter(i=>i.status==="Fair").length, Poor: infra.filter(i=>i.status==="Poor").length };

  return (
    <div className="inner-page">
      {/* Header */}
      <div className="inner-page-header">
        <div className="inner-page-header-bg"/>
        <div className="inner-page-header-inner">
          <Link to="/admin" className="inner-back-btn">← Admin Dashboard</Link>
          <div style={{marginTop:20}}>
            <div className="section-tag" style={{marginBottom:10}}><Activity size={12}/> Infrastructure</div>
            <h1 className="inner-page-title">Infrastructure Monitoring</h1>
            <p className="inner-page-sub">Real-time health and inspection status across all city infrastructure</p>
          </div>
          {/* Summary pills */}
          <div className="inner-stats-row" style={{marginTop:28}}>
            {Object.entries(counts).map(([s,n])=>(
              <div key={s} className="inner-stat" style={{color:STATUS[s]?.color}}>{n} <span style={{color:"rgba(255,255,255,0.5)"}}>{s}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="inner-page-body">
        {/* Filter bar */}
        <div className="inner-filter-bar">
          <div className="inner-search-bar" style={{flex:1}}>
            <Search size={16} className="inner-search-icon"/>
            <input placeholder="Search infrastructure..." value={search} onChange={e=>setSearch(e.target.value)} className="inner-search-input"/>
          </div>
          <div className="inner-cat-pills">
            {["All","Excellent","Good","Fair","Poor"].map(s=>(
              <button key={s} className={`faq-cat-btn ${filterStatus===s?"active":""}`} onClick={()=>setFilterStatus(s)}>{s}</button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="infra-grid">
          {filtered.map((item,i)=>{
            const st = STATUS[item.status] || STATUS.Good;
            const TypeIcon = TYPE_ICONS[item.type] || <Wrench size={18}/>;
            return (
              <div key={i} className="infra-card">
                <div className="infra-card-header">
                  <div className="infra-type-icon" style={{background:st.bg,color:st.color}}>{TypeIcon}</div>
                  <span className="infra-status-badge" style={{background:st.bg,color:st.color}}>
                    {st.icon} {item.status}
                  </span>
                </div>
                <h3 className="infra-card-name">{item.name}</h3>
                <p className="infra-card-loc"><Building2 size={12}/> {item.location}</p>
                <p className="infra-card-type"><Wrench size={12}/> {item.type}</p>

                {/* Health bar */}
                <div className="infra-health-wrap">
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <span style={{fontSize:12,color:"var(--text-secondary)",fontWeight:600}}>Health Score</span>
                    <span style={{fontSize:12,fontWeight:700,color:st.color}}>{item.progress}%</span>
                  </div>
                  <div className="infra-health-bar">
                    <div className="infra-health-fill" style={{width:`${item.progress}%`,background:st.color}}/>
                  </div>
                </div>

                <div className="infra-dates">
                  <div className="infra-date-item">
                    <span className="infra-date-label">Last Inspection</span>
                    <span className="infra-date-val"><Clock size={11}/> {item.lastInspection}</span>
                  </div>
                  <div className="infra-date-item">
                    <span className="infra-date-label">Next Due</span>
                    <span className="infra-date-val"><TrendingUp size={11}/> {item.nextInspection}</span>
                  </div>
                </div>

                <div className="infra-notes">
                  <AlertTriangle size={12} style={{flexShrink:0,color:st.color}}/> {item.notes}
                </div>
              </div>
            );
          })}
          {filtered.length===0 && (
            <div className="inner-empty" style={{gridColumn:"1/-1"}}>
              <Activity size={48} style={{opacity:0.2,marginBottom:12}}/>
              <p>No items match your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
