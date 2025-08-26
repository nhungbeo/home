import { personalInfo } from '../data/projects'
import { personalStory } from '../data/content'

const Hero = () => {
  const scrollToTimeline = () => {
    const element = document.getElementById('timeline')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative z-10 pt-20 pb-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-5xl mx-auto">
          {/* Profile Image */}
          <div className="mb-12 relative">
            <img 
              src={personalInfo.avatar} 
              alt="Tuấn Anh" 
              className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto border-4 border-purple-400/50 shadow-2xl object-cover"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%236366f1'/%3E%3Ctext x='100' y='110' font-family='Arial' font-size='60' fill='white' text-anchor='middle'%3E👨‍💻%3C/text%3E%3C/svg%3E";
              }}
            />
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <span className="text-white text-lg">🚀</span>
            </div>
          </div>

          {/* Greeting & Title */}
          <div className="space-y-6 mb-12">
            <h2 className="text-2xl md:text-3xl text-purple-300 font-semibold">
              {personalStory.heroGreeting}
            </h2>
            
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-display font-bold leading-tight text-white">
              {personalStory.tagline}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
              {personalStory.subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button 
              onClick={scrollToTimeline}
              className="glow-button px-10 py-4 rounded-full font-semibold text-white text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              Đọc câu chuyện
            </button>
            <button 
              onClick={scrollToProjects}
              className="px-10 py-4 rounded-full font-semibold text-white text-lg border-2 border-purple-400 hover:bg-purple-400 hover:text-white transition-all duration-300"
            >
              Xem dự án
            </button>
          </div>

          {/* Status Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Available for collaboration</span>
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
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute top-1/4 left-10 w-16 h-16 bg-blue-500/10 rounded-full animate-pulse flex items-center justify-center opacity-60">
        <span className="text-blue-400 text-2xl">⚛️</span>
      </div>
      <div className="absolute top-3/4 right-20 w-12 h-12 bg-green-500/10 rounded-full animate-bounce flex items-center justify-center opacity-60">
        <span className="text-green-400 text-xl">🟢</span>
      </div>
      <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-yellow-500/10 rounded-full animate-pulse flex items-center justify-center opacity-40">
        <span className="text-yellow-400">⚡</span>
      </div>
      <div className="absolute top-1/3 right-10 w-10 h-10 bg-purple-500/10 rounded-full animate-pulse flex items-center justify-center opacity-50">
        <span className="text-purple-400 text-lg">🎮</span>
      </div>
    </section>
  )
}

export default Hero