'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { skills } from '@/lib/data'
import { Code2, Database, Layout, Server, Cpu, Globe } from 'lucide-react'

const skillIcons: Record<string, any> = {
  'React': Code2,
  'Next.js': Layout,
  'Node.js': Server,
  'MongoDB': Database,
  'TypeScript': Cpu,
  'JavaScript': Code2,
  'Python': Cpu,
  'Tailwind': Layout,
  'Git': Globe,
  'GitHub': Globe,
  'REST APIs': Server,
  'JWT': Database,
  'Firebase': Database,
}

function SkillCard({ skill, index }: { skill: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 })
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseXVal = e.clientX - rect.left
    const mouseYVal = e.clientY - rect.top
    const xPct = mouseXVal / width - 0.5
    const yPct = mouseYVal / height - 0.5
    x.set(xPct * 15)
    y.set(yPct * 15)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  const rotateX = useTransform(mouseY, [-7.5, 7.5], [7.5, -7.5])
  const rotateY = useTransform(mouseX, [-7.5, 7.5], [-7.5, 7.5])

  const Icon = skillIcons[skill] || Code2

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="relative group"
    >
      <div className="glass rounded-2xl p-6 hover:glass-strong transition-all duration-300 cursor-pointer">
        <div className="relative z-10">
          <motion.div
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ duration: 0.2 }}
            className="w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center"
          >
            <Icon className="w-6 h-6 text-purple-400" />
          </motion.div>
          <h3 className="text-lg font-semibold mb-1 text-foreground">{skill}</h3>
          <p className="text-sm text-muted-foreground">
            {skill.includes('React') || skill.includes('Next.js') || skill.includes('TypeScript')
              ? 'Frontend'
              : skill.includes('Node') || skill.includes('MongoDB') || skill.includes('Database')
              ? 'Backend'
              : skill.includes('Tailwind') || skill.includes('Layout')
              ? 'Styling'
              : 'Development'}
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 opacity-0 transition-opacity duration-300"
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Crafting digital experiences with modern technologies and best practices
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mt-6 rounded-full" aria-hidden="true" />
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
