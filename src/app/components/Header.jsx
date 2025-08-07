// "use client";
// import Image from "next/image";
// import { useState } from "react";
// import { FiMenu, FiX } from "react-icons/fi";
// import { headerlogo } from "../../../public/Image";
// import Link from "next/link";

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="fixed top-0 left-0 w-full z-50 bg-white text-[#B6986C]">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
//         {/* Logo */}
//         <Image
//           src={headerlogo}
//           alt="Logo"
//           width={100}
//           className="h-25"
//         />

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-8 font-medium text-lg">
//           <Link href="/" className="hover:text-gray-300 transition">Home</Link>
//           <Link href="/about" className="hover:text-gray-300 transition">About</Link>
//           <a href="#" className="hover:text-gray-300 transition">Gallery</a>
//           <a href="#" className="hover:text-gray-300 transition">Our Story</a>
//           <Link href="/contactus" className="hover:text-gray-300 transition">Contact</Link>
//         </nav>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden">
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="text-2xl focus:outline-none"
//           >
//             {menuOpen ? <FiX /> : <FiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu Dropdown with Animation */}
//       <div
//         className={`md:hidden bg-[#F9F0E3] text-black absolute left-0 w-full overflow-hidden transition-all duration-500 ease-in-out ${
//           menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <nav className="flex flex-col items-center space-y-4 py-6 text-lg font-medium">
//           <a href="#" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Home</a>
//           <a href="#" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>About</a>
//           <a href="#" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Gallery</a>
//           <a href="#" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Our Story</a>
//           <a href="#" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Contact</a>
//         </nav>
//       </div>
//     </header>
//   );
// }












"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { headerlogo, whitelogo } from "../../../public/Image";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md text-[#B6986C]" : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
        {/* Logo */}
        <Image src={isScrolled ? headerlogo : whitelogo} alt="Logo" width={100} className="h-25" />
 

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 font-medium text-lg">
          <Link href="/" className="hover:text-[#B6986C] transition">Home</Link>
          <Link href="/our-story" className="hover:text-[#B6986C] transition">Our Story</Link>
          <Link href="/accommodations" className="hover:text-[#B6986C] transition">Accommodations</Link>
          <Link href="/nearby-places" className="hover:text-[#B6986C] transition">Nearby Places</Link>
          <Link href="/contactus" className="hover:text-[#B6986C] transition">Contact</Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl focus:outline-none"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden bg-[#F9F0E3] text-black absolute left-0 w-full overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center space-y-4 py-6 text-lg font-medium">
          <Link href="/" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/our-story" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Our Story</Link>
          <Link href="/accommodations" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Accommodations</Link>
          <Link href="/nearby-places" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Nearby Places</Link>
          <Link href="/contactus" className="hover:text-black/70 transition" onClick={() => setMenuOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

