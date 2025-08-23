const FinalCTA = () => {
  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Main CTA Container */}
        <div className="relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-purple-700/30 to-purple-800/20 rounded-3xl"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-purple-800/10 rounded-3xl"></div>
          
          {/* Floating Elements */}
          <div className="absolute top-8 left-8 w-16 h-16 bg-purple-500/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 right-8 w-12 h-12 bg-blue-500/20 rounded-lg animate-bounce"></div>
          <div className="absolute top-1/3 right-16 w-8 h-8 bg-purple-400/30 rounded-full animate-ping"></div>
          <div className="absolute bottom-1/3 left-16 w-6 h-6 bg-green-400/30 rounded-full animate-pulse"></div>

          {/* Content */}
          <div className="relative z-10 text-center py-20 px-8 lg:px-16">
            {/* Robot Character */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl mb-8 animate-float">
              <span className="text-4xl">🤖</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-8 leading-tight">
              Ready to experience
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                AI coding without limits?
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
              Join thousands of developers who have already transformed their coding workflow with Cline. 
              Start building the future today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <button className="glow-button px-10 py-5 rounded-xl font-bold text-white text-lg hover:scale-105 transition-all duration-300">
                Get Started Free
              </button>
              <button className="px-10 py-5 rounded-xl font-bold text-white text-lg border-2 border-purple-500/50 hover:border-purple-400/70 hover:bg-purple-500/10 transition-all duration-300">
                View Documentation
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-400 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Free & Open Source</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>5-minute setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>Enterprise ready</span>
              </div>
            </div>

            {/* Installation Command */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 text-sm font-semibold">Quick Install</span>
                  <button className="text-purple-400 hover:text-purple-300 text-sm font-semibold transition-colors">
                    Copy
                  </button>
                </div>
                <div className="font-mono text-left">
                  <span className="text-gray-500">$ </span>
                  <span className="text-green-400">code --install-extension</span>
                  <span className="text-white"> cline-ai.cline</span>
                </div>
              </div>
            </div>
          </div>

          {/* Border Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-purple-700 to-purple-600 rounded-3xl opacity-30 blur-xl"></div>
        </div>

        {/* Bottom Testimonial */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg lg:text-xl text-gray-300 italic mb-6">
              "Cline has completely changed how I approach coding. It's like having a senior developer 
              who never gets tired, never makes careless mistakes, and is always learning."
            </p>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">👨‍💻</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">Alex Thompson</div>
                <div className="text-sm text-gray-400">Senior Full Stack Developer, TechCorp</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA