// src/components/Footer.jsx
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="logo">MyPortfolio</h2>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        
        <div className="social-links">
          <a href="#" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="#" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="#" rel="noopener noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>
    </footer>
  );
}
