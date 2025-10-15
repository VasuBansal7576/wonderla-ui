import React from "react";
import "./Header.css";

// Icons
import { FaMapMarkerAlt, FaStar, FaCalendarAlt, FaBars } from "react-icons/fa";
import { MdAttractions, MdRestaurant } from "react-icons/md";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div
          className="logo"
          onClick={() => window.open("https://www.wonderla.com", "_blank")}
        >
          <img
            src="https://www.wonderla.com/assets/images/logo.png"
            alt="Wonderla Logo"
          />
        </div>

       
        <nav className="nav-links">
          <a
            href="https://www.wonderla.com/#locations"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaMapMarkerAlt className="nav-icon" /> LOCATIONS
          </a>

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

        <div className="right-side">
          <button
            className="book-btn"
            onClick={() =>
              window.open("https://www.wonderla.com/book-tickets/", "_blank")
            }
          >
            BOOK TICKETS
          </button>

          
          <div className="menu-icon">
            <FaBars />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
