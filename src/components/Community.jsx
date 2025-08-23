const Community = () => {
  const communityStats = [
    { number: "50K+", label: "Active Developers", icon: "👥" },
    { number: "150+", label: "Contributors", icon: "🤝" },
    { number: "2.5K", label: "GitHub Stars", icon: "⭐" },
    { number: "25+", label: "Countries", icon: "🌍" }
  ]

  const socialLinks = [
    { name: "Discord", icon: "💬", members: "12K+ members", color: "from-indigo-500 to-purple-600" },
    { name: "GitHub", icon: "🐙", members: "2.5K+ stars", color: "from-gray-600 to-gray-800" },
    { name: "Twitter", icon: "🐦", members: "8K+ followers", color: "from-blue-400 to-blue-600" },
    { name: "Reddit", icon: "📱", members: "5K+ members", color: "from-orange-500 to-red-600" }
  ]

  const recentActivity = [
    { user: "alex_dev", action: "contributed to core engine", time: "2 hours ago", avatar: "👨‍💻" },
    { user: "sarah_codes", action: "reported and fixed bug #847", time: "5 hours ago", avatar: "👩‍💻" },
    { user: "code_ninja", action: "improved documentation", time: "1 day ago", avatar: "🥷" },
    { user: "ml_expert", action: "added Python optimization", time: "2 days ago", avatar: "🐍" }
  ]

  return (
    <section id="community" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Join our thriving
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              developer community
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Connect with fellow developers, contribute to the project, and shape the future of AI-powered coding.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {communityStats.map((stat, index) => (
            <div key={index} className="gradient-card rounded-2xl p-6 text-center backdrop-blur-sm hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Social Links */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-6 text-white">
                Connect with us
              </h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="group flex items-center space-x-4 p-4 gradient-card rounded-xl backdrop-blur-sm hover:scale-105 transition-all duration-300"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center text-2xl`}>
                      {social.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {social.name}
                      </div>
                      <div className="text-sm text-gray-400">{social.members}</div>
                    </div>
                    <svg 
                      className="w-5 h-5 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Community Guidelines */}
            <div className="gradient-card rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="text-xl font-semibold text-white mb-4">Community Guidelines</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Be respectful and inclusive</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Share knowledge and help others</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Contribute constructively</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Follow open source best practices</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Recent Activity */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-6 text-white">
                Recent Community Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="gradient-card rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-lg">
                        {activity.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="text-white">
                          <span className="font-semibold text-purple-300">{activity.user}</span>
                          <span className="ml-1">{activity.action}</span>
                        </div>
                        <div className="text-sm text-gray-400">{activity.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contribution CTA */}
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h4 className="text-xl font-semibold text-white mb-4">
                Ready to Contribute?
              </h4>
              <p className="text-gray-300 mb-6">
                Whether you're fixing bugs, adding features, or improving docs, 
                every contribution makes Cline better for everyone.
              </p>
              <div className="space-y-3">
                <button className="glow-button w-full px-6 py-3 rounded-lg font-semibold text-white">
                  View Contributing Guide
                </button>
                <button className="w-full px-6 py-3 rounded-lg font-semibold text-white border border-purple-500/50 hover:border-purple-400/70 transition-all duration-300">
                  Browse Good First Issues
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20 text-center">
          <div className="gradient-card rounded-2xl p-8 lg:p-12 backdrop-blur-sm max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-display font-bold mb-6 text-white">
              Stay updated with Cline
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Get the latest updates, feature announcements, and community highlights 
              delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-purple-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
              />
              <button className="glow-button px-8 py-3 rounded-lg font-semibold text-white whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Community