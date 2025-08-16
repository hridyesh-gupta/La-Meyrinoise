'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface HeroParallaxProps {
  children: React.ReactNode
  className?: string
}

export default function HeroParallax({ children, className = '' }: HeroParallaxProps) {
  const [scrollY, setScrollY] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const transformY = scrollY * 0.3
  const opacity = Math.max(0, 1 - (scrollY / window.innerHeight) * 2)

  return (
    <motion.div 
      ref={ref} 
      style={{ y: transformY, opacity }}
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {children}
    </motion.div>
  )
}