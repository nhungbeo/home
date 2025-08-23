const DesignPrinciples = () => {
  const principles = [
    {
      title: "Human-Centric AI",
      description: "Every feature designed to augment human creativity, not replace it"
    },
    {
      title: "Transparency First",
      description: "Open source code means you always know what's happening under the hood"
    },
    {
      title: "Privacy by Design",
      description: "Your code, your data, your control. No compromises on privacy"
    },
    {
      title: "Continuous Learning",
      description: "Constantly evolving through community feedback and contributions"
    },
    {
      title: "Universal Access", 
      description: "Free and open for everyone, from students to enterprise developers"
    },
    {
      title: "Quality Obsession",
      description: "Rigorous testing and community validation for every release"
    }
  ]

  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left Column - Title */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-4xl lg:text-5xl font-display font-bold leading-tight">
              Design
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Principles
              </span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              The core values that guide every decision we make in building Cline.
            </p>
          </div>

          {/* Right Column - Principles List */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              {principles.map((principle, index) => (
                <div 
                  key={index}
                  className="group flex items-start space-x-6 p-6 rounded-2xl hover:bg-purple-500/5 transition-all duration-300"
                >
                  {/* Number */}
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">{(index + 1).toString().padStart(2, '0')}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-purple-300 transition-colors">
                      {principle.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg 
                      className="w-5 h-5 text-purple-400" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M9 5l7 7-7 7" 
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Quote */}
            <div className="mt-12 p-8 gradient-card rounded-2xl backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="text-4xl text-purple-400">💡</div>
                <div>
                  <p className="text-lg text-gray-300 italic leading-relaxed mb-4">
                    "We believe AI should amplify human potential, not diminish it. Every line of code 
                    in Cline reflects this fundamental principle."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                      <span className="text-white">👨‍💻</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">Cline Development Team</div>
                      <div className="text-sm text-gray-400">Open Source Contributors</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DesignPrinciples