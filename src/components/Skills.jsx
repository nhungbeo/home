import { useState, useEffect } from 'react'
import { useSkills } from '../hooks/useContent'

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend')
  const [animatedSkills, setAnimatedSkills] = useState({})
  const { skills } = useSkills()

  // Animate skill bars when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      const newAnimatedSkills = {}
      Object.keys(skills).forEach(category => {
        skills[category].forEach(skill => {
          newAnimatedSkills[skill.name] = skill.level
        })
      })
      setAnimatedSkills(newAnimatedSkills)
    }, 500)

    return () => clearTimeout(timer)
  }, [skills])

  const SkillBar = ({ skill }) => {
    const animatedLevel = animatedSkills[skill.name] || 0
    
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{skill.icon}</span>
            <span className="text-white font-semibold">{skill.name}</span>
          </div>
          <span className="text-purple-400 font-bold">{skill.level}%</span>
        </div>
        
        <div className="relative">
          <div className="w-full h-2 bg-gray-700/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${animatedLevel}%` }}
            >
              <div className="w-full h-full bg-gradient-to-r from-transparent to-white/20"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const SkillCategory = ({ categoryKey, title, description }) => {
    const categorySkills = skills[categoryKey] || []
    
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
        
        <div className="space-y-6">
          {categorySkills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    )
  }

  const tabs = [
    { 
      key: 'frontend', 
      label: 'Frontend', 
      icon: '🎨',
      title: 'Frontend Development',
      description: 'Tạo giao diện người dùng hiện đại và responsive'
    },
    { 
      key: 'backend', 
      label: 'Backend', 
      icon: '⚙️',
      title: 'Backend Development',
      description: 'Xây dựng API và hệ thống server mạnh mẽ'
    },
    { 
      key: 'tools', 
      label: 'Tools', 
      icon: '🛠️',
      title: 'Development Tools',
      description: 'Công cụ hỗ trợ phát triển và deployment'
    }
  ]

  return (
    <section id="skills" className="relative z-10 py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="space-y-3">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white">
              Kỹ năng & Công nghệ
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mx-auto"></div>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Đây là những công nghệ và công cụ tôi sử dụng để xây dựng các ứng dụng web hiện đại. 
            Tôi luôn không ngừng học hỏi và cập nhật kiến thức mới.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="gradient-card rounded-lg p-2 backdrop-blur-sm">
              <div className="flex space-x-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center space-x-2 ${
                      activeTab === tab.key
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Skills List */}
            <div className="gradient-card rounded-xl p-8 backdrop-blur-sm">
              {tabs.map((tab) => (
                <div
                  key={tab.key}
                  className={`transition-all duration-500 ${
                    activeTab === tab.key ? 'block' : 'hidden'
                  }`}
                >
                  <SkillCategory 
                    categoryKey={tab.key}
                    title={tab.title}
                    description={tab.description}
                  />
                </div>
              ))}
            </div>

            {/* Right Column - Visual Representation */}
            <div className="space-y-8">
              {/* Skills Overview */}
              <div className="gradient-card rounded-xl p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  Skills Overview
                </h3>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-white text-2xl">⚛️</span>
                    </div>
                    <h4 className="text-white font-semibold">Frontend</h4>
                    <p className="text-gray-400 text-sm">Modern UI/UX</p>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-white text-2xl">🟢</span>
                    </div>
                    <h4 className="text-white font-semibold">Backend</h4>
                    <p className="text-gray-400 text-sm">Server & API</p>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-white text-2xl">🛠️</span>
                    </div>
                    <h4 className="text-white font-semibold">DevOps</h4>
                    <p className="text-gray-400 text-sm">Deployment</p>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-white text-2xl">🚀</span>
                    </div>
                    <h4 className="text-white font-semibold">Learning</h4>
                    <p className="text-gray-400 text-sm">AI & Cloud</p>
                  </div>
                </div>
              </div>

              {/* Experience Stats */}
              <div className="gradient-card rounded-xl p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  Experience Stats
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Years of Experience</span>
                    <span className="text-2xl font-bold text-purple-400">2+</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Projects Completed</span>
                    <span className="text-2xl font-bold text-purple-400">15+</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Technologies Used</span>
                    <span className="text-2xl font-bold text-purple-400">20+</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Happy Clients</span>
                    <span className="text-2xl font-bold text-purple-400">10+</span>
                  </div>
                </div>
              </div>

              {/* Learning Path */}
              <div className="gradient-card rounded-xl p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  Currently Learning
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-purple-400">🤖</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">AI/Machine Learning</div>
                      <div className="text-gray-400 text-sm">TensorFlow, PyTorch</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-blue-400">☁️</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Cloud Computing</div>
                      <div className="text-gray-400 text-sm">AWS, Azure, GCP</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-green-400">📱</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Mobile Development</div>
                      <div className="text-gray-400 text-sm">React Native, Flutter</div>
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

export default Skills