'use client'

import { AnimatePresence } from 'framer-motion'
import Loader from '@/components/Loader'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Certificates from '@/components/Certificates'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import SmoothScroll from '@/components/SmoothScroll'
import PremiumBackground from '@/components/PremiumBackground'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <>
      <PremiumBackground />
      <Navbar />
      <SmoothScroll />
      <AnimatePresence>
        <Loader />
      </AnimatePresence>
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
