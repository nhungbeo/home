import { personalInfo } from '../data/projects'

const Footer = () => {
  const footerSections = [
    {
      title: "Navigation",
      links: [
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Skills", href: "#skills" },
        { name: "Contact", href: "#contact" }
      ]
    },
    {
      title: "Projects",
      links: [
        { name: "AI Prompt Generator", href: "https://prompt.tuananh.io.vn" },
        { name: "Portfolio Website", href: "#" },
        { name: "E-commerce Platform", href: "#" },
        { name: "All Projects", href: personalInfo.social.github }
      ]
    },
    {
      title: "Skills",
      links: [
        { name: "Frontend Development", href: "#skills" },
        { name: "Backend Development", href: "#skills" },
        { name: "Full Stack", href: "#skills" },
        { name: "AI Integration", href: "#skills" }
      ]
    },
    {
      title: "Connect",
      links: [
        { name: "Email Me", href: personalInfo.social.email },
        { name: "LinkedIn", href: personalInfo.social.linkedin },
        { name: "GitHub", href: personalInfo.social.github },
        { name: "Website", href: personalInfo.social.website }
      ]
    }
  ]

  const socialLinks = [
    { 
      name: "GitHub", 
      icon: "🐙", 
      href: personalInfo.social.github,
      svg: <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    },
    { 
      name: "LinkedIn", 
      icon: "💼", 
      href: personalInfo.social.linkedin,
      svg: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    },
    { 
      name: "Email", 
      icon: "📧", 
      href: personalInfo.social.email,
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    },
    { 
      name: "Website", 
      icon: "🌐", 
      href: personalInfo.social.website,
      svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 pt-24 pb-12 border-t border-purple-500/30">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-6 gap-12 mb-16">
          {/* Logo and Description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-2xl font-display font-bold text-white">{personalInfo.name}</span>
            </div>
            
            <p className="text-gray-400 leading-relaxed max-w-md">
              {personalInfo.title} - {personalInfo.subtitle}. 
              Tôi tạo ra những ứng dụng web hiện đại và sáng tạo.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title={social.name}
                >
                  {social.name === 'Email' || social.name === 'Website' ? (
                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {social.svg}
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                      {social.svg}
                    </svg>
                  )}
                </a>
              ))}
            </div>

            {/* Quick Contact */}
            <div className="pt-4">
              <h4 className="text-white font-semibold mb-3">Quick Contact</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-gray-400">
                  <span>📍</span>
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400">
                  <span>✅</span>
                  <span>Available for freelance</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="text-white font-semibold">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href}
                      target={link.href.startsWith('http') && !link.href.includes('#') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-300 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-purple-500/30">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>© 2024 {personalInfo.name}. All rights reserved.</span>
              <span className="hidden lg:block">•</span>
              <span>Made with ❤️ using React & Tailwind CSS</span>
            </div>

            {/* Back to top */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-400">Available for work</span>
              </div>
              
              <div className="hidden lg:block w-px h-4 bg-purple-500/30"></div>
              
              <button 
                onClick={scrollToTop}
                className="text-gray-400 hover:text-purple-300 transition-colors flex items-center space-x-1"
              >
                <span>Back to top</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Final Bottom Message */}
        <div className="mt-8 pt-8 border-t border-purple-500/20 text-center">
          <p className="text-xs text-gray-500">
            Cảm ơn bạn đã ghé thăm portfolio của tôi! 
            <a href="#contact" className="text-purple-400 hover:text-purple-300 ml-1">Hãy liên hệ</a> 
            <span className="ml-1">nếu có dự án thú vị.</span>
          </p>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full -translate-x-16 translate-y-16"></div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full translate-x-12 -translate-y-12"></div>
    </footer>
  )
}

export default Footer