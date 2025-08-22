import "./index.css";
import "./App.css";
import "./components/home/cards.css";
import Cards from "./components/home/Cards";
import Navbar from "./components/home/Navbar";
import Main from "./components/home/main";
import Footer from "./components/home/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import Services from "./components/Services";
import Blog from "./components/Blog";
import { useState } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("Home");

  const cardsInfo = [
    { skillName: "HTML", experience: "3 Years", img: "./html.webp" },
    { skillName: "CSS", experience: "3 Years", img: "./css.png" },
    { skillName: "JavaScript", experience: "2 Years", img: "./js.webp" },
    { skillName: "Node.js", experience: "1 Year", img: "./node.png" },
    { skillName: "TypeScript", experience: "1 Year", img: "./ts.png" },
    { skillName: "React", experience: "1 Year", img: "./react.webp" },
  ];

  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />

      {currentPage === "Home" && (
        <>
          <Main />
          <div className="card-cont">
            <h1>Technologies</h1>
            <div className="card-container">
              {cardsInfo.map((skill, index) => (
                <Cards
                  key={index}
                  skill={skill.skillName}
                  des={skill.experience}
                  img={skill.img}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {currentPage === "About" && <About />}
      {currentPage === "Contact" && <Contact />}
      {currentPage === "Services" && <Services />}
      {currentPage === "Blog" && <Blog />}

      <Footer />
    </>
  );
}
