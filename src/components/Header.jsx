import React, { useEffect, useState } from "react";
import "./Header.css";
import { FaMapMarkerAlt, FaStar, FaCalendarAlt, FaBars } from "react-icons/fa";
import { MdAttractions, MdRestaurant } from "react-icons/md";
import MenuDrawer from "./MenuDrawer";

// ✅ Local logo import
import WonderlaLogo from "../Wonderla_logo.svg";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // 🌟 Handle floating header scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🏞 PARK LOCATIONS (using Wonderla.com image URLs)
  const parkLocations = [
    {
      name: "Kochi",
      image: "https://www.wonderla.com/assets/images/location/kochi-thumb.jpg",
      link: "https://www.wonderla.com/kochi/",
    },
    {
      name: "Bengaluru",
      image: "https://www.wonderla.com/assets/images/location/bangalore-thumb.jpg",
      link: "https://www.wonderla.com/bangalore/",
    },
    {
      name: "Hyderabad",
      image: "https://www.wonderla.com/assets/images/location/hyderabad-thumb.jpg",
      link: "https://www.wonderla.com/hyderabad/",
    },
    {
      name: "Bhubaneswar",
      image: "https://www.wonderla.com/assets/images/location/bhubaneswar-thumb.jpg",
      link: "https://www.wonderla.com/bhubaneswar/",
    },
  ];

  // 🏨 RESORTS (using Wonderla.com image URLs)
  const resorts = [
    {
      name: "Resort",
      image: "https://www.wonderla.com/assets/images/resorts/resort-thumb.jpg",
      link: "https://www.wonderla.com/resorts/",
    },
    {
      name: "The Isle",
      image: "https://www.wonderla.com/assets/images/resorts/the-isle-thumb.jpg",
      link: "https://www.wonderla.com/resorts/the-isle/",
    },
  ];

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          {/* 🟡 Wonderla Logo */}
          <div
            className="logo"
            onClick={() => window.open("https://www.wonderla.com", "_blank")}
          >
            <img
              src={WonderlaLogo}
              alt="Wonderla Logo"
              className="wonderla-logo"
            />
          </div>

          {/* 🌈 NAV LINKS */}
          <nav className="nav-links">
            {/* PARK Dropdown */}
            <div
              className="nav-item dropdown"
              onMouseEnter={() => setActiveDropdown("park")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a href="#">
                <FaMapMarkerAlt className="nav-icon" /> PARK
              </a>
              {activeDropdown === "park" && (
                <div className="dropdown-menu">
                  {parkLocations.map((loc, i) => (
                    <a
                      key={i}
                      href={loc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dropdown-item"
                    >
                      <img src={loc.image} alt={loc.name} />
                      <span>{loc.name}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* RESORTS Dropdown */}
            <div
              className="nav-item dropdown"
              onMouseEnter={() => setActiveDropdown("resorts")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a href="#">
                <MdAttractions className="nav-icon" /> RESORTS
              </a>
              {activeDropdown === "resorts" && (
                <div className="dropdown-menu">
                  {resorts.map((res, i) => (
                    <a
                      key={i}
                      href={res.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dropdown-item"
                    >
                      <img src={res.image} alt={res.name} />
                      <span>{res.name}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Regular Links */}
            <a
              href="https://www.wonderla.com/offers/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaStar className="nav-icon" /> OFFERS
            </a>
            <a
              href="https://www.wonderla.com/rides/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MdAttractions className="nav-icon" /> RIDES
            </a>
            <a
              href="https://www.wonderla.com/restaurants/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MdRestaurant className="nav-icon" /> RESTAURANTS
            </a>
            <a
              href="https://www.wonderla.com/events/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaCalendarAlt className="nav-icon" /> EVENTS
            </a>
          </nav>

          {/* 🎟️ RIGHT SIDE BUTTONS */}
          <div className="right-side">
            <button
              className="login-btn"
              onClick={() =>
                window.open("https://www.wonderla.com/login/", "_blank")
              }
            >
              LOGIN
            </button>

            <button
              className="book-btn"
              onClick={() =>
                window.open("https://www.wonderla.com/book-tickets/", "_blank")
              }
            >
              BOOK TICKETS
            </button>

            {/* Hamburger Menu */}
            <div className="menu-icon" onClick={() => setIsMenuOpen(true)}>
              <FaBars />
            </div>
          </div>
        </div>
      </header>

      {/* Menu Drawer */}
      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;
