export default function CartSidebar({
    cart = [],
    increaseQty,
    decreaseQty,
    removeItem,
  }) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-4 h-fit">
        <h2 className="text-lg font-bold mb-4">🛒 Cart</h2>
  
        {cart.length === 0 ? (
          <p className="text-gray-400">Cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="border-b py-2 flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity}
                </p>
              </div>
  
              <button
                onClick={() => removeItem && removeItem(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    );
  }