"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#072E54]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <a href="#">
          <Image
            src="/logo/logo.png"
            alt="The Blueberry"
           width={220}
           height={80}
           className="h-16 w-auto object-contain"
            />
        </a>

        <div className="hidden md:flex gap-10 text-white">
          <a href="#about" className="hover:text-[#D4AF37] transition">About</a>
          <a href="#services" className="hover:text-[#D4AF37] transition">Services</a>
          <a href="#gallery" className="hover:text-[#D4AF37] transition">Gallery</a>
          <a href="#contact" className="hover:text-[#D4AF37] transition">Contact</a>
        </div>
      </div>
    </nav>
  );
}