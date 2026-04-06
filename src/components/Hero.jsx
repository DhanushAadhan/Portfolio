import { personalInfo } from "../data/portfolioData"

function Hero() {
  const stats = [
    { value: "3", label: "Projects Built" },
    { value: "5+", label: "Technologies" },
    { value: "2025", label: "B.Tech Graduate" },
  ]

  const socialLinks = [
    { label: "GitHub", href: personalInfo.github },
    { label: "LinkedIn", href: personalInfo.linkedin },
    { label: "Email", href: `mailto:${personalInfo.email}` },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark-900">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent-500 rounded-full opacity-5 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl">

          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Open to Work</span>
          </div>

          <p className="text-gray-400 text-xl mb-4">
            Hi there! I am
          </p>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 leading-none">
            <span>{personalInfo.name.split(" ")[0]}</span>
            <span className="block gradient-text">
              {personalInfo.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-0.5 bg-accent-500"></div>
            <p className="text-accent-400 text-xl font-semibold">
              {personalInfo.title}
            </p>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl">
            {personalInfo.about}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#projects" className="btn-primary text-base px-8 py-4">
              View My Projects
            </a>
            <a href="#contact" className="btn-outline text-base px-8 py-4">
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 mb-16">
            <span className="text-gray-500 text-sm">Find me on:</span>
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex gap-12 pt-8 border-t border-dark-600">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-600 text-xs">Scroll down</span>
        <div className="text-gray-600 text-xl">↓</div>
      </div>

    </section>
  )
}

export default Hero;