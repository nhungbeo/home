import Header from './components/Header'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import PassionsGrid from './components/PassionsGrid'
import Projects from './components/Projects'
import BlogPreview from './components/BlogPreview'
import IntroVideo from './components/IntroVideo'
import SocialHub from './components/SocialHub'
import LifeGallery from './components/LifeGallery'
import InspirationalQuote from './components/InspirationalQuote'
import NewsletterSignup from './components/NewsletterSignup'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StarField from './components/StarField'

function App() {
  return (
    <div className="cosmic-bg min-h-screen relative overflow-hidden">
      <StarField />
      <Header />
      <Hero />
      <Timeline />
      <PassionsGrid />
      <Projects />
      <BlogPreview />
      <IntroVideo />
      <SocialHub />
      <LifeGallery />
      <InspirationalQuote />
      <NewsletterSignup />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
