import { personalInfo } from "../data/portfolioData"

function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-600 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <div className="bg-accent-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
              DA
            </div>
            <span className="font-bold text-white">{personalInfo.name}</span>
          </div>

          <p className="text-gray-500 text-sm">Built with React + Vite + Tailwind CSS</p>

          <div className="flex items-center gap-6">
            <a href="https://github.com/DhanushAadhan" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-accent-400 text-sm transition-colors duration-200">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/dhanush-aadhan" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-accent-400 text-sm transition-colors duration-200">
              LinkedIn
            </a>
            <a href="mailto:dhanushaadhan@gmail.com" className="text-gray-500 hover:text-accent-400 text-sm transition-colors duration-200">
              Email
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer