import React from 'react';

const FilterBar = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap gap-3 py-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`
            px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300
            ${selectedCategory === category
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20 scale-105 border-transparent'
              : 'glass-panel text-theme-secondary hover:text-theme-primary hover:border-theme-muted'}
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
