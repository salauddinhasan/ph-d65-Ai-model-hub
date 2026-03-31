import React, { useState } from "react";
import { toast } from "react-toastify";

const CardStore = ({ card, carts, setCarts }) => {
  const [isSub, setIsSub] = useState(false);

  const handleSubscribe = () => {
    if (carts.find(i => i.id === card.id)) return toast.error('Already in Cart');
    
    setIsSub(true);
    setCarts([...carts, card]);
    toast.success('Added to Cart');
  };

 
  const btnStyle = isSub 
    ? "bg-emerald-50 text-emerald-600 cursor-default" 
    : "bg-purple-600 hover:bg-purple-700 text-white active:scale-95 shadow-md hover:shadow-purple-300";

  return ( 
    <div className="group bg-white border border-purple-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="bg-gradient-to-br from-purple-50 via-indigo-50 to-white p-8 flex justify-center relative overflow-hidden">
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-200/30 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700"></div>
        <img src={card.image} alt={card.title} className="h-48 w-full object-contain group-hover:scale-110 z-10 transition-all" />
        {card.status && <span className="absolute top-4 right-4 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-lg uppercase">{card.status}</span>}
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 group-hover:text-purple-600 transition-colors">{card.title}</h2>
          <p className="text-slate-500 text-sm line-clamp-2">{card.description}</p>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-black text-slate-900">${card.price}</span>
          <span className="text-slate-400 text-sm font-medium">/month</span>
        </div>

        <button onClick={handleSubscribe} disabled={isSub} className={`w-full font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all ${btnStyle}`}>
          {isSub ? <><span className="text-lg">✓</span> Subscribed</> : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default CardStore;