import { useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("M");

  // fallback if no product passed yet
  if (!product) {
    return (
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="text-gray-400">Product coming soon...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      {/* Image */}
      <img
        src={product.image || "https://via.placeholder.com/200"}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg"
      />

      {/* Name */}
      <h3 className="font-semibold mt-3">{product.name}</h3>

      {/* Price */}
      <p className="text-green-600 font-bold">₹{product.price}</p>

      {/* Size selector */}
      <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="w-full mt-2 border rounded-lg px-2 py-1"
      >
        <option value="S">Small</option>
        <option value="M">Medium</option>
        <option value="L">Large</option>
      </select>

      {/* Quantity */}
      <div className="flex items-center gap-2 mt-2">
        <button
          onClick={() => setQty(Math.max(1, qty - 1))}
          className="px-2 bg-gray-200 rounded"
        >
          -
        </button>
        <span>{qty}</span>
        <button
          onClick={() => setQty(qty + 1)}
          className="px-2 bg-gray-200 rounded"
        >
          +
        </button>
      </div>

      {/* Add to cart */}
      <button
        onClick={() =>
          onAdd &&
          onAdd({
            ...product,
            quantity: qty,
            size,
          })
        }
        className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}