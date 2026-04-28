import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Bus, Trash2, Droplets, Zap, Building2, Phone, Clock, MapPin, ChevronDown, Search, Ambulance } from "lucide-react";
import "./App.css";

const services = [
  { id:1, name:"Emergency Services", icon:Ambulance, location:"Multiple Locations", status:"Operational", category:"Emergency", description:"24/7 emergency response including fire, police, and medical services across all zones.", hours:"24/7", contact:"100 / 101 / 102", color:"#ef4444", bg:"rgba(239,68,68,0.1)" },
  { id:2, name:"Public Transportation", icon:Bus, location:"Citywide", status:"Operational", category:"Transport", description:"Bus and metro services with real-time GPS tracking and dynamic scheduling.", hours:"5:00 AM – 12:00 AM", contact:"(555) 456-7890", color:"#2563eb", bg:"rgba(37,99,235,0.1)" },
  { id:3, name:"Waste Management", icon:Trash2, location:"Citywide", status:"Operational", category:"Sanitation", description:"Daily garbage collection and weekly recycling pickup for all residential and commercial areas.", hours:"Mon–Sat, 6:00 AM – 2:00 PM", contact:"(555) 567-8901", color:"#10b981", bg:"rgba(16,185,129,0.1)" },
  { id:4, name:"Water Department", icon:Droplets, location:"321 Water Works Drive", status:"Operational", category:"Utilities", description:"Drinking water supply, sewage management, and pipeline maintenance citywide.", hours:"Mon–Fri, 8:00 AM – 5:00 PM", contact:"(555) 678-9012", color:"#06b6d4", bg:"rgba(6,182,212,0.1)" },
  { id:5, name:"Power Department", icon:Zap, location:"456 Power Station Road", status:"Operational", category:"Utilities", description:"Electricity distribution, grid maintenance, and 24/7 outage response services.", hours:"24/7 (Emergency)", contact:"(555) 789-0123", color:"#f59e0b", bg:"rgba(245,158,11,0.1)" },
  { id:6, name:"Municipal Building", icon:Building2, location:"789 City Hall", status:"Operational", category:"Government", description:"Permits, licenses, certificates, and all citizen administration services.", hours:"Mon–Fri, 9:00 AM – 5:00 PM", contact:"(555) 890-1234", color:"#7c3aed", bg:"rgba(124,58,237,0.1)" },
  { id:7, name:"Health Services", icon:Heart, location:"City Medical Centre", status:"Operational", category:"Health", description:"Public health clinics, vaccination drives, and community wellness programs.", hours:"Mon–Sat, 8:00 AM – 8:00 PM", contact:"(555) 901-2345", color:"#f43f5e", bg:"rgba(244,63,94,0.1)" },
];

const cats = ["All", "Emergency", "Transport", "Sanitation", "Utilities", "Government", "Health"];

export default function Services() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");

  const filtered = services.filter(s =>
    (activeCat === "All" || s.category === activeCat) &&
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inner-page">
      {/* Header */}
      <div className="inner-page-header">
        <div className="inner-page-header-bg"/>
        <div className="inner-page-header-inner">
          <Link to="/admin" className="inner-back-btn">← Admin Dashboard</Link>
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:16,marginTop:20}}>
            <div>
              <div className="section-tag" style={{marginBottom:10}}><Building2 size={12}/> City Services</div>
              <h1 className="inner-page-title">Public Services</h1>
              <p className="inner-page-sub">Monitor and manage all city services and utilities</p>
            </div>
          </div>
          <div className="inner-stats-row">
            {[{v:services.length,l:"Total Services"},{v:services.filter(s=>s.status==="Operational").length,l:"Operational"},{v:cats.length-1,l:"Categories"}].map((s,i)=>(
              <div key={i} className="inner-stat">{s.v} <span>{s.l}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="inner-page-body">
        {/* Filters */}
        <div className="inner-filter-bar">
          <div className="inner-search-bar" style={{flex:1}}>
            <Search size={16} className="inner-search-icon"/>
            <input placeholder="Search services..." value={search} onChange={e=>setSearch(e.target.value)} className="inner-search-input"/>
          </div>
          <div className="inner-cat-pills">
            {cats.map(c=>(
              <button key={c} className={`faq-cat-btn ${activeCat===c?"active":""}`} onClick={()=>setActiveCat(c)}>{c}</button>
            ))}
          </div>
        </div>

        {/* Service cards */}
        <div className="services-pro-grid">
          {filtered.map(s => {
            const Icon = s.icon;
            const isOpen = selected?.id === s.id;
            return (
              <div key={s.id} className={`service-pro-card ${isOpen?"open":""}`} onClick={()=>setSelected(isOpen?null:s)}>
                <div className="spc-accent" style={{background:s.color}}/>
                <div className="spc-header">
                  <div className="spc-icon" style={{background:s.bg,color:s.color}}><Icon size={22}/></div>
                  <span className="spc-status">{s.status}</span>
                </div>
                <h3 className="spc-name">{s.name}</h3>
                <p className="spc-desc">{s.description}</p>
                <div className="spc-cat" style={{background:s.bg,color:s.color}}>{s.category}</div>
                {isOpen && (
                  <div className="spc-details">
                    <div className="spc-detail-row"><MapPin size={14} style={{color:s.color}}/>{s.location}</div>
                    <div className="spc-detail-row"><Clock size={14} style={{color:s.color}}/>{s.hours}</div>
                    <div className="spc-detail-row"><Phone size={14} style={{color:s.color}}/>{s.contact}</div>
                  </div>
                )}
                <div className="spc-toggle">
                  <span>{isOpen?"Hide Details":"View Details"}</span>
                  <ChevronDown size={16} style={{transform:isOpen?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.2s"}}/>
                </div>
              </div>
            );
          })}
          {filtered.length===0 && (
            <div className="inner-empty" style={{gridColumn:"1/-1"}}>
              <Building2 size={48} style={{opacity:0.2,marginBottom:12}}/>
              <p>No services match your filters.</p>
            </div>
          )}
        </div>
        <p className="inner-footer-note">💡 Click any service card to expand contact and hours.</p>
      </div>
    </div>
  );
}
