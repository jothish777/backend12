import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Building2, Plus, X, CheckCircle, Search, Tag } from "lucide-react";
import "./App.css";

const CAT_COLORS = { Government:"#2563eb", Recreation:"#10b981", Education:"#7c3aed", Health:"#ef4444", Transport:"#f59e0b", Other:"#06b6d4" };

function Cities() {
  const [locations, setLocations] = useState([
    { name:"City Hall", address:"123 Main Street, Downtown", category:"Government", description:"Main administrative building for city government operations", contact:"(555) 123-4567", status:"Active" },
    { name:"Central Park", address:"456 Park Avenue", category:"Recreation", description:"Large urban park with walking trails and playgrounds", contact:"(555) 234-5678", status:"Active" },
    { name:"Public Library", address:"789 Library Lane", category:"Education", description:"Main public library with extensive book collection and digital resources", contact:"(555) 345-6789", status:"Active" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [newLoc, setNewLoc] = useState({ name:"", address:"", category:"Government", description:"", contact:"", status:"Active" });
  const [saved, setSaved] = useState(false);

  const handleAdd = () => {
    if (!newLoc.name || !newLoc.address) return;
    setLocations(prev => [{ ...newLoc }, ...prev]);
    setNewLoc({ name:"", address:"", category:"Government", description:"", contact:"", status:"Active" });
    setShowForm(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const filtered = locations.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.category.toLowerCase().includes(search.toLowerCase()) ||
    l.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inner-page">
      {/* Page header */}
      <div className="inner-page-header">
        <div className="inner-page-header-bg"/>
        <div className="inner-page-header-inner">
          <Link to="/admin" className="inner-back-btn">← Admin Dashboard</Link>
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:16,marginTop:20}}>
            <div>
              <div className="section-tag" style={{marginBottom:10}}><MapPin size={12}/> City Information</div>
              <h1 className="inner-page-title">City Locations</h1>
              <p className="inner-page-sub">Manage and monitor all city locations and amenities</p>
            </div>
            <button className="inner-primary-btn" onClick={()=>setShowForm(true)}><Plus size={16}/> Add Location</button>
          </div>
          <div className="inner-stats-row">
            {[{v:locations.length,l:"Total Locations"},{v:locations.filter(l=>l.status==="Active").length,l:"Active"},{v:Array.from(new Set(locations.map(l=>l.category))).length,l:"Categories"}].map((s,i)=>(
              <div key={i} className="inner-stat">{s.v} <span>{s.l}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="inner-page-body">
        {/* Success toast */}
        {saved && (
          <div className="inner-toast-success"><CheckCircle size={16}/> Location added successfully!</div>
        )}

        {/* Add form */}
        {showForm && (
          <div className="inner-form-card">
            <div className="inner-form-header">
              <h3><Plus size={18}/> Add New Location</h3>
              <button className="inner-close-btn" onClick={()=>setShowForm(false)}><X size={18}/></button>
            </div>
            <div className="inner-form-grid">
              <div className="inner-field"><label>Location Name *</label><input placeholder="e.g. City Hospital" value={newLoc.name} onChange={e=>setNewLoc({...newLoc,name:e.target.value})}/></div>
              <div className="inner-field"><label>Category</label>
                <select value={newLoc.category} onChange={e=>setNewLoc({...newLoc,category:e.target.value})}>
                  {Object.keys(CAT_COLORS).map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="inner-field" style={{gridColumn:"1/-1"}}><label>Address *</label><input placeholder="Street, district..." value={newLoc.address} onChange={e=>setNewLoc({...newLoc,address:e.target.value})}/></div>
              <div className="inner-field"><label>Contact</label><input placeholder="Phone number" value={newLoc.contact} onChange={e=>setNewLoc({...newLoc,contact:e.target.value})}/></div>
              <div className="inner-field"><label>Status</label>
                <select value={newLoc.status} onChange={e=>setNewLoc({...newLoc,status:e.target.value})}>
                  <option>Active</option><option>Inactive</option><option>Under Maintenance</option>
                </select>
              </div>
              <div className="inner-field" style={{gridColumn:"1/-1"}}><label>Description</label><textarea placeholder="Brief description..." value={newLoc.description} onChange={e=>setNewLoc({...newLoc,description:e.target.value})} rows={3}/></div>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button className="inner-primary-btn" onClick={handleAdd}><CheckCircle size={15}/> Save Location</button>
              <button className="inner-outline-btn" onClick={()=>setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Search */}
        <div className="inner-search-bar">
          <Search size={16} className="inner-search-icon"/>
          <input placeholder="Search locations..." value={search} onChange={e=>setSearch(e.target.value)} className="inner-search-input"/>
          <span className="inner-search-count">{filtered.length} result{filtered.length!==1?"s":""}</span>
        </div>

        {/* Location cards */}
        <div className="inner-cards-grid">
          {filtered.map((loc,i)=>{
            const color = CAT_COLORS[loc.category] || CAT_COLORS.Other;
            return (
              <div key={i} className="inner-card">
                <div className="inner-card-top" style={{borderTopColor:color}}>
                  <div className="inner-card-icon" style={{background:color+"18",color}}><Building2 size={20}/></div>
                  <span className="inner-card-status" style={{background:loc.status==="Active"?"rgba(16,185,129,0.1)":"rgba(239,68,68,0.1)",color:loc.status==="Active"?"#10b981":"#ef4444"}}>{loc.status}</span>
                </div>
                <h3 className="inner-card-title">{loc.name}</h3>
                <p className="inner-card-desc">{loc.description}</p>
                <div className="inner-card-meta">
                  <div className="inner-card-meta-row"><MapPin size={13}/>{loc.address}</div>
                  {loc.contact && <div className="inner-card-meta-row"><Phone size={13}/>{loc.contact}</div>}
                  <div className="inner-card-meta-row"><Tag size={13}/>{loc.category}</div>
                </div>
                <div className="inner-card-badge" style={{background:color+"14",color}}>{loc.category}</div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="inner-empty">
              <MapPin size={48} style={{opacity:0.2,marginBottom:12}}/>
              <p>No locations match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default Cities;
