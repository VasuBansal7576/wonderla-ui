import React, { useState } from "react";
import "./MenuDrawer.css";
import {
  FaTimes,
  FaUmbrellaBeach,
  FaHotel,
  FaGift,
  FaClock,
  FaUsers,
  FaMapMarkedAlt,
  FaInfoCircle,
  FaLink,
  FaPhoneAlt,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

// ✅ Import local Wonderla logo
import WonderlaLogo from "../Wonderla_logo.svg";

const MenuDrawer = ({ isOpen, onClose }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (section) => {
    setOpenDropdown(openDropdown === section ? null : section);
  };

  const mainLinks = [
    {
      id: "parks",
      icon: <FaUmbrellaBeach />,
      title: "Parks",
      desc: "Explore your favourite Wonderla Park",
      link: "https://www.wonderla.com/parks/",
      subItems: [
        {
          name: "Bengaluru",
          image:
            "https://www.wonderla.com/assets/images/location/bangalore-thumb.jpg",
          link: "https://www.wonderla.com/bangalore/",
        },
        {
          name: "Kochi",
          image:
            "https://www.wonderla.com/assets/images/location/kochi-thumb.jpg",
          link: "https://www.wonderla.com/kochi/",
        },
        {
          name: "Hyderabad",
          image:
            "https://www.wonderla.com/assets/images/location/hyderabad-thumb.jpg",
          link: "https://www.wonderla.com/hyderabad/",
        },
        {
          name: "Bhubaneswar",
          image:
            "https://www.wonderla.com/assets/images/location/bhubaneswar-thumb.jpg",
          link: "https://www.wonderla.com/bhubaneswar/",
        },
      ],
    },
    {
      id: "resorts",
      icon: <FaHotel />,
      title: "Resorts",
      desc: "Get a rejuvenating experience at Wonderla Resort",
      link: "https://www.wonderla.com/resorts/",
      subItems: [
        {
          name: "Resort",
          image:
            "https://www.wonderla.com/assets/images/resorts/resort-thumb.jpg",
          link: "https://www.wonderla.com/resorts/",
        },
        {
          name: "The Isle",
          image:
            "https://www.wonderla.com/assets/images/resorts/the-isle-thumb.jpg",
          link: "https://www.wonderla.com/resorts/the-isle/",
        },
      ],
    },
    {
      id: "offers",
      icon: <FaGift />,
      title: "Offers & Combos",
      desc: "Plan the perfect day with exciting offers",
      link: "https://www.wonderla.com/offers/",
    },
    {
      id: "timings",
      icon: <FaClock />,
      title: "Timings And Guidelines",
      desc: "Know the timings and other guidelines",
      link: "https://www.wonderla.com/timings/",
    },
  ];

  const bottomLinks = [
    {
      icon: <FaUsers />,
      title: "Group Booking",
      color: "yellow",
      link: "https://www.wonderla.com/group-booking/",
    },
    {
      icon: <FaUsers />,
      title: "Tour Operator Portal",
      color: "blue",
      link: "https://www.wonderla.com/tour-operator/",
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "How To Reach",
      color: "yellow",
      link: "https://www.wonderla.com/how-to-reach/",
    },
  ];

  const footerLinks = [
    {
      icon: <FaInfoCircle />,
      title: "About Us",
      desc: "Know All About Wonderla",
      link: "https://www.wonderla.com/about-us/",
    },
    {
      icon: <FaLink />,
      title: "Quick Links",
      desc: "Explore all other relevant information here",
      link: "https://www.wonderla.com/contact-us/",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Contact Us",
      desc: "Get in touch with the Wonderla Team",
      link: "https://www.wonderla.com/contact-us/",
    },
  ];

  return (
    <>
      <div
        className={`menu-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      ></div>

      <div className={`menu-drawer ${isOpen ? "open" : ""}`}>
        {/* 🟡 Header with local logo */}
        <div className="drawer-header">
          <img
            src={WonderlaLogo}
            alt="Wonderla Logo"
            className="drawer-logo"
            onClick={() => window.open("https://www.wonderla.com", "_blank")}
          />
          <FaTimes className="close-icon" onClick={onClose} />
        </div>

        <div className="drawer-content">
          {mainLinks.map((item) => (
            <div key={item.id} className="drawer-section">
              <div
                className="drawer-card"
                onClick={() => toggleDropdown(item.id)}
              >
                <div className="drawer-card-icon">{item.icon}</div>
                <div className="drawer-card-text">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                {item.subItems ? (
                  openDropdown === item.id ? (
                    <FaChevronUp className="dropdown-arrow" />
                  ) : (
                    <FaChevronDown className="dropdown-arrow" />
                  )
                ) : null}
              </div>

              {item.subItems && openDropdown === item.id && (
                <div className="dropdown-content">
                  {item.subItems.map((sub, index) => (
                    <a
                      key={index}
                      href={sub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sub-card"
                    >
                      <img src={sub.image} alt={sub.name} />
                      <span>{sub.name}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="drawer-section">
            {bottomLinks.map((btn, index) => (
              <button
                key={index}
                className={`drawer-btn ${
                  btn.color === "yellow" ? "yellow-btn" : "blue-btn"
                }`}
                onClick={() => window.open(btn.link, "_blank")}
              >
                {btn.icon} {btn.title}
              </button>
            ))}
          </div>

          <div className="drawer-footer">
            {footerLinks.map((f, i) => (
              <a
                key={i}
                href={f.link}
                target="_blank"
                rel="noopener noreferrer"
                className="drawer-footer-card"
              >
                <div className="footer-icon">{f.icon}</div>
                <div className="footer-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuDrawer;
