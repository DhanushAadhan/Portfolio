import { education } from "../data/portfolioData"

function Education() {
  return (
    <section id="education" className="section-padding" style={{background: "#030712"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="section-label">Education</div>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
            My <span className="gradient-text">Background</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">

          <div className="absolute left-7 top-8 bottom-8 w-px" style={{background: "linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.1))"}}></div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={edu.id} className="flex gap-6 items-start group">

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center text-xl flex-shrink-0 relative z-10`} style={{boxShadow: "0 0 20px rgba(99,102,241,0.2)"}}>
                  {edu.icon}
                </div>

                <div className="glass-card flex-1 group-hover:border-indigo-500/30 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                      <p className="text-indigo-400 font-semibold text-sm">{edu.field}</p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0 self-start" style={{background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", color: "#818cf8"}}>
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 font-medium text-sm">{edu.institution}</p>
                  {edu.association && (
                    <p className="text-gray-600 text-xs mt-0.5">{edu.association}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Education;