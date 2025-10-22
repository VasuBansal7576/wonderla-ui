import React, { useState } from "react";
import "./RidesSection.css";
import ridesData from "../data/ridesData";
import CategorySidebar from "./CategorySidebar";

const RidesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRides =
    selectedCategory === "All"
      ? ridesData
      : ridesData.filter((ride) => ride.category === selectedCategory);

  return (
    <section className="rides-section">
      <CategorySidebar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="rides-content">
        <h2 className="section-title">OUR ICONIC RIDES</h2>
        <div className="rides-container">
          {filteredRides.map((ride, index) => (
            <div key={index} className="ride-card">
              <div
                className="ride-header"
                style={{ backgroundColor: ride.color }}
              >
                <h3>{ride.name}</h3>
              </div>
              <div className="ride-info">
                <h4>{ride.name}</h4>
                <p className="location">{ride.location}</p>
                <p className="desc">{ride.description}</p>
                <a
                  href={ride.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ride-btn"
                >
                  RIDE DETAILS
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="explore-wrapper">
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
