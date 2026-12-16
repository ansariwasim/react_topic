
import React, { useState } from "react";
import {Link} from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-500">
          MyWebsite
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to='/' className="hover:text-blue-400 transition">Home</Link>
          {/* <a href="/" >Home</a> */}
          <Link to="/about" className="hover:text-blue-400 transition">About</Link>
          <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>
          <Link to="/product" className="hover:text-blue-400 transition">Product</Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-5 pb-5">
          <Link to="/" className="hover:text-blue-400 transition">Home</Link>
          <Link to="/about" className="hover:text-blue-400 transition">About</Link>
          <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>
            <Link to="/product" className="hover:text-blue-400 transition">Product</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
