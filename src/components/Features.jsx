const Features = () => {
  const features = [
    {
      title: "Intelligent Code Analysis",
      description: "Deep understanding of your codebase with context-aware suggestions and refactoring recommendations.",
      icon: "🧠",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Autonomous Task Execution",
      description: "Complete complex coding tasks from planning to implementation without constant supervision.",
      icon: "⚙️",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      title: "Multi-Language Support",
      description: "Works seamlessly across Python, JavaScript, TypeScript, Rust, Go, and many other languages.",
      icon: "🌐",
      gradient: "from-green-500 to-blue-500"
    },
    {
      title: "Privacy & Security First",
      description: "Your code stays private. Open source transparency with enterprise-grade security measures.",
      icon: "🔒",
      gradient: "from-red-500 to-purple-500"
    }
  ]

  return (
    <section id="features" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            A glimpse into Cline's
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              expanding toolkit
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover the powerful capabilities that make Cline the most advanced 
            open-source AI coding assistant available today.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden"
            >
              {/* Feature Card */}
              <div className="gradient-card rounded-2xl p-8 h-full hover:scale-105 transition-all duration-300 relative">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-xl mb-6 backdrop-blur-sm">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold mb-4 text-white">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <div className="mt-6">
                    <a 
                      href="#" 
                      className="inline-flex items-center text-purple-400 hover:text-purple-300 font-semibold transition-colors group"
                    >
                      Learn more
                      <svg 
                        className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-20 border-t border-purple-500/30">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">50K+</div>
            <div className="text-gray-400">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">1M+</div>
            <div className="text-gray-400">Lines of Code</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">25+</div>
            <div className="text-gray-400">Languages</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">99.9%</div>
            <div className="text-gray-400">Uptime</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features