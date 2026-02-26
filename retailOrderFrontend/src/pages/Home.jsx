import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import CategoryTabs from "../components/shop/CategoryTabs";
import BrandTabs from "../components/shop/BrandTabs";
import ProductCard from "../components/shop/ProductCard";
import CartSidebar from "../components/cart/CartSidebar";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Pizza");
  const [activeBrand, setActiveBrand] = useState("All");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const categories = [
    "All",
    "Pizza",
    "Bread",
    "Cold Drinks",
    "Snacks",
    "Biscuits",
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        cartCount={0}
        onLogout={handleLogout}
      />

      {/* Category Tabs */}
      <CategoryTabs
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Brand Tabs */}
      <BrandTabs
        activeCategory={activeCategory}
        activeBrand={activeBrand}
        setActiveBrand={setActiveBrand}
      />

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Products */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard />
        </div>

        {/* Cart */}
        <CartSidebar />
      </div>
    </div>
  );
}