import React from "react";

import "./RidesSection.css";
import ridesData from "../data/ridesData";
import CategorySidebar from "./CategorySidebar"; 

const RidesSection = () => {

  return (
    <section className="rides-section">
      
      <CategorySidebar />

      
      <div className="rides-content">
        <h2 className="rides-heading">OUR ICONIC RIDES</h2>

        <div className="rides-carousel">
          {ridesData.map((ride, index) => (
            <div className="ride-card" key={index}>
              <img
                src={ride.image}
                alt={ride.name}
                className="ride-image"
                loading="lazy"
              />
              <div className="ride-card-content">
                <h3 className="ride-title">{ride.name}</h3>
                <p className="ride-location">{ride.location}</p>
                <p className="ride-description">{ride.description}</p>

                {ride.url ? (
                  <a
                    href={ride.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ride-btn"
                  >
                    RIDE DETAILS
                  </a>
                ) : (
                  <button className="ride-btn disabled">RIDE DETAILS</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="explore-btn-wrapper">
          <a
            href="https://www.wonderla.com/rides/"
            target="_blank"
            rel="noopener noreferrer"
            className="explore-btn"
          >
            Explore All Rides!
          </a>
        </div>
      </div>
    </section>
  );
};

export default RidesSection;
