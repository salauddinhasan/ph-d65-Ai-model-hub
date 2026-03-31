import React from "react";
import bannerImg from "../assets/banner.png";

const Banner = () => {
  return (
    <div className="relative min-h-[80vh] flex items-center overflow-hidden bg-slate-50">
      {/* Background Decorative Element (Optional) */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-purple-100 border border-purple-200 text-purple-700 text-sm font-semibold px-5 py-2 rounded-full">
            ✨ Frontier AI Models
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
            One Subscription.
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 bg-clip-text text-transparent">
              All the AIs You Need
            </span>
          </h1>

          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            Experience the full spectrum of frontier intelligence — all the most
            advanced AI models, unified under a single, powerful subscription.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-purple-600 hover:bg-purple-700 transition-all px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-purple-200 flex items-center gap-3 group text-white active:scale-95">
              Get Unlimited Access
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </button>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium text-slate-500 pt-6">
            <div className="flex items-center gap-1.5">
              <span className="text-purple-600">✓</span> 50+ Frontier Models
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-purple-600">✓</span> No Usage Limits
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-purple-600">✓</span> Cancel Anytime
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative group">
            {/* Background Glow for Image */}
            <div className="absolute inset-0 bg-purple-400 blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity"></div>

            <img
              className="relative h-[450px] w-auto object-contain drop-shadow-2xl rounded-3xl animate-float"
              src={bannerImg}
              alt="AI Models Banner"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
