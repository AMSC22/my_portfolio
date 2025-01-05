import React, { useState, useEffect } from 'react';
import logo from "../assets/Images/logo.webp"

const Header = () => {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState(""); // Garde la section active

  // Fonction pour détecter la section active en fonction du défilement
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop - 50 && window.scrollY < sectionTop + sectionHeight) {
          currentSection = section.getAttribute("id");
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fonction pour un défilement fluide
  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-800 via-blue-600 to-blue-800 text-white shadow-md font-futura sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <a href="#home">
            <span className="text-yellow-400 text-3xl">
              <img src={logo}  alt="Logo de A.M.S.C." className="h-20 w-20" loading="lazy"/>
            </span>
          </a>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex flex-wrap items-center space-x-6 text-sm sm:text-base">
          {[
            { name: "À propos", id: "about" },
            { name: "Services", id: "services" },
            { name: "Projets", id: "projets" },
            { name: "Compétences", id: "compétences" },
            { name: "Contact", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`hover:text-yellow-400 transition ${
                activeSection === item.id ? "text-yellow-400" : ""
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Menu Hamburger pour petits écrans */}
        <button
          aria-label="Ouvrir le menu"
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isMenuOpen
                  ? "M6 18L18 6M6 6l12 12" // Croix
                  : "M4 6h16M4 12h16M4 18h16" // Hamburger
              }
            ></path>
          </svg>
        </button>
      </div>

      {/* Menu déroulant pour petits écrans */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 text-white">
          <nav className="flex flex-col space-y-4 px-6 py-4">
            <a href="#about" className="hover:text-yellow-400 transition">
              À propos
            </a>
            <a href="#services" className="hover:text-yellow-400 transition">
              Services
            </a>
            <a href="#projets" className="hover:text-yellow-400 transition">
              Projets
            </a>
            <a href="#compétences" className="hover:text-yellow-400 transition">
              Compétences
            </a>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

