import { skills } from "../data/portfolioData"

const categories = ["Frontend", "Styling", "Tools", "Other"]

function Skills() {
  return (
    <section id="skills" className="section-padding bg-dark-900">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Skills</span>
          <h2 className="text-4xl font-bold text-white mt-3">Technologies I Work With</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">Here are the technologies and tools I use to build modern web applications.</p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-accent-400 font-bold text-sm uppercase tracking-wider">{category}</h3>
                <div className="flex-1 h-px bg-dark-600"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.filter((skill) => skill.category === category).map((skill, i) => (
                  <div key={i} className="dark-card">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <span className="text-white font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-accent-400 font-bold text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-dark-600 rounded-full h-2">
                      <div className="bg-gradient-to-r from-accent-500 to-blue-400 h-2 rounded-full" style={{ width: skill.level + "%" }}></div>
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

export default Skills