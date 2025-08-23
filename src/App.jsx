import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StarField from './components/StarField'
import DynamicBackground from './components/DynamicBackground'
import FloatingElements from './components/FloatingElements'

function App() {
  return (
    <div className="cosmic-bg min-h-screen relative overflow-hidden">
      <DynamicBackground />
      <FloatingElements />
      <StarField />
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
