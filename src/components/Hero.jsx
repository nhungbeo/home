import { personalInfo } from '../data/projects'

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative z-10 pt-20 pb-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="text-lg text-purple-400 font-semibold">
                👋 Xin chào, tôi là
              </div>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight">
                {personalInfo.name}
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                  {personalInfo.title}
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                {personalInfo.bio}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToProjects}
                className="glow-button px-8 py-4 rounded-lg font-semibold text-white text-lg"
              >
                Xem Dự Án
              </button>
              <button 
                onClick={scrollToContact}
                className="px-8 py-4 rounded-lg font-semibold text-white text-lg border border-purple-500/50 hover:border-purple-400/70 transition-all duration-300"
              >
                Liên Hệ
              </button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Available for Hire</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>React & Node.js</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Content */}
          <div className="relative">
            {/* Code Preview Card */}
            <div className="gradient-card rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="flex-1 text-center">
                  <span className="text-gray-400 text-sm">VS Code - portfolio.js</span>
                </div>
              </div>
              
              <div className="bg-gray-900/50 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-500">// Current projects in development</div>
                <div className="text-blue-400 mt-2">const projects = {`{`}</div>
                <div className="text-green-400 ml-4">aiPromptGenerator: 'completed',</div>
                <div className="text-green-400 ml-4">portfolioWebsite: 'in-progress',</div>
                <div className="text-yellow-400 ml-4">nextBigIdea: 'planning'</div>
                <div className="text-blue-400">{`}`}</div>
                <div className="text-purple-400 mt-2">// Ready to create something amazing!</div>
              </div>
              
              <div className="mt-4 flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Currently coding...</span>
              </div>
            </div>

            {/* Floating Avatar/Profile */}
            <div className="absolute -top-8 -right-8 animate-float">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <div className="text-white text-3xl">👨‍💻</div>
              </div>
            </div>

            {/* Tech Stack Floating Elements */}
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500/20 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-blue-400 text-xl">⚛️</span>
            </div>
            <div className="absolute top-1/2 -right-8 w-8 h-8 bg-green-500/30 rounded-full animate-bounce flex items-center justify-center">
              <span className="text-green-400 text-sm">🟢</span>
            </div>
            <div className="absolute top-1/4 -left-6 w-10 h-10 bg-yellow-500/20 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-yellow-400 text-lg">⚡</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero