import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Features from './sections/Features'
import Showcase from './sections/Showcase'
import Process from './sections/Process'
import Stats from './sections/Stats'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Process />
        <Stats />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
