import { useEffect, useState } from 'react'

const DynamicBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Floating geometric shapes data
  const shapes = [
    { id: 1, type: 'circle', size: 120, x: 10, y: 20, delay: 0 },
    { id: 2, type: 'triangle', size: 80, x: 80, y: 10, delay: 2 },
    { id: 3, type: 'square', size: 60, x: 20, y: 70, delay: 1 },
    { id: 4, type: 'hexagon', size: 100, x: 70, y: 60, delay: 3 },
    { id: 5, type: 'circle', size: 40, x: 50, y: 30, delay: 1.5 },
    { id: 6, type: 'diamond', size: 70, x: 90, y: 80, delay: 2.5 },
    { id: 7, type: 'circle', size: 90, x: 30, y: 90, delay: 0.5 },
    { id: 8, type: 'triangle', size: 50, x: 60, y: 5, delay: 4 }
  ]

  // Gradient orbs
  const orbs = [
    { id: 1, size: 400, x: 20, y: 30, color: 'from-purple-500/20 to-blue-500/10' },
    { id: 2, size: 300, x: 70, y: 60, color: 'from-pink-500/15 to-purple-500/10' },
    { id: 3, size: 500, x: 40, y: 80, color: 'from-blue-500/10 to-cyan-500/5' },
    { id: 4, size: 350, x: 80, y: 20, color: 'from-indigo-500/15 to-purple-500/8' }
  ]

  const renderShape = (shape) => {
    const baseClasses = `absolute opacity-10 animate-float`
    const style = {
      left: `${shape.x}%`,
      top: `${shape.y}%`,
      width: `${shape.size}px`,
      height: `${shape.size}px`,
      animationDelay: `${shape.delay}s`,
      transform: `translate(${mousePosition.x * 20 - 10}px, ${mousePosition.y * 20 - 10}px)`
    }

    switch (shape.type) {
      case 'circle':
        return (
          <div
            key={shape.id}
            className={`${baseClasses} rounded-full bg-gradient-to-br from-purple-400 to-purple-600`}
            style={style}
          />
        )
      case 'triangle':
        return (
          <div
            key={shape.id}
            className={baseClasses}
            style={{
              ...style,
              width: 0,
              height: 0,
              borderLeft: `${shape.size / 2}px solid transparent`,
              borderRight: `${shape.size / 2}px solid transparent`,
              borderBottom: `${shape.size}px solid rgba(147, 51, 234, 0.1)`,
              background: 'none'
            }}
          />
        )
      case 'square':
        return (
          <div
            key={shape.id}
            className={`${baseClasses} bg-gradient-to-br from-blue-400 to-purple-500 transform rotate-45`}
            style={style}
          />
        )
      case 'hexagon':
        return (
          <div
            key={shape.id}
            className={baseClasses}
            style={{
              ...style,
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(59, 130, 246, 0.05))',
              clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
            }}
          />
        )
      case 'diamond':
        return (
          <div
            key={shape.id}
            className={`${baseClasses} bg-gradient-to-br from-cyan-400 to-blue-500 transform rotate-45`}
            style={{
              ...style,
              borderRadius: '20% 80% 20% 80%'
            }}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated Gradient Orbs */}
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className={`absolute rounded-full bg-gradient-radial ${orb.color} animate-pulse`}
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 30 - 15}px, ${mousePosition.y * 30 - 15}px)`,
            filter: 'blur(40px)',
            animationDuration: `${4 + orb.id}s`,
            animationDirection: orb.id % 2 === 0 ? 'reverse' : 'normal'
          }}
        />
      ))}

      {/* Floating Geometric Shapes */}
      {shapes.map(renderShape)}

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`
        }}
      />

      {/* Flowing Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#9333ea', stopOpacity: 0.8 }} />
            <stop offset="50%" style={{ stopColor: '#3b82f6', stopOpacity: 0.4 }} />
            <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.2 }} />
          </linearGradient>
        </defs>
        
        <path
          d={`M 0,${window.innerHeight * 0.3} Q ${window.innerWidth * 0.3},${window.innerHeight * 0.1} ${window.innerWidth * 0.6},${window.innerHeight * 0.4} T ${window.innerWidth},${window.innerHeight * 0.2}`}
          stroke="url(#lineGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
          style={{
            animationDuration: '6s',
            transform: `translateY(${mousePosition.y * 20}px)`
          }}
        />
        
        <path
          d={`M ${window.innerWidth},${window.innerHeight * 0.7} Q ${window.innerWidth * 0.7},${window.innerHeight * 0.9} ${window.innerWidth * 0.4},${window.innerHeight * 0.6} T 0,${window.innerHeight * 0.8}`}
          stroke="url(#lineGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
          style={{
            animationDuration: '8s',
            animationDelay: '2s',
            transform: `translateY(${-mousePosition.y * 15}px)`
          }}
        />
      </svg>

      {/* Particle Effects */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-20 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Shooting Stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-white opacity-60"
            style={{
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
              boxShadow: '0 0 6px 2px rgba(255, 255, 255, 0.3)',
              animation: `shootingStar ${8 + i * 2}s linear infinite`,
              animationDelay: `${i * 3}s`
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default DynamicBackground