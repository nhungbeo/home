import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import PassionsGrid from './components/PassionsGrid'
import Projects from './components/Projects'
import BlogPosts from './components/BlogPosts'
import BlogPost from './components/BlogPost'
import IntroVideo from './components/IntroVideo'
import SocialHub from './components/SocialHub'
import LifeGallery from './components/LifeGallery'
import InspirationalQuote from './components/InspirationalQuote'
import NewsletterSignup from './components/NewsletterSignup'
import Footer from './components/Footer'
import StarField from './components/StarField'
import { useBlogPosts } from './hooks/useContent'

function App() {
  const [selectedPost, setSelectedPost] = useState(null)
  const { blogPosts } = useBlogPosts()

  const handlePostClick = (post) => {
    setSelectedPost(post)
  }

  const handleBackToPosts = () => {
    setSelectedPost(null)
  }

  if (selectedPost) {
    return (
      <div className="cosmic-bg min-h-screen relative overflow-hidden">
        <StarField />
        <BlogPost post={selectedPost} onBack={handleBackToPosts} />
      </div>
    )
  }

  return (
    <div className="cosmic-bg min-h-screen relative overflow-hidden">
      <StarField />
      <Header />
      <Hero />
      <Timeline />
      <PassionsGrid />
      <Projects />
      <BlogPosts posts={blogPosts} onPostClick={handlePostClick} />
      <IntroVideo />
      <SocialHub />
      <LifeGallery />
      <InspirationalQuote />
      <NewsletterSignup />
      <Footer />
    </div>
  )
}

export default App
