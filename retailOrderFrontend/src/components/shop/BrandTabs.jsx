// brands by category (mock for now)
const brandMap = {
    Pizza: ["All", "Dominos", "Pizza Hut"],
    Bread: ["All", "Harvest", "Britannia"],
    "Cold Drinks": ["All", "Coca Cola", "Pepsi"],
    Snacks: ["All", "Lays", "Kurkure"],
    Biscuits: ["All", "Oreo", "Good Day"],
  };
  
  function BrandTabs({ activeCategory, activeBrand, setActiveBrand }) {
    const brands = brandMap[activeCategory] || ["All"];
  
    return (
      <div className="w-full bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3 overflow-x-auto">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap
                transition-all duration-200
                ${
                  activeBrand === brand
                    ? "bg-green-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-green-100"
                }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    );
  }
  
  export default BrandTabs;