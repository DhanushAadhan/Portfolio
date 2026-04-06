import { personalInfo } from "../data/portfolioData"

const contactItems = [
  { icon: "📧", label: "Email", value: "dhanushaadhan@gmail.com", href: "mailto:dhanushaadhan@gmail.com", desc: "Send me an email anytime" },
  { icon: "🐙", label: "GitHub", value: "DhanushAadhan", href: "https://github.com/DhanushAadhan", desc: "Check out my source code" },
  { icon: "💼", label: "LinkedIn", value: "dhanush-aadhan", href: "https://www.linkedin.com/in/dhanush-aadhan", desc: "Connect with me professionally" },
  { icon: "📍", label: "Location", value: "Chennai, Tamil Nadu", href: null, desc: "Available for local opportunities" },
]

function Contact() {
  return (
    <section id="contact" className="section-padding bg-dark-800">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Contact</span>
          <h2 className="text-4xl font-bold text-white mt-3">Get In Touch</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            I am currently looking for frontend developer opportunities in Chennai. If you have a role or want to collaborate feel free to reach out!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {contactItems.map((item, i) => (
              <div key={i} className="dark-card flex items-center gap-5">
                <div className="bg-dark-600 w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="text-white font-semibold hover:text-accent-400 transition-colors duration-200 truncate block">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-semibold">{item.value}</p>
                  )}
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-500 mb-6">The best way to reach me is via email or LinkedIn.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:dhanushaadhan@gmail.com" className="btn-primary text-base px-10 py-4">
                Send Email
              </a>
              <a href="https://www.linkedin.com/in/dhanush-aadhan" target="_blank" rel="noreferrer" className="btn-outline text-base px-10 py-4">
                Connect on LinkedIn
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact