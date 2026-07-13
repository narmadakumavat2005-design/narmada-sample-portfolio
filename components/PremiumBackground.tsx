'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function PremiumBackground() {
  const { scrollY } = useScroll()
  const scrollYSpring = useSpring(scrollY, { stiffness: 300, damping: 30 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Layer 1: Deep Navy Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0a0f1e] to-[#0f172a]" />

      {/* Layer 2: Animated Aurora */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          animate={{
            x: ['-50%', '50%', '-50%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-[-100%] w-[300%] h-[300%] bg-[radial-gradient(ellipse_at_50%_50%,rgba(120,119,198,0.3),rgba(59,130,246,0.2),rgba(6,182,212,0.1),transparent_70%)]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4,
          }}
          className="absolute top-[30%] left-[30%] w-[40%] h-[40%] bg-cyan-500/15 rounded-full blur-[100px]"
        />
      </div>

      {/* Layer 3: Animated Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <motion.div
          style={{ y: scrollYSpring }}
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:60px_60px]"
        />
      </div>

      {/* Layer 4: Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')] bg-repeat" />
      </div>

      {/* Layer 5: Mouse Spotlight */}
      <motion.div
        animate={{
          x: mousePosition.x + '%',
          y: mousePosition.y + '%',
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 25 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(120,119,198,0.08) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Layer 6: Floating Blurry Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 5,
          }}
          className="absolute bottom-[30%] right-[15%] w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[90px]"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 10,
          }}
          className="absolute top-[60%] left-[20%] w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-[70px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 80, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 15,
          }}
          className="absolute top-[40%] right-[25%] w-[280px] h-[280px] bg-indigo-500/10 rounded-full blur-[75px]"
        />
      </div>
    </div>
  )
}
