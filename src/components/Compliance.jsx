const Compliance = () => {
  const certifications = [
    { name: "SOC 2 Type II", status: "Certified" },
    { name: "GDPR Compliant", status: "Verified" },
    { name: "HIPAA Ready", status: "Available" },
    { name: "ISO 27001", status: "In Progress" }
  ]

  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Visual */}
          <div className="relative order-2 lg:order-1">
            {/* Main Robot with Sunglasses */}
            <div className="relative">
              <div className="gradient-card rounded-2xl p-12 text-center backdrop-blur-sm">
                {/* Robot Character */}
                <div className="text-8xl mb-6 animate-float">
                  🤖
                </div>
                
                {/* Sunglasses Overlay */}
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 text-6xl">
                  🕶️
                </div>
                
                {/* Security Badge */}
                <div className="inline-flex items-center space-x-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full border border-green-500/30">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold">Security Verified</span>
                </div>
              </div>
              
              {/* Floating Security Elements */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center animate-bounce">
                <span className="text-green-400">🔒</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center animate-pulse">
                <span className="text-blue-400">🛡️</span>
              </div>
              <div className="absolute top-1/2 -right-8 w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center animate-spin" style={{animationDuration: '8s'}}>
                <span className="text-purple-400">⚡</span>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-display font-bold leading-tight">
                The only AI coding agent
                <br />
                <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  that passes compliance
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Enterprise-grade security and compliance built from the ground up. 
                Cline meets the highest industry standards without compromising on performance.
              </p>
            </div>

            {/* Compliance Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">End-to-end encryption for all code interactions</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Zero data retention policy for sensitive code</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Regular security audits and penetration testing</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Open source transparency and community auditing</span>
              </div>
            </div>

            {/* Certifications Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {certifications.map((cert, index) => (
                <div key={index} className="gradient-card rounded-lg p-4 text-center">
                  <div className="text-sm font-semibold text-white mb-1">{cert.name}</div>
                  <div className="text-xs text-green-400">{cert.status}</div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="glow-button px-8 py-4 rounded-lg font-semibold text-white">
                View Security Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Compliance