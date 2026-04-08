import { personalInfo } from "../data/portfolioData"

function Footer() {
  return (
    <footer style={{background: "#030712", borderTop: "1px solid rgba(255,255,255,0.04)"}}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)"}}>
              DA
            </div>
            <div>
              <div className="text-white font-bold text-sm">{personalInfo.name}</div>
              <div className="text-gray-600 text-xs">{personalInfo.title} · Chennai</div>
            </div>
          </div>

          <div className="text-gray-700 text-xs text-center">
            Designed and built by{" "}
            <span className="gradient-text font-bold">{personalInfo.name}</span>
            <br />
            React · Vite · Tailwind CSS · Deployed on Vercel
          </div>

          <div className="flex items-center gap-5">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-indigo-400 text-xs font-medium transition-colors duration-200">
              GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-indigo-400 text-xs font-medium transition-colors duration-200">
              LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className="text-gray-600 hover:text-indigo-400 text-xs font-medium transition-colors duration-200">
              Email
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer;