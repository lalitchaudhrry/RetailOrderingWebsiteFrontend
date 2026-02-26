const categories = [
    "All",
    "Pizza",
    "Bread",
    "Cold Drinks",
    "Snacks",
    "Biscuits",
  ];
  
  function CategoryTabs({ activeCategory, setActiveCategory }) {
    return (
      <div className="w-full bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                transition-all duration-200
                ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow"
                    : "bg-white text-gray-700 hover:bg-blue-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    );
  }
  
  export default CategoryTabs;