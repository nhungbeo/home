const FloatingElements = () => {
  const codeSnippets = [
    { code: "const portfolio = 'awesome'", x: 15, y: 25, delay: 0 },
    { code: "function createMagic() { }", x: 75, y: 15, delay: 2 },
    { code: "npm run dev", x: 25, y: 75, delay: 1 },
    { code: "git commit -m 'feat'", x: 85, y: 65, delay: 3 },
    { code: "<Component />", x: 10, y: 85, delay: 1.5 }
  ]

  const techIcons = [
    { icon: "⚛️", label: "React", x: 20, y: 40, size: "text-2xl" },
    { icon: "🟢", label: "Node.js", x: 80, y: 30, size: "text-xl" },
    { icon: "⚡", label: "Vite", x: 30, y: 60, size: "text-lg" },
    { icon: "🎨", label: "CSS", x: 70, y: 80, size: "text-xl" },
    { icon: "📱", label: "Mobile", x: 15, y: 55, size: "text-lg" },
    { icon: "☁️", label: "Cloud", x: 85, y: 45, size: "text-xl" }
  ]

  const decorativeShapes = [
    { type: 'code-window', x: 5, y: 20, width: 200, height: 120 },
    { type: 'terminal', x: 75, y: 70, width: 180, height: 100 },
    { type: 'browser', x: 45, y: 10, width: 220, height: 140 }
  ]

  const CodeWindow = ({ x, y, width, height }) => (
    <div
      className="absolute opacity-5 animate-float-slow pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}px`,
        height: `${height}px`,
        animationDelay: '1s'
      }}
    >
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-purple-500/20 h-full">
        {/* Window Header */}
        <div className="flex items-center space-x-2 px-3 py-2 border-b border-gray-700/50">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        </div>
        
        {/* Code Content */}
        <div className="p-3 font-mono text-xs space-y-1">
          <div className="text-blue-400">import React from 'react'</div>
          <div className="text-purple-400">const Portfolio = () => {`{`}</div>
          <div className="text-green-400 ml-2">return &lt;div&gt;Magic&lt;/div&gt;</div>
          <div className="text-purple-400">{`}`}</div>
        </div>
      </div>
    </div>
  )

  const Terminal = ({ x, y, width, height }) => (
    <div
      className="absolute opacity-5 animate-float-delayed pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}px`,
        height: `${height}px`,
        animationDelay: '2s'
      }}
    >
      <div className="bg-black rounded-lg border border-green-500/20 h-full">
        <div className="p-2 font-mono text-xs space-y-1">
          <div className="text-green-400">$ npm run dev</div>
          <div className="text-gray-500">Local: http://localhost:5176</div>
          <div className="text-green-400">$ git status</div>
          <div className="text-yellow-400">modified: portfolio.jsx</div>
          <div className="text-green-400 animate-pulse">$ |</div>
        </div>
      </div>
    </div>
  )

  const Browser = ({ x, y, width, height }) => (
    <div
      className="absolute opacity-5 animate-float pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}px`,
        height: `${height}px`,
        animationDelay: '3s'
      }}
    >
      <div className="bg-gradient-to-br from-white/10 to-gray-300/5 rounded-lg border border-blue-500/20 h-full">
        {/* Browser Header */}
        <div className="flex items-center space-x-2 px-3 py-2 border-b border-gray-500/20">
          <div className="flex-1 bg-gray-700/30 rounded text-center text-xs text-gray-400 py-1">
            tuananh.io.vn
          </div>
        </div>
        
        {/* Page Content */}
        <div className="p-3 space-y-2">
          <div className="h-2 bg-purple-500/30 rounded"></div>
          <div className="h-1 bg-gray-500/30 rounded w-3/4"></div>
          <div className="h-1 bg-gray-500/30 rounded w-1/2"></div>
          <div className="flex space-x-2 mt-3">
            <div className="w-8 h-8 bg-blue-500/30 rounded"></div>
            <div className="w-8 h-8 bg-green-500/30 rounded"></div>
            <div className="w-8 h-8 bg-purple-500/30 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating Code Snippets */}
      {codeSnippets.map((snippet, index) => (
        <div
          key={index}
          className="absolute opacity-10 animate-float-slow font-mono text-xs bg-gray-900/20 px-2 py-1 rounded border border-purple-500/20 pointer-events-none"
          style={{
            left: `${snippet.x}%`,
            top: `${snippet.y}%`,
            animationDelay: `${snippet.delay}s`,
            animationDuration: '6s'
          }}
        >
          {snippet.code}
        </div>
      ))}

      {/* Floating Tech Icons */}
      {techIcons.map((tech, index) => (
        <div
          key={index}
          className="absolute animate-float opacity-20 pointer-events-none"
          style={{
            left: `${tech.x}%`,
            top: `${tech.y}%`,
            animationDelay: `${index * 0.5}s`,
            animationDuration: '8s'
          }}
        >
          <div className="flex flex-col items-center space-y-1">
            <span className={tech.size}>{tech.icon}</span>
            <span className="text-xs text-gray-400 font-medium">{tech.label}</span>
          </div>
        </div>
      ))}

      {/* Decorative App Windows */}
      {decorativeShapes.map((shape, index) => {
        if (shape.type === 'code-window') {
          return <CodeWindow key={index} {...shape} />
        }
        if (shape.type === 'terminal') {
          return <Terminal key={index} {...shape} />
        }
        if (shape.type === 'browser') {
          return <Browser key={index} {...shape} />
        }
        return null
      })}

      {/* Abstract Network Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none">
        <defs>
          <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#9333ea', stopOpacity: 0.6 }} />
            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.2 }} />
          </linearGradient>
        </defs>
        
        {/* Connected Dots Network */}
        <g className="animate-pulse" style={{ animationDuration: '4s' }}>
          <circle cx="20%" cy="30%" r="2" fill="url(#networkGradient)" />
          <circle cx="40%" cy="20%" r="2" fill="url(#networkGradient)" />
          <circle cx="60%" cy="40%" r="2" fill="url(#networkGradient)" />
          <circle cx="80%" cy="25%" r="2" fill="url(#networkGradient)" />
          
          <line x1="20%" y1="30%" x2="40%" y2="20%" stroke="url(#networkGradient)" strokeWidth="1" />
          <line x1="40%" y1="20%" x2="60%" y2="40%" stroke="url(#networkGradient)" strokeWidth="1" />
          <line x1="60%" y1="40%" x2="80%" y2="25%" stroke="url(#networkGradient)" strokeWidth="1" />
        </g>
      </svg>

      {/* Floating Geometric Islands */}
      <div className="absolute top-1/4 left-1/8 w-32 h-20 opacity-5 animate-float-slow pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-purple-500/20 to-blue-500/10 rounded-full transform rotate-12 blur-sm"></div>
      </div>
      
      <div className="absolute top-2/3 right-1/6 w-40 h-24 opacity-5 animate-float-delayed pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-cyan-500/15 to-purple-500/10 rounded-full transform -rotate-6 blur-sm"></div>
      </div>
    </div>
  )
}

export default FloatingElements