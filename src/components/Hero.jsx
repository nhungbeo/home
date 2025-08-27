import { usePersonalInfo } from '../hooks/useContent'

const Hero = () => {
  const personalInfo = usePersonalInfo()

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          {personalInfo.title || "Full Stack Developer"}
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          {personalInfo.subtitle || "Passionate about creating innovative web solutions"}
        </p>
        <button 
          onClick={scrollToProjects}
          className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-purple-900 transition-all duration-300"
        >
          View My Work
        </button>
      </div>
    </section>
  )
}

export default Hero