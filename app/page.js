import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Portfolio from '@/components/Portfolio'
import Services from '@/components/Services'
import React from 'react'

const page = () => {
  return (
  <>
  <Navbar/>
  <Hero/>
      <main  className="relative z-10 mt-screen top-150">
        <Services/>
        <Portfolio />
        <Contact /> 
      </main>
 

  </>
  )
}

export default page