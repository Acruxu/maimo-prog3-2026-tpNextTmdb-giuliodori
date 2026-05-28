"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar = () => {
  const links = ["Tendencias", "Populares", "Estrenos"];

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-black/60 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }
      `}
    >
      <nav className="px-4 md:px-8 py-2 flex justify-between items-center">
        <Link href="/">
          <Image
            src="/assets/images/logoPeli.png"
            width={150}
            height={150}
            alt="Logo"
            className="w-[100px] md:w-[150px] h-auto"
          />
        </Link>

        <ul className="hidden md:flex gap-8 text-sm lg:text-base">
          {links.map((item) => (
            <li
              key={item}
              className="hover:text-[#E8D8B5] transition duration-300 cursor-pointer"
            >
              <Link href={`#${item.toLowerCase()}`}>{item}</Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl"
        >
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div
          className="
            md:hidden
            bg-black/90 backdrop-blur-md
            border-t border-white/10
            flex flex-col items-center
            gap-6 py-6
          "
        >
          {links.map((item) => (
            <Link
              key={item}
              href="/"
              onClick={() => setMenuOpen(false)}
              className="
                text-white text-lg
                hover:text-[#E8D8B5]
                transition duration-300
              "
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;