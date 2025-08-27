import { useState } from 'react'
import { useProjects } from '../hooks/useContent'

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [hoveredProject, setHoveredProject] = useState(null)
  const { projects, categories, getProjectsByCategory } = useProjects()

  const filteredProjects = getProjectsByCategory(selectedCategory)

  const ProjectCard = ({ project }) => {
    const isHovered = hoveredProject === project.id

    const handleCardClick = () => {
      if (project.url && project.url !== '#') {
        window.open(project.url, '_blank', 'noopener,noreferrer')
      }
    }

    return (
      <div 
        className="gradient-card rounded-xl backdrop-blur-sm overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-105"
        onMouseEnter={() => setHoveredProject(project.id)}
        onMouseLeave={() => setHoveredProject(null)}
        onClick={handleCardClick}
      >
        {/* Project Image/Preview */}
        <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
          {project.image === '/images/projects/ai-prompt.png' ? (
            <img 
              src={project.image} 
              alt={project.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full p-4">
            <div className="bg-gray-900/80 rounded-lg h-full flex flex-col">
              {/* Browser Header */}
              <div className="flex items-center space-x-1.5 px-3 py-2 border-b border-gray-700/50">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                <div className="flex-1 mx-3">
                  <div className="bg-gray-700/50 rounded text-xs text-gray-400 text-center py-1">
                    {project.url === '#' ? 'localhost:3000' : project.url.replace('https://', '')}
                  </div>
                </div>
              </div>
              
              {/* Content Preview */}
              <div className="flex-1 p-3 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="text-4xl">{project.category === 'AI Tools' ? '🤖' : project.category === 'Web Development' ? '🌐' : project.category === 'Full Stack' ? '💻' : '⚡'}</div>
                  <div className="text-xs text-gray-400">{project.name}</div>
                </div>
              </div>
            </div>
            </div>
          )}

          {/* Hover Overlay */}
          <div className={`absolute inset-0 bg-purple-600/90 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex space-x-4">
              {project.url !== '#' && (
                <a 
                  href={project.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 transition-all duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 transition-all duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-3 right-3 bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">{project.name}</h3>
              <div className="flex items-center space-x-2">
                {project.url !== '#' && (
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                )}
                <span className="text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                  {project.year}
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <span 
                key={index}
                className="text-xs bg-gray-700/50 text-gray-300 px-2 py-1 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Category */}
          <div className="pt-2 border-t border-gray-700/30">
            <span className="text-xs text-purple-400 font-medium">
              {project.category}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section id="projects" className="relative z-10 py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="space-y-3">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white">
              Dự án của tôi
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mx-auto"></div>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Khám phá các dự án tôi đã thực hiện, từ ứng dụng web đơn giản đến các hệ thống phức tạp. 
            Mỗi dự án đều thể hiện kỹ năng và sự sáng tạo trong việc giải quyết vấn đề thực tế.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? 'glow-button text-white'
                  : 'bg-gray-700/30 text-gray-300 hover:bg-purple-500/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">Không tìm thấy dự án</h3>
            <p className="text-gray-400">Thử chọn category khác để xem các dự án.</p>
          </div>
        )}

        {/* View All Projects Button */}
        <div className="text-center mt-16">
          <a 
            href="https://github.com/tuananh-dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="glow-button px-8 py-4 rounded-lg font-semibold text-white text-lg inline-flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span>Xem tất cả trên GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects