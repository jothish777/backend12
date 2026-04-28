import { useState } from "react";
import { HelpCircle, ChevronDown, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./App.css";

const faqs = [
  { cat:"Getting Started", q:"How do I create a Smart City account?", a:"Click 'Sign Up' on the homepage, fill in your details including your city and phone number, and verify your email. The process takes under 2 minutes." },
  { cat:"Getting Started", q:"Is Smart City free to use?", a:"Yes — Smart City is completely free for all citizens. It is a government-backed public service platform with no subscription fees." },
  { cat:"Getting Started", q:"Which cities are currently supported?", a:"We currently operate in 15 cities across India. Support for new cities is added regularly — check the Cities section for the latest list." },
  { cat:"Reporting Issues", q:"How do I report a pothole or street issue?", a:"Log in to your account, go to the Citizen Portal, click 'Report Issue', select the issue type, add a description and photo, and submit. You'll receive a ticket ID immediately." },
  { cat:"Reporting Issues", q:"Can I attach photos to my issue report?", a:"Yes. After selecting your issue type and location, you can attach up to 3 photos from your device. Photos help city teams prioritise and resolve issues faster." },
  { cat:"Reporting Issues", q:"How long does it take for issues to be resolved?", a:"Average resolution time is 2.4 hours for critical issues and 3 days for general reports. You can track status in real-time under 'My Reports'." },
  { cat:"Reporting Issues", q:"What happens after I submit a report?", a:"Your report is instantly assigned a ticket ID and routed to the relevant department. You'll receive status updates as the issue moves from Submitted → In Progress → Resolved." },
  { cat:"Account & Security", q:"Is my personal information safe?", a:"Yes. All data is encrypted end-to-end using industry-standard 256-bit SSL encryption. We never sell or share citizen data with third parties." },
  { cat:"Account & Security", q:"I forgot my password. How do I reset it?", a:"On the Login page, click 'Forgot Password', enter your registered email, and we'll send a reset link. Links expire after 24 hours for security." },
  { cat:"Account & Security", q:"Can I delete my account?", a:"Yes. Go to your Profile settings and select 'Delete Account'. Your data will be permanently removed within 30 days in compliance with data protection regulations." },
  { cat:"Admin & Services", q:"How do admins manage city services?", a:"Admins log in with admin credentials and access the Admin Dashboard to manage city locations, services, infrastructure, and citizen reports in real-time." },
  { cat:"Admin & Services", q:"What services are available on the platform?", a:"Currently: Emergency Services, Public Transportation, Waste Management, Water Department, Power Department, and Municipal Building. More services are added regularly." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const [search, setSearch] = useState("");
  const [activecat, setActiveCat] = useState("All");

  const cats = ["All", ...Array.from(new Set(faqs.map(f => f.cat)))];
  const filtered = faqs.filter(f =>
    (activecat === "All" || f.cat === activecat) &&
    (f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="faq-page">
      {/* Hero */}
      <section className="faq-hero">
        <div className="faq-hero-inner">
          <div className="section-tag"><HelpCircle size={12}/> Help Centre</div>
          <h1 className="faq-hero-title">Frequently Asked <span className="hero-title-accent">Questions</span></h1>
          <p className="faq-hero-sub">Everything you need to know about Smart City. Can't find your answer? <Link to="#contact" style={{color:"#2563eb",fontWeight:700}}>Contact us.</Link></p>
          <div className="faq-search-wrap">
            <Search size={18} className="faq-search-icon"/>
            <input className="faq-search-input" placeholder="Search questions..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>
      </section>

      <div className="faq-body">
        {/* Category filters */}
        <div className="faq-cats">
          {cats.map(c=>(
            <button key={c} className={`faq-cat-btn ${activecat===c?"active":""}`} onClick={()=>setActiveCat(c)}>{c}</button>
          ))}
        </div>

        {/* FAQ list */}
        <div className="faq-list">
          {filtered.length === 0 ? (
            <div className="faq-empty">
              <HelpCircle size={48} style={{opacity:0.2,marginBottom:12}}/>
              <p>No questions match your search.</p>
            </div>
          ) : filtered.map((f,i)=>(
            <div key={i} className={`faq-item ${open===i?"open":""}`} onClick={()=>setOpen(open===i?null:i)}>
              <div className="faq-item-header">
                <span className="faq-item-cat">{f.cat}</span>
                <h3 className="faq-item-q">{f.q}</h3>
                <ChevronDown size={20} className="faq-chevron"/>
              </div>
              {open===i && <div className="faq-item-answer">{f.a}</div>}
            </div>
          ))}
        </div>

        {/* Still need help */}
        <div className="faq-contact-box">
          <h3>Still have questions?</h3>
          <p>Our support team is available Monday–Friday, 9 AM – 6 PM. We typically respond within 2 hours.</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <a href="mailto:support@smartcity.gov.in" className="cta-btn-primary" style={{display:"inline-flex",alignItems:"center",gap:8,textDecoration:"none",padding:"12px 24px",borderRadius:12,fontSize:14}}>Email Support <ArrowRight size={16}/></a>
            <a href="tel:+911234567890" className="hero-btn-secondary" style={{display:"inline-flex",alignItems:"center",gap:8,textDecoration:"none",padding:"12px 20px",borderRadius:12,fontSize:14}}>Call Helpline</a>
          </div>
        </div>
      </div>
    </div>
  );
}
