
import React from "react";

const categories = [
  "All",
  "Brownie",
  "Waffles",
  "Cookie Pie",
  "Mojito",
  "Chicken Nuggets",
  "Loaded Chicken",
  "Shawarma",
  "Burger"
];

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="category-filters">
      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category ? "filter active" : "filter"
          }
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
