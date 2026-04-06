import { personalInfo } from "../data/portfolioData"

const highlights = [
  { icon: "🎓", title: "B.Tech Graduate", desc: "Computer Science and Engineering with AI specialization from Bharath University" },
  { icon: "⚛️", title: "React Developer", desc: "Specialized in building modern web apps using React, Vite and Tailwind CSS" },
  { icon: "🐍", title: "Python Certified", desc: "Completed full Python course at Besant Technologies, Chennai" },
  { icon: "📍", title: "Based in Chennai", desc: "Actively looking for frontend developer opportunities in Chennai" },
]

const socialLinks = [
  { label: "Email", href: "mailto:dhanushaadhan@gmail.com" },
  { label: "GitHub", href: "https://github.com/DhanushAadhan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanush-aadhan" },
]

function About() {
  return (
    <section id="about" className="section-padding bg-dark-800">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">About Me</span>
          <h2 className="text-4xl font-bold text-white mt-3">Who I Am</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="bg-dark-700 border border-dark-500 rounded-2xl p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-accent-500 text-white w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl">
                  DA
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{personalInfo.name}</h3>
                  <p className="text-accent-400 font-medium">{personalInfo.title}</p>
                  <p className="text-gray-500 text-sm">{personalInfo.location}</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">{personalInfo.about}</p>
              <p className="text-gray-400 leading-relaxed">
                I completed my B.Tech in Computer Science and Engineering with AI specialization from Bharath University in 2025. After graduation I completed a full Python course at Besant Technologies in Chennai. I am now focused on building real world React projects to grow as a frontend developer.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((item, i) => (
                <a key={i} href={item.href} target="_blank" rel="noreferrer" className="bg-dark-700 border border-dark-500 text-gray-400 hover:text-accent-400 hover:border-accent-500 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div key={i} className="dark-card">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About