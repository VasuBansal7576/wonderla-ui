import React from "react";
import "./CategorySidebar.css";

const LandIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="8" r="2" />
    <circle cx="8" cy="14" r="2" />
    <circle cx="16" cy="14" r="2" />
    <circle cx="12" cy="18" r="2" />
  </svg>
);

const WaterIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zm0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2z"/>
  </svg>
);

const KidsIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
  </svg>
);

const categories = [
  { name: "Land", count: 72, IconComponent: LandIcon },
  { name: "Water", count: 54, IconComponent: WaterIcon },
  { name: "Kids", count: 35, IconComponent: KidsIcon },
];

const CategorySidebar = ({ selectedCategory, onCategoryChange }) => {
  return (
    <aside className="category-sidebar">
      <div className="yellow-stripe"></div>

      <div className="category-list">
        {categories.map((cat) => {
          const IconComponent = cat.IconComponent;
          const isActive = selectedCategory === cat.name;

          return (
            <div
              key={cat.name}
              className={`category-item ${isActive ? "active" : ""}`}
              onClick={() =>
                onCategoryChange(isActive ? null : cat.name)
              } // Clicking again resets to All
            >
              <div className="icon-circle">
                <IconComponent />
              </div>
              <div className="category-info">
                <h3 className="category-name">{cat.name}</h3>
                <span className="category-count">{cat.count} Rides</span>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default CategorySidebar;
