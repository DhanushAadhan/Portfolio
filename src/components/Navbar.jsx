import { useState, useEffect } from "react"
import { personalInfo } from "../data/portfolioData"

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark-800/95 backdrop-blur-md border-b border-dark-600 shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          <a href="#home" className="flex items-center gap-2">
            <div className="bg-accent-500 text-white w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm">
              DA
            </div>
            <span className="font-bold text-lg text-white">
              {personalInfo.name.split(" ")[0]}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href={`mailto:${personalInfo.email}`} className="btn-primary text-sm py-2">
              Hire Me
            </a>
          </div>

          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <span className="text-xl font-bold">X</span>
            ) : (
              <div className="flex flex-col gap-1.5">
                <div className="w-5 h-0.5 bg-gray-400"></div>
                <div className="w-5 h-0.5 bg-gray-400"></div>
                <div className="w-5 h-0.5 bg-gray-400"></div>
              </div>
            )}
          </button>

        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-dark-800 border-t border-dark-600 px-6 py-6">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-accent-400 font-medium transition-colors duration-200">
                {link.label}
              </a>
            ))}
            <a href={`mailto:${personalInfo.email}`} className="btn-primary w-full justify-center mt-2">
              Hire Me
            </a>
          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar;