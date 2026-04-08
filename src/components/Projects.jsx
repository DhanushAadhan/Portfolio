import { projects } from "../data/portfolioData"

function Projects() {
  return (
    <section id="projects" className="section-padding" style={{background: "#030712"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="section-label">Projects</div>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
            What I Have <span className="gradient-text">Built</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Three production-quality projects — each deployed live on Vercel and open source on GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={project.id} className="glass-card flex flex-col group relative">

              {index === 1 && (
                <div className="absolute -top-px left-0 right-0 h-0.5 rounded-t-2xl" style={{background: "linear-gradient(to right, transparent, #6366f1, #3b82f6, transparent)"}}></div>
              )}

              <div className={`bg-gradient-to-br ${project.gradient} rounded-xl h-48 flex items-center justify-center mb-6 relative overflow-hidden`}>
                <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "16px 16px"}}></div>
                <span className="text-7xl relative z-10">{project.icon}</span>
                <div className="absolute top-3 right-3 flex gap-2">
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white transition-all duration-200 opacity-0 group-hover:opacity-100" style={{background: "rgba(0,0,0,0.4)"}}>
                    ↗
                  </a>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-200">{project.title}</h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-5">{project.description}</p>

              <div className="mb-5">
                <div className="text-gray-700 text-xs font-bold uppercase tracking-wider mb-3">Highlights</div>
                <ul className="space-y-1.5">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-400 text-xs">
                      <div className="w-1 h-1 rounded-full flex-shrink-0 mt-1.5" style={{background: "#6366f1"}}></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full" style={{background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", color: "#818cf8"}}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto">
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl text-xs font-bold text-center text-white transition-all duration-200 hover:opacity-90" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)"}}>
                  Live Demo ↗
                </a>
                <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex-1 py-2.5 rounded-xl text-xs font-bold text-center text-gray-400 transition-all duration-200 hover:text-indigo-400 hover:border-indigo-500/50" style={{border: "1px solid rgba(255,255,255,0.06)"}}>
                  Source Code
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects;