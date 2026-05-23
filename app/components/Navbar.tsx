"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Jobs", "About", "Contact"];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
      <div className="flex justify-between items-center px-6 md:px-10 py-4 max-w-7xl mx-auto">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          
          {/* Logo Image */}
          <img
            src="/logo.png"
            alt="SmartHire Logo"
            className="w-20 h-30 object-contain"
          />

          {/* Brand Name */}
          <h1 className="text-xl font-bold text-gray-800">
            Smart<span className="text-blue-600">Hire</span>
          </h1>
        </div>


        {/* Buttons */}
        <div className="hidden md:flex gap-3">
          <Link href="/auth/login">
             <button className="px-4 py-2 border rounded-xl hover:bg-gray-100 transition">
                Login
            </button>
          </Link>

          <Link href="/auth/register">
            <button className="px-5 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl shadow hover:scale-105 transition">
              Register
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          {links.map((link, i) => (
            <a key={i} href="#" className="block text-gray-700">
              {link}
            </a>
          ))}

          <div className="flex flex-col gap-3 pt-4">
            <Link href="/auth/login">
              <button className="border py-2 rounded-lg w-full">
                Login
              </button>
            </Link>
            
            <Link href="/auth/register">
              <button className="bg-orange-500 text-white py-2 rounded-lg w-full">
                Register
              </button>
            </Link>
            
          </div>
        </div>
      )}
    </nav>
  );
}