import React from "react";

const Cart = ({ carts }) => {
  const totalPrice = carts.reduce((sum, cart) => sum + cart.price, 0);
  console.log(carts);
  return (
    <div className="space-y-5 max-w-7xl mx-auto my-20">
      {carts.map((cart, id) => (
        <div
          key={id}
          className="flex items-center justify-between bg-gradient-to-r from-white to-gray-50 border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          {/* Left */}
          <div className="flex items-center gap-4">
            <img
              src={cart.image}
              alt="img"
              className="w-16 h-16 rounded-xl object-cover border"
            />

            <div>
              <h2 className="font-semibold text-lg text-gray-800">
                {cart.title}
              </h2>
              <p className="text-sm text-gray-500 line-clamp-2">
                {cart.description}
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="text-right space-y-1">
            <h2 className="font-bold text-xl text-blue-600">${cart.price}</h2>
            <p className="text-xs text-gray-400">per month</p>

            {/* Button */}
            <button className="mt-2 px-3 py-1 text-sm bg-red-100 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition">
              Remove
            </button>
          </div>
        </div>
      ))}

      <div
        className="flex justify-between items-center p-8 bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
      >
        <h2 className="text-3xl font-semibold text-gray-300">Total</h2>

        <h2 className="text-2xl font-bold text-green-400">${totalPrice}</h2>
      </div>
    </div>
  );
};

export default Cart;
