import React from "react";
import "./CarouselControls.css";

export default function CarouselControls({ onPrev, onNext }) {
  return (
    <div className="carousel-controls">
      <button className="ctrl prev" onClick={onPrev} aria-label="previous">‹</button>
      <button className="ctrl next" onClick={onNext} aria-label="next">›</button>
    </div>
  );
}



