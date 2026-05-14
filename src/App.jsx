import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import AISearch from './components/AISearch'
import Articles from './components/Articles'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <AISearch />
      <Articles />
      <Footer />
    </div>
  )
}
