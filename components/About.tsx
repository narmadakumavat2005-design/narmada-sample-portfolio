'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { personalInfo } from '@/lib/data'
import { Briefcase, GraduationCap, Code, Award, MapPin, Mail, Phone } from 'lucide-react'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = value
      const duration = 2000
      const increment = end / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <div ref={ref} className="text-4xl font-bold text-gradient">
      {count}{suffix}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-32 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about building exceptional digital experiences
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mt-6 rounded-full" aria-hidden="true" />
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-strong rounded-3xl p-8 md:p-12 hover:glow transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-gradient">My Journey</h3>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Hi, I'm <span className="text-purple-400 font-semibold">{personalInfo.name}</span>, a passionate MERN Stack Developer based in {personalInfo.location}. I specialize in turning ideas into high-performance digital experiences using modern web technologies.
                </p>
                <p>
                  With hands-on experience from multiple internships at <span className="text-cyan-400 font-semibold">Enfowiz Solution</span>, <span className="text-cyan-400 font-semibold">Gitakshmi Technology</span>, and <span className="text-cyan-400 font-semibold">Lernet Skills Limited</span>, I've developed a strong foundation in full-stack development. I love building scalable applications and solving complex problems.
                </p>
                <p>
                  Currently pursuing my Bachelor of Computer Applications at <span className="text-purple-400 font-semibold">{personalInfo.education}</span>, I'm constantly learning and staying updated with the latest technologies to deliver cutting-edge solutions.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="text-lg font-semibold mb-4 text-foreground">Contact Info</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-purple-400" />
                    <span>{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="w-5 h-5 text-cyan-400" />
                    <a href={`mailto:${personalInfo.email}`} className="hover:text-primary transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-purple-400" />
                    <a href={`tel:${personalInfo.phone}`} className="hover:text-primary transition-colors">
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center hover:glass-strong transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Code className="w-6 h-6 text-purple-400" />
                </div>
                <AnimatedCounter value={15} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Projects</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center hover:glass-strong transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-cyan-400" />
                </div>
                <AnimatedCounter value={3} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Companies</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center hover:glass-strong transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-purple-400" />
                </div>
                <AnimatedCounter value={1} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Degrees</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center hover:glass-strong transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-cyan-400" />
                </div>
                <AnimatedCounter value={10} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Certificates</p>
              </motion.div>
            </div>

            {/* Experience Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 glass rounded-2xl p-6"
            >
              <h4 className="text-lg font-semibold mb-4 text-foreground">Experience Highlights</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-purple-500" />
                  <div>
                    <p className="text-foreground font-medium">Full Stack Development</p>
                    <p className="text-sm text-muted-foreground">React, Next.js, Node.js, MongoDB</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-cyan-500" />
                  <div>
                    <p className="text-foreground font-medium">API Development</p>
                    <p className="text-sm text-muted-foreground">REST APIs, JWT, Authentication</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-purple-500" />
                  <div>
                    <p className="text-foreground font-medium">UI/UX Design</p>
                    <p className="text-sm text-muted-foreground">Tailwind CSS, Framer Motion</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
