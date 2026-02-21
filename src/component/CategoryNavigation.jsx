import React, { useState } from "react";

export function CategoryNavigation({ onCategoryClick }) {
  const categories = [
    "Shirts",
    "Pants",
    "Accessories",
    "Mobiles",
    "Mobile Accessories",
  ];

  const [activeCategory, setActiveCategory] = useState("Shirts");

  const handleClick = (category) => {
    setActiveCategory(category);
    onCategoryClick(category);
  };

  return (
    <nav className="w-full">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleClick(category)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition 
              ${
                activeCategory === category
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
          >
            {category}
          </button>
        ))}

      </div>
    </nav>
  );
}