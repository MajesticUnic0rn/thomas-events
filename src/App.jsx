import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FounderCard from './components/FounderCard'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  const [showContact, setShowContact] = useState(false)

  const handleExplore = useCallback(() => {
    document.getElementById('founder')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <Navbar onInquire={() => setShowContact(true)} />
      <Hero onExplore={handleExplore} />
      <FounderCard />
      <Footer />

      {showContact && (
        <ContactForm onClose={() => setShowContact(false)} />
      )}
    </>
  )
}
