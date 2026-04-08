import { experience } from "../data/portfolioData"

function Experience() {
  return (
    <section id="experience" className="section-padding" style={{background: "#050b18"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="section-label">Experience</div>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {experience.map((exp) => (
            <div key={exp.id} className="glass-card relative overflow-hidden">

              <div className="absolute top-0 left-0 w-full h-0.5" style={{background: "linear-gradient(to right, #6366f1, #3b82f6, transparent)"}}></div>

              <div className="flex flex-col md:flex-row md:items-start gap-6">

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center text-2xl flex-shrink-0`}>
                  💼
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-3">
                        <span className="text-indigo-400 font-semibold">{exp.company}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-500 text-sm">{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", color: "#818cf8"}}>
                        {exp.type}
                      </span>
                      <span className="text-xs font-medium text-gray-500 px-3 py-1.5 rounded-full" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)"}}></div>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Experience;