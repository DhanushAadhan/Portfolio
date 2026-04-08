import { personalInfo } from "../data/portfolioData"

const highlights = [
  { icon: "🎓", title: "B.Tech Graduate", desc: "Computer Science & Engineering with AI specialization from Bharath University, 2025" },
  { icon: "⚛️", title: "React Developer", desc: "Building modern web apps with React, Vite, Tailwind CSS and React Router" },
  { icon: "🐍", title: "Python Certified", desc: "Completed full Python course at Besant Technologies, Chennai" },
  { icon: "📍", title: "Based in Chennai", desc: "Actively seeking frontend developer opportunities in Chennai" },
]

function About() {
  return (
    <section id="about" className="section-padding" style={{background: "#0d1117"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-4">
            <div className="w-8 h-px bg-indigo-500"></div>
            About Me
            <div className="w-8 h-px bg-indigo-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="premium-card glow-border mb-8">
              <div className="flex items-center gap-5 mb-8 pb-6 border-b border-gray-800">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-2xl text-white flex-shrink-0" style={{background: "linear-gradient(135deg, #6366f1, #3b82f6)"}}>
                  DA
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{personalInfo.name}</h3>
                  <div className="text-indigo-400 font-semibold mb-1">{personalInfo.title}</div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                    <span>📍</span>
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed mb-4">
                {personalInfo.about}
              </p>
              <p className="text-gray-400 leading-relaxed">
                I completed my B.Tech in Computer Science and Engineering with AI specialization from Bharath University in 2025. After graduation I completed a full Python course at Besant Technologies in Chennai. I am passionate about React development and building real-world projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 border border-gray-700 hover:border-indigo-500 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                📧 Email Me
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 border border-gray-700 hover:border-indigo-500 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                🐙 GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 border border-gray-700 hover:border-indigo-500 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                💼 LinkedIn
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div key={i} className="premium-card group cursor-default">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2 group-hover:text-indigo-400 transition-colors duration-200">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About;