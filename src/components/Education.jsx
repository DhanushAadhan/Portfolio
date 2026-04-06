import { education } from "../data/portfolioData"

function Education() {
  return (
    <section id="education" className="section-padding bg-dark-900">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Education</span>
          <h2 className="text-4xl font-bold text-white mt-3">My Background</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu) => (
            <div key={edu.id} className="dark-card flex gap-6 items-start">

              <div className="bg-dark-600 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                {edu.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                    <p className="text-accent-400 font-medium">{edu.field}</p>
                  </div>
                  <span className="bg-accent-500/10 text-accent-400 border border-accent-500/20 text-sm font-bold px-3 py-1 rounded-full">
                    {edu.year}
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-gray-300 font-medium">{edu.institution}</p>
                  <p className="text-gray-500 text-sm">{edu.association}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Education