import { Building2, Users, Target, Award, Heart, Globe, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "./App.css";

export default function About() {
  const team = [
    { name: "Arjun Mehta", role: "Chief Technology Officer", initial: "A", color: "#2563eb" },
    { name: "Priya Sharma", role: "Head of Citizen Services", initial: "P", color: "#10b981" },
    { name: "Vikram Reddy", role: "Infrastructure Director", initial: "V", color: "#7c3aed" },
    { name: "Sneha Patel", role: "Data & Analytics Lead", initial: "S", color: "#f59e0b" },
  ];

  const milestones = [
    { year: "2021", title: "Platform Founded", desc: "Smart City initiative launched across 3 pilot cities." },
    { year: "2022", title: "50K Citizens", desc: "Reached 50,000 active users and resolved 10,000+ issues." },
    { year: "2023", title: "National Award", desc: "Won Best Digital Governance Platform at India Gov-Tech Summit." },
    { year: "2024", title: "12K+ Active Users", desc: "Expanded to 15 cities with 98% citizen satisfaction." },
  ];

  const values = [
    { icon: <Heart size={22} />, title: "Citizen First", desc: "Every decision is made with the citizen's wellbeing at the centre.", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
    { icon: <Globe size={22} />, title: "Transparency", desc: "Open data, clear processes, and accountable governance.", color: "#2563eb", bg: "rgba(37,99,235,0.1)" },
    { icon: <Target size={22} />, title: "Impact Driven", desc: "We measure success by the real-world problems we solve.", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
    { icon: <Award size={22} />, title: "Excellence", desc: "Setting the highest standards in digital public service delivery.", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="section-tag"><Building2 size={12} /> About Us</div>
          <h1 className="about-hero-title">Building the future of<br /><span className="hero-title-accent">urban governance</span></h1>
          <p className="about-hero-sub">Smart City is a government-backed digital platform connecting citizens with the services they need — transparently, efficiently, and securely.</p>
          <div className="about-hero-stats">
            {[{ v:"15+", l:"Cities" },{ v:"12K+", l:"Citizens" },{ v:"98%", l:"Satisfaction" },{ v:"50K+", l:"Issues Resolved" }].map((s,i)=>(
              <div key={i} className="about-stat">
                <div className="about-stat-val">{s.v}</div>
                <div className="about-stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-wrap">
        <div className="about-mission-grid">
          <div>
            <div className="section-tag"><Target size={12} /> Our Mission</div>
            <h2 className="section-title">Making cities work<br />for every citizen</h2>
            <p style={{fontSize:16,color:"var(--text-secondary)",lineHeight:1.8,marginBottom:24}}>We believe that access to government services shouldn't be complicated. Our platform removes friction, reduces response times, and gives citizens real-time visibility into the issues that affect their daily lives.</p>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {["Real-time issue tracking with transparent status updates","Direct communication channel between citizens and departments","Data-driven insights for smarter city planning","Secure, verified and accessible to all citizens"].map((t,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,fontSize:14,color:"var(--text-secondary)"}}>
                  <CheckCircle size={16} color="#10b981" style={{flexShrink:0}} />{t}
                </div>
              ))}
            </div>
          </div>
          <div className="about-mission-visual">
            <div className="about-mission-card">
              <div className="about-mission-icon" style={{background:"rgba(37,99,235,0.1)",color:"#2563eb"}}><Building2 size={28}/></div>
              <h3>Unified Platform</h3>
              <p>One platform for all city services, issue reporting, and community updates.</p>
            </div>
            <div className="about-mission-card">
              <div className="about-mission-icon" style={{background:"rgba(16,185,129,0.1)",color:"#10b981"}}><Users size={28}/></div>
              <h3>Citizen-Centric</h3>
              <p>Designed with and for citizens — every feature exists to serve the public.</p>
            </div>
            <div className="about-mission-card">
              <div className="about-mission-icon" style={{background:"rgba(124,58,237,0.1)",color:"#7c3aed"}}><Award size={28}/></div>
              <h3>Award-Winning</h3>
              <p>Recognised nationally for excellence in digital governance innovation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values-section">
        <div className="section-wrap" style={{paddingTop:64,paddingBottom:64}}>
          <div className="section-tag"><Heart size={12}/> Our Values</div>
          <h2 className="section-title">What drives us</h2>
          <div className="about-values-grid">
            {values.map((v,i)=>(
              <div key={i} className="about-value-card">
                <div className="about-value-icon" style={{background:v.bg,color:v.color}}>{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-wrap">
        <div className="section-tag"><Award size={12}/> Our Journey</div>
        <h2 className="section-title">Milestones that matter</h2>
        <div className="about-timeline">
          {milestones.map((m,i)=>(
            <div key={i} className="about-timeline-item">
              <div className="about-timeline-year">{m.year}</div>
              <div className="about-timeline-dot" />
              <div className="about-timeline-content">
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="about-team-section">
        <div className="section-wrap" style={{paddingTop:64,paddingBottom:64}}>
          <div className="section-tag"><Users size={12}/> The Team</div>
          <h2 className="section-title">People behind the platform</h2>
          <div className="about-team-grid">
            {team.map((t,i)=>(
              <div key={i} className="about-team-card">
                <div className="about-team-avatar" style={{background:`linear-gradient(135deg,${t.color},${t.color}99)`}}>{t.initial}</div>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2>Ready to connect with your city?</h2>
          <p>Join thousands of citizens already making their communities better.</p>
          <div className="cta-btns">
            <Link to="/register" className="cta-btn-primary">Get Started Free <ArrowRight size={18}/></Link>
            <Link to="/login" className="cta-btn-secondary">Sign In</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
