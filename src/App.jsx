import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Counters from './components/Counters'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Donation from './components/Donation'
import Volunteer from './components/Volunteer'
import Partners from './components/Partners'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Counters />
        <HowItWorks />
        <Testimonials />
        <Donation />
        <Volunteer />
        <Partners />
      </main>
      <Footer />
    </>
  )
}
