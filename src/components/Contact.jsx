import { personalInfo } from "../data/portfolioData"

const contactItems = [
  { icon: "📧", label: "Email", value: "dhanushaadhan@gmail.com", href: "mailto:dhanushaadhan@gmail.com", desc: "Best way to reach me" },
  { icon: "📱", label: "Phone", value: "+91 807 255 7211", href: "tel:+918072557211", desc: "Call me anytime" },
  { icon: "🐙", label: "GitHub", value: "github.com/DhanushAadhan", href: "https://github.com/DhanushAadhan", desc: "View my code" },
  { icon: "💼", label: "LinkedIn", value: "dhanush-aadhan", href: "https://www.linkedin.com/in/dhanush-aadhan", desc: "Connect with me" },
]

function Contact() {
  return (
    <section id="contact" className="section-padding" style={{background: "#050b18"}}>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <div className="section-label">Contact</div>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
            Let us <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            I am actively looking for frontend developer opportunities in Chennai. Open to full-time roles, internships and freelance projects.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <div className="space-y-4">
              {contactItems.map((item, i) => (
                <div key={i} className="glass-card flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all duration-200 group-hover:scale-110" style={{background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.1)"}}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer" className="text-white font-semibold text-sm hover:text-indigo-400 transition-colors duration-200 truncate block">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white font-semibold text-sm">{item.value}</div>
                    )}
                    <div className="text-gray-600 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card relative overflow-hidden flex flex-col justify-between" style={{boxShadow: "0 0 40px rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.15)"}}>
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{background: "linear-gradient(to right, #6366f1, #3b82f6, #06b6d4)"}}></div>

              <div>
                <div className="text-5xl mb-4">👋</div>
                <h3 className="text-2xl font-black text-white mb-2" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
                  Open to Work!
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  I am a 2025 B.Tech graduate with hands-on experience building React applications. I am passionate about frontend development and ready to contribute to your team from day one.
                </p>

                <div className="space-y-2 mb-8">
                  {[
                    "Frontend Developer roles",
                    "React.js Developer positions",
                    "Full Stack opportunities",
                    "Remote or Chennai based",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full" style={{background: "#4ade80"}}></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a href="mailto:dhanushaadhan@gmail.com" className="btn-primary justify-center">
                  Send Email ✉️
                </a>
                <a href="https://www.linkedin.com/in/dhanush-aadhan" target="_blank" rel="noreferrer" className="btn-outline justify-center">
                  Connect on LinkedIn 💼
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact;