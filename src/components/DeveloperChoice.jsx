const DeveloperChoice = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Developer",
      company: "TechCorp",
      avatar: "👩‍💻",
      quote: "Cline has revolutionized my coding workflow. It's like having a senior developer pair programming with me 24/7."
    },
    {
      name: "Marcus Johnson", 
      role: "Lead Engineer",
      company: "StartupXYZ",
      avatar: "👨‍💻",
      quote: "The code quality and suggestions from Cline are outstanding. It catches issues I would have missed."
    },
    {
      name: "Elena Rodriguez",
      role: "Full Stack Developer", 
      company: "DevAgency",
      avatar: "👩‍🔬",
      quote: "Open source AI that actually understands context? Cline delivers on promises that others only make."
    }
  ]

  const stats = [
    { icon: "⭐", value: "4.9/5", label: "User Rating" },
    { icon: "📦", value: "500K+", label: "Downloads" },
    { icon: "🔄", value: "Daily", label: "Updates" },
    { icon: "🌍", value: "Global", label: "Community" }
  ]

  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Why developers
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              choose Cline
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of developers who have made Cline their go-to AI coding assistant.
            See what makes the difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - GitHub Integration Mockup */}
          <div className="relative">
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm">
              {/* GitHub Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">📱</span>
                </div>
                <div>
                  <div className="text-white font-semibold">GitHub Integration</div>
                  <div className="text-gray-400 text-sm">Seamless workflow integration</div>
                </div>
              </div>

              {/* Mock GitHub Activity */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-900/50 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white text-sm">Cline reviewed PR #234</div>
                    <div className="text-gray-400 text-xs">Suggested 3 optimizations</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-900/50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white text-sm">Auto-generated tests for auth module</div>
                    <div className="text-gray-400 text-xs">Coverage increased to 94%</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-900/50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white text-sm">Refactored legacy components</div>
                    <div className="text-gray-400 text-xs">Performance improved by 40%</div>
                  </div>
                </div>
              </div>

              {/* Integration Stats */}
              <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-purple-500/30">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-white font-bold text-sm">{stat.value}</div>
                    <div className="text-gray-400 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-purple-500/20 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
          </div>

          {/* Right Column - Key Benefits */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold text-white">
                Built by developers, for developers
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Every feature in Cline is designed with real-world development workflows in mind. 
                From code review to deployment, we've got you covered.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Lightning Fast</h4>
                  <p className="text-gray-300">Get suggestions in milliseconds, not seconds. Optimized for speed and efficiency.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🎯</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Context Aware</h4>
                  <p className="text-gray-300">Understands your entire codebase, not just the current file you're working on.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🔒</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Privacy First</h4>
                  <p className="text-gray-300">Your code never leaves your environment. Complete privacy and security guaranteed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="gradient-card rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role} at {testimonial.company}</div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DeveloperChoice