
import type { NavbarProps } from '../../types'
import { navLinks } from './navbarData'


export const NavbarDesktop = ({ toggleTheme }: NavbarProps) => {
  return (
     <nav
              className="
              md:flex
              items-center
              gap-7
              hidden
              
              "
            >
    
              {navLinks.map((link) => (
    
                <a
                  key={link.label}
                  href={link.href}
                  className="
          text-sm
          font-medium
          text-text-secondary
          transition
          duration-300
          hover:text-primary
          "
                >
                  {link.label}
                </a>
    
              ))}
    
              <button
                onClick={toggleTheme}
                className="
                rounded-xl
                border
                border-white/10
                bg-card
                px-4
                py-3
                font-semibold
                text-text-primary
                transition
                duration-300
                hover:-translate-y-1
                hover:scale-105
                "
              >
                🌙 / ☀️
              </button>
    
            </nav>
  )
}
