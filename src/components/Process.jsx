const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Explores",
      description: "Cline analyzes your codebase, understanding context, patterns, and dependencies to make informed decisions.",
      icon: "🔍"
    },
    {
      number: "02", 
      title: "Plans",
      description: "Creates a comprehensive strategy, breaking down complex tasks into manageable steps with clear execution paths.",
      icon: "📋"
    },
    {
      number: "03",
      title: "Executes",
      description: "Implements changes with precision, running tests, and ensuring code quality throughout the process.",
      icon: "⚡"
    }
  ]

  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Cline explores, plans,
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              then executes
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience AI coding that thinks before it acts. Cline's methodical approach 
            ensures reliable, high-quality results every time.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent z-0"></div>
              )}
              
              {/* Step Card */}
              <div className="gradient-card rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300 relative z-10">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl mb-6">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>
                
                {/* Icon */}
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: `${index * 0.5}s`}}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-2xl font-display font-bold mb-4 text-white">
                  {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Ready to see Cline in action?</p>
          <button className="glow-button px-8 py-4 rounded-lg font-semibold text-white">
            Try Cline Now
          </button>
        </div>
      </div>
    </section>
  )
}

export default Process