import { projects } from "../data/portfolioData"

function Projects() {
  return (
    <section id="projects" className="section-padding bg-dark-800">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Projects</span>
          <h2 className="text-4xl font-bold text-white mt-3">What I Have Built</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">Here are my three main projects. Each one is live and the source code is available on GitHub.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="dark-card flex flex-col">

              <div className={"bg-gradient-to-br " + project.color + " rounded-xl h-48 flex items-center justify-center mb-6"}>
                <span className="text-7xl">{project.icon}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

              <div className="mb-6">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">Key Features</p>
                <ul className="space-y-1">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="bg-dark-600 text-accent-400 text-xs font-semibold px-3 py-1 rounded-full border border-dark-500">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto">
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex-1 bg-accent-500 text-white py-2.5 rounded-xl text-sm font-semibold text-center hover:bg-accent-600 transition-colors duration-200">
                  Live Demo
                </a>
                <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex-1 border border-dark-500 text-gray-400 py-2.5 rounded-xl text-sm font-semibold text-center hover:border-accent-500 hover:text-accent-400 transition-all duration-200">
                  GitHub
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects