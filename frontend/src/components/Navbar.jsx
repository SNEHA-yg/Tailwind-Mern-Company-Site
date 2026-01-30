import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Brand */}
        <div className="flex flex-col leading-tight">
          <span className="text-xl font-bold text-indigo-700">
            XYP QUANTUM AI
          </span>
          <span className="text-xs text-gray-500">
            We don’t build apps. We build intelligence.
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-gray-700 font-medium">
          <a href="#products" className="hover:text-indigo-600 transition">Products</a>
          <a href="#solutions" className="hover:text-indigo-600 transition">Solutions</a>
          <a href="#technology" className="hover:text-indigo-600 transition">Technology</a>
          <a href="#partners" className="hover:text-indigo-600 transition">Partners</a>
          <a href="#careers" className="hover:text-indigo-600 transition">Careers</a>
          <a href="#about" className="hover:text-indigo-600 transition">About</a>

          {/* CTA */}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow"
          >
            Contact
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 px-6 py-6 space-y-4 text-gray-700 font-medium">
          <a href="#products" onClick={() => setOpen(false)} className="block">Products</a>
          <a href="#solutions" onClick={() => setOpen(false)} className="block">Solutions</a>
          <a href="#technology" onClick={() => setOpen(false)} className="block">Technology</a>
          <a href="#partners" onClick={() => setOpen(false)} className="block">Partners</a>
          <a href="#careers" onClick={() => setOpen(false)} className="block">Careers</a>
          <a href="#about" onClick={() => setOpen(false)} className="block">About</a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-block mt-4 px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
