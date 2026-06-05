import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mentor from './components/Mentor'
import Services from './components/Services'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-200 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Mentor />
        <Services />
        <Process />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
