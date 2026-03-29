import React, { useState } from "react";

const CardStore = ({card , carts, setCarts}) => {
  const [isSubscribe, setIsSubscribe] = useState(false);

  const handleSubscribeBtn = () => {
   setIsSubscribe(true)
   setCarts([...carts, card])
  } 
 

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 flex justify-center relative">
        <img
          src={card.image}
          alt={card.title}
          className="h-52 object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Optional Floating Badge (Top Right) */}
        {card.status && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-sm px-3 py-1 rounded-full shadow">
            {card.status}
          </span>
        )}
      </div>

      {/* Status below image */}
      {card.status && (
        <div className="px-6 pt-4">
          <span className="inline-block bg-red-100 text-red-500 text-xs font-semibold px-3 py-1 rounded-full">
            {card.status}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 group-hover:text-red-500 transition">
          {card.title}
        </h2>

        <p className="text-gray-500 text-sm leading-relaxed">
          {card.description}
        </p>

        <div className="flex items-end gap-1">
          <span className="text-3xl font-bold text-red-500">${card.price}</span>
          <span className="text-gray-400 text-sm">/month</span>
        </div>

        <button
          onClick={handleSubscribeBtn}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
        >
          {isSubscribe ? "Subscribe" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default CardStore;
