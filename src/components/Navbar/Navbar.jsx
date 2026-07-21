import React, { useState } from "react";
import Logo from "../../assets/logo.png";

const Navbarlinks = [
  { id: 1, title: "Inicio", targetId: "inicio" },
  { id: 2, title: "Servicios", targetId: "servicios" },
  { id: 3, title: "Método", targetId: "metodo" },
  { id: 4, title: "Equipo Experto", targetId: "equipo" },
  { id: 5, title: "Contacto", targetId: "contacto" },
];

const NavbarRedes = [
  {
    id: 1,
    title: "Instagram",
    link: "https://instagram.com",
    icon: "bi bi-instagram",
  },
  {
    id: 2,
    title: "Tiktok",
    link: "https://tiktok.com",
    icon: "bi bi-tiktok",
  },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center sm:px-12 sm:py-6 px-4 py-3">
        {/* Logo Navbar */}
        <div>
          <a href="#inicio" onClick={(e) => handleNavClick(e, "inicio")}>
            <img
              src={Logo}
              alt="Logo del sitio"
              className="h-14 w-auto max-w-none object-contain block cursor-pointer"
            />
          </a>
        </div>

        {/* Navegación Hamburguesa */}
        <button onClick={toggleMenu} className="md:hidden text-azul-experto">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Navegación desktop */}
        <div className="hidden md:block">
          <ul className="flex sm:space-x-8 space-x-4">
            {Navbarlinks.map((link) => (
              <li key={link.id}>
                <a
                  className="text-azul-experto hover:text-verde-experto sm:text-lg text-sm font-medium transition-colors duration-200 cursor-pointer"
                  href={`#${link.targetId}`}
                  onClick={(e) => handleNavClick(e, link.targetId)}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Redes Sociales desktop */}
        <div className="hidden md:block">
          <ul className="flex space-x-4">
            {NavbarRedes.map((link) => (
              <li key={link.id}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform duration-300 transform hover:scale-125"
                  href={link.link}
                >
                  <i
                    className={`${link.icon} sm:text-2xl text-azul-experto hover:text-verde-experto text-lg transition-all duration-300`}
                  ></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Navegación mobile */}
      <div
        className={`md:hidden absolute w-full bg-blue-950 transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <ul className="flex flex-col px-4 py-2">
          {Navbarlinks.map((link) => (
            <li key={link.id} className="py-2 text-center">
              <a
                className="text-white hover:text-verde-experto sm:text-lg text-sm font-medium transition-colors duration-200 cursor-pointer"
                href={`#${link.targetId}`}
                onClick={(e) => handleNavClick(e, link.targetId)}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <ul className="flex space-x-4 px-4 py-2 border-t border-blue-900 justify-center">
          {NavbarRedes.map((link) => (
            <li key={link.id}>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
                href={link.link}
                onClick={() => setIsOpen(false)}
              >
                <i
                  className={`${link.icon} sm:text-2xl text-white hover:text-verde-experto text-lg transition-all duration-300`}
                ></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;