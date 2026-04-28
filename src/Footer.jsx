import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Building2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <div className="footer-logo-icon"><Building2 size={20}/></div>
              <span className="footer-brand-name">Smart City</span>
            </div>
            <p>A government-backed digital platform connecting citizens with essential city services, real-time issue tracking, and smarter urban governance.</p>
            <div className="footer-trust-badges">
              <div className="footer-badge"><ShieldCheck size={13}/> SSL Secured</div>
              <div className="footer-badge"><ShieldCheck size={13}/> GOI Recognised</div>
            </div>
            <div className="social-links" style={{marginTop:16}}>
              <a href="#" className="social-link" title="Facebook"><Facebook size={17}/></a>
              <a href="#" className="social-link" title="Twitter"><Twitter size={17}/></a>
              <a href="#" className="social-link" title="LinkedIn"><Linkedin size={17}/></a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <div className="contact-info">
              <div className="contact-item"><Phone size={14}/><span>+91 (800) 123-4567</span></div>
              <div className="contact-item"><Mail size={14}/><span>support@smartcity.gov.in</span></div>
              <div className="contact-item"><MapPin size={14}/><span>City Centre, Main Street</span></div>
            </div>
            <div className="footer-emergency">
              <div className="footer-emergency-label">Emergency Helplines</div>
              <div className="footer-emergency-numbers">
                <span>Police: <strong>100</strong></span>
                <span>Fire: <strong>101</strong></span>
                <span>Ambulance: <strong>102</strong></span>
              </div>
            </div>
          </div>
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
              <li><a href="#data">Data Protection</a></li>
              <li><Link to="/faq">Help Centre</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {year} Smart City Management. A Digital India Initiative. All rights reserved.</p>
          <div className="footer-bottom-right">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <Link to="/about">About</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
