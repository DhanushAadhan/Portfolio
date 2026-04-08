import { useState, useEffect } from "react"
import { personalInfo } from "../data/portfolioData"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={{background: scrolled ? "rgba(3,7,18,0.9)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none"}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          <a href="#home" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 0 20px rgba(99,102,241,0.4)"}}>
              DA
            </div>
            <span className="font-bold text-white">{personalInfo.name.split(" ")[0]}</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-gray-400 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-200 text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200">
              GitHub
            </a>
            <a href={`mailto:${personalInfo.email}`} className="btn-primary py-2 px-5">
              Hire Me ✨
            </a>
          </div>

          <button className="md:hidden text-gray-400 hover:text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <span className="text-xl">✕</span>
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
        <div className="md:hidden px-6 py-6" style={{background: "rgba(3,7,18,0.95)", borderTop: "1px solid rgba(255,255,255,0.05)"}}>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white font-medium transition-colors duration-200 py-1">
                {link.label}
              </a>
            ))}
            <a href={`mailto:${personalInfo.email}`} className="btn-primary justify-center mt-2">
              Hire Me ✨
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar;