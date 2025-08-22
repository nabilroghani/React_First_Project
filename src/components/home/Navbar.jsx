import { useState } from "react";
import "./navbar.css";

export default function Navbar({ setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="nav-bar">
      <div className="logo">
        <h2><span>Nabil Ahmad</span></h2>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li onClick={() => setCurrentPage("Home")}><a href="#">Home</a></li>
        <li onClick={() => setCurrentPage("About")}><a href="#">About</a></li>
        <li onClick={() => setCurrentPage("Contact")}><a href="#">Contact</a></li>
        <li onClick={() => setCurrentPage("Services")}><a href="#">Service</a></li>
        <li onClick={() => setCurrentPage("Blog")}><a href="#">Blog</a></li>
      </ul>
    </nav>
  );
}
