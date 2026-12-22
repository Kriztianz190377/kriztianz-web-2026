import { useState } from "react";
import { navLinks } from "./navbarData";

import { NavbarDesktop } from "./NavbarDesktop";


interface NavbarProps {
  toggleTheme: () => void;
}

export const Navbar = ({ toggleTheme }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (

    <header
      className=" 
      mx-aut w-full
      fixed top-0 z-50 w-full
      border-b border-white/5
      bg-bg/70
      backdrop-blur-xl
      "
    >

      <div
        className="container 
        mx-auto
        flex
        h-20
        max-w-7xl
        items-center
        justify-between
        px-6
        "
      >

        <div className="logo">

          <a href="https://ccldev.com" target="_blank" rel="noopener noreferrer">

            <img
              src="/img/ccl-logo-desktop.webp"
              alt="Logo de ccldev"
              className="w-14"
            />

          </a>

        </div>

       <NavbarDesktop 
       toggleTheme = {toggleTheme}
      />
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="
                          flex
                          md:hidden
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-white/10
                          bg-card
                          p-3
                          "
        >
          ☰
        </button>

      </div>
      {
  isMenuOpen && (

    <div
      className="
      md:hidden
      border-t
      border-white/10
      bg-card
      "
    >

      <nav
        className="
        flex
        flex-col
        gap-6
        px-6
        py-8
        "
      >

        {navLinks.map((link) => (

          <a
            key={link.label}
            href={link.href}
            className="
            text-center
            text-lg
            font-medium
            text-text-secondary
            transition
            hover:text-primary
            "
          >
            {link.label}
          </a>

        ))}

      </nav>

    </div>

  )
}

    </header>
  );
};