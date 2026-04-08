import { personalInfo } from "../data/portfolioData"

function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden" style={{background: "#030712"}}>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute" style={{top: "10%", right: "5%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 60%)", borderRadius: "50%"}}></div>
        <div className="absolute" style={{bottom: "10%", left: "0%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 60%)", borderRadius: "50%"}}></div>
        <div className="absolute" style={{top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(99,102,241,0.03) 0%, transparent 70%)", borderRadius: "50%"}}></div>
        <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(rgba(99,102,241,0.08) 1px, transparent 1px)", backgroundSize: "40px 40px"}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold mb-8" style={{background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", color: "#4ade80"}}>
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              Available for Opportunities · Chennai
            </div>

            <div className="text-gray-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Frontend Developer
            </div>

            <h1 className="font-black leading-none mb-6" style={{fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(44px, 7vw, 80px)"}}>
              <span className="text-white">Dhanush</span>
              <br />
              <span className="gradient-text">Aadhan T</span>
            </h1>

            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                <div className="w-2 h-2 rounded-full bg-teal-400"></div>
              </div>
              <span className="text-gray-400 text-sm font-medium">React.js • JavaScript ES6+ • Tailwind CSS</span>
            </div>

            <p className="text-gray-400 leading-relaxed mb-10 max-w-lg" style={{fontSize: "15px"}}>
              {personalInfo.summary}
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a href="#projects" className="btn-primary">
                View Projects →
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-outline">
                GitHub 🐙
              </a>
            </div>

            <div className="flex items-center gap-8 pt-8" style={{borderTop: "1px solid rgba(255,255,255,0.05)"}}>
              {[
                { value: "3+", label: "Projects" },
                { value: "1", label: "Internship" },
                { value: "5+", label: "Technologies" },
                { value: "2025", label: "Graduate" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-black text-2xl gradient-text">{stat.value}</div>
                  <div className="text-gray-600 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-3xl flex items-center justify-center relative" style={{background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(59,130,246,0.05))", border: "1px solid rgba(99,102,241,0.2)", boxShadow: "0 0 80px rgba(99,102,241,0.15)"}}>

                <div className="text-center">
                  <div className="w-24 h-24 rounded-3xl flex items-center justify-center font-black text-3xl text-white mx-auto mb-4" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 0 40px rgba(99,102,241,0.4)"}}>
                    DA
                  </div>
                  <div className="text-white font-bold text-lg mb-1">{personalInfo.name}</div>
                  <div className="text-indigo-400 text-sm font-medium mb-4">{personalInfo.title}</div>
                  <div className="flex gap-2 justify-center flex-wrap px-4">
                    {["React", "JS", "Tailwind", "Vite"].map((tech, i) => (
                      <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.2)"}}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl" style={{background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.2)", animation: "float 4s ease-in-out infinite"}}>
                  ⚛️
                </div>
                <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-2xl flex items-center justify-center text-xl" style={{background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.2)", animation: "float 5s ease-in-out infinite 1s"}}>
                  🚀
                </div>
                <div className="absolute top-1/2 -right-8 w-12 h-12 rounded-2xl flex items-center justify-center text-lg" style={{background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.2)", animation: "float 6s ease-in-out infinite 2s"}}>
                  💡
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="text-gray-700 text-xs tracking-widest uppercase">scroll</div>
        <div className="w-px h-10 animate-pulse" style={{background: "linear-gradient(to bottom, #6366f1, transparent)"}}></div>
      </div>

    </section>
  )
}

export default Hero;