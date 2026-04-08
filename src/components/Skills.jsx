import { skills } from "../data/portfolioData"

const categories = ["Frontend", "Styling", "Backend", "Tools"]

function Skills() {
  return (
    <section id="skills" className="section-padding" style={{background: "#050b18"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="section-label">Skills</div>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">
            Technologies I use to build fast, scalable and responsive web applications.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs font-black uppercase tracking-widest" style={{color: "#818cf8"}}>{category}</span>
                <div className="flex-1 h-px" style={{background: "linear-gradient(to right, rgba(99,102,241,0.3), transparent)"}}></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {skills.filter((s) => s.category === category).map((skill, i) => (
                  <div key={i} className="glass-card group cursor-default">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.1)"}}>
                        {skill.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm">{skill.name}</div>
                        <div className="text-indigo-400 text-xs font-bold">{skill.level}%</div>
                      </div>
                    </div>
                    <div className="w-full rounded-full h-1" style={{background: "rgba(255,255,255,0.05)"}}>
                      <div className="h-1 rounded-full" style={{width: skill.level + "%", background: "linear-gradient(to right, #6366f1, #3b82f6, #06b6d4)", boxShadow: "0 0 8px rgba(99,102,241,0.5)"}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills;