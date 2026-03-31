import logo from "../assets/logo.png";
import { FaShoppingCart } from "react-icons/fa";

const NavBar = ({carts}) => {

     
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <img
            src={logo}
            alt="logo"
            className="w-10 transition-transform group-hover:scale-110"
          />
          <h2 className="text-2xl font-extrabold bg-linear-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
            Ai Hub
          </h2>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 items-center text-gray-600 font-medium transition-all">
            <li className="hover:text-purple-600 cursor-pointer transition-colors">
              Home
            </li>
            <li className="hover:text-purple-600 cursor-pointer transition-colors">
              About
            </li>
            <li className="hover:text-purple-600 cursor-pointer transition-colors">
              Service
            </li>
            <li className="hover:text-purple-600 cursor-pointer transition-colors">
              Contact
            </li>
          </ul>
        </nav>

        {/* Actions Section */}
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer hover:text-blue-600 transition-colors">
            <FaShoppingCart className="text-2xl text-gray-700 hover:text-inherit" />
            {/* Cart Badge (Optional) */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
              {carts.length}
            </span>
          </div>

          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-md active:scale-95">
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
