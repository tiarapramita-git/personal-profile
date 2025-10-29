import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB] shadow-sm">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between h-16 md:h-[88px] px-4 sm:px-6 md:px-20">
          {/* Logo */}
          <h1 className="text-lg md:text-2xl font-bold text-gray-800 tracking-tight">My Profile</h1>

          {/* Desktop menu */}
          <ul className="hidden md:flex gap-10 text-base text-gray-700 font-medium items-center">
            <li><a href="#about" className="hover:text-primary transition">About</a></li>
            <li><a href="#skills" className="hover:text-primary transition">Skills</a></li>
            <li><a href="#portfolio" className="hover:text-primary transition">Portfolio</a></li>
            <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="mailto:tiarapramitasari@gmail.com"
              className="inline-flex items-center justify-center px-3 py-2 text-sm font-semibold rounded-md bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white shadow-md hover:opacity-90 transition"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(prev => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={open}
              className="p-2 rounded-md inline-flex items-center justify-center text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {open ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-[#E5E7EB] bg-white">
            <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-20 py-4">
              <ul className="flex flex-col gap-3 text-gray-700 font-medium">
                <li><a href="#about" className="block py-2" onClick={() => setOpen(false)}>About</a></li>
                <li><a href="#skills" className="block py-2" onClick={() => setOpen(false)}>Skills</a></li>
                <li><a href="#portfolio" className="block py-2" onClick={() => setOpen(false)}>Portfolio</a></li>
                <li><a href="#contact" className="block py-2" onClick={() => setOpen(false)}>Contact</a></li>
              </ul>

              <div className="mt-3">
                <a
                  href="mailto:tiarapramitasari@gmail.com"
                  className="block w-full text-center px-4 py-3 rounded-md bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white font-semibold shadow-md"
                  onClick={() => setOpen(false)}
                >
                  Hire Me
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
