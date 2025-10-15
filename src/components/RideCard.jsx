
import React from "react";
import "./RideCard.css";

const RideCard = ({ ride }) => {
  return (
    <div className="ride-card">
      <img src={ride.image} alt={ride.title} className="ride-image" />
      <div className="ride-info">
        <h3>{ride.title}</h3>
        <p className="location">{ride.location}</p>
        <p className="desc">{ride.description}</p>
      </div>
    </div>
  );
};

export default RideCard;
