'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Floating3DElementProps {
  children: React.ReactNode
  className?: string
  duration?: number
  delay?: number
  floatRange?: number
}

export default function Floating3DElement({
  children,
  className = '',
  duration = 6,
  delay = 0,
  floatRange = 20
}: Floating3DElementProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <motion.div
      className={`relative ${className}`}
      animate={{
        y: [0, -floatRange, 0],
        x: [0, floatRange / 2, 0],
        rotate: [0, 5, 0, -5, 0]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {children}
    </motion.div>
  )
}