'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Star, Clock, MapPin, Phone, Utensils, Users, Heart, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Navigation from '@/components/Navigation'
import ThreeDCard from '@/components/ThreeDCard'
import Floating3DElement from '@/components/Floating3DElement'
import ParallaxSection from '@/components/ParallaxSection'
import HeroParallax from '@/components/HeroParallax'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background with parallax effect */}
        <HeroParallax className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-orange-50" />
        </HeroParallax>
        
        {/* Floating 3D-like elements */}
        <Floating3DElement duration={8} delay={0.5} className="absolute top-20 left-10">
          <div className="w-20 h-20 bg-red-200 rounded-full blur-xl" />
        </Floating3DElement>
        <Floating3DElement duration={10} delay={0.7} className="absolute bottom-20 right-10">
          <div className="w-32 h-32 bg-orange-200 rounded-full blur-xl" />
        </Floating3DElement>
        <Floating3DElement duration={12} delay={1} className="absolute top-1/2 left-1/4">
          <div className="w-16 h-16 bg-yellow-200 rounded-full blur-xl" />
        </Floating3DElement>
        {/* New container to handle content centering and fill available space */} 
        <div className="h-full flex flex-col items-center justify-center z-10">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="flex flex-col items-center justify-center"
            >
              <ThreeDCard className="inline-block mb-6">
                <motion.h1 
                  className="text-5xl md:text-7xl font-bold text-gray-900 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  La Meyrinoise
                </motion.h1>
              </ThreeDCard>
              
              <motion.p 
                className="text-xl md:text-2xl text-gray-700 mb-8 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Authentic Italian Cuisine in the Heart of Meyrin
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <ThreeDCard>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">4.4</span>
                    <span className="text-gray-600">(1,048 reviews)</span>
                  </div>
                </ThreeDCard>
                <ThreeDCard>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <Utensils className="w-5 h-5 text-red-600" />
                    <span className="font-semibold">CHF 20–30</span>
                  </div>
                </ThreeDCard>
              </motion.div>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <ThreeDCard>
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg">
                    Book a Table
                  </Button>
                </ThreeDCard>
                <ThreeDCard>
                  <Button size="lg" variant="outline" className="px-8 py-3 text-lg">
                    View Menu
                  </Button>
                </ThreeDCard>
              </motion.div>
            </motion.div>
          </div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose La Meyrinoise?</h2>
            <p className="text-xl text-gray-700">Experience the best of Italian cuisine with exceptional service</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Utensils className="w-8 h-8" />,
                title: "Authentic Cuisine",
                description: "Traditional Italian recipes passed down through generations"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Friendly Staff",
                description: "Warm hospitality and professional service"
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Cozy Atmosphere",
                description: "Perfect setting for family dinners and gatherings"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <ThreeDCard>
                  <Card className="text-center p-8 hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="space-y-4">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <div className="flex justify-center items-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dwane Almeida",
                text: "A great place to dine in with friends or colleagues for lunch. The restaurant offers lots of options for authentic pizzas, pastas and a variety of other dishes.",
                rating: 5
              },
              {
                name: "Sean Huckstep",
                text: "We showed up at this restaurant around 10:30pm, knowing they closed at 11—and they welcomed us with open arms. Incredible service!",
                rating: 5
              },
              {
                name: "Paulo Benfica",
                text: "Excellent restaurant to appreciate Italian food. Very friendly staff, nice atmosphere with a terrace outside to enjoy a nice meal with friends or family.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <ThreeDCard>
                  <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="space-y-4">
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 italic">"{testimonial.text}"</p>
                      <p className="font-semibold text-gray-900">- {testimonial.name}</p>
                    </CardContent>
                  </Card>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Information Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Restaurant Information</h2>
            <p className="text-xl text-gray-700">Everything you need to know about La Meyrinoise</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Accessibility */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <img 
                      src="/menu/accessibility.jpg" 
                      alt="Accessibility Features" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRThFNUZGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM0QTVGRTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkFjY2Vzc2liaWxpdHk8L3RleHQ+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjEwMCIgcj0iMzAiIGZpbGw9IiM0QTVGRTkiLz4KPHBhdGggZD0iTTIwMCAxMzBWMjAwIiBzdHJva2U9IiM0QTVGRTkiIHN0cm9rZS13aWR0aD0iNCIvPgo8cGF0aCBkPSJNMTcwIDE3MEgyMzAiIHN0cm9rZT0iIzRBNUZFOSIgc3Ryb2tlLXdpZHRoPSI0Ii8+Cjwvc3ZnPgo=';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Wheelchair accessible entrance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Wheelchair accessible seating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Wheelchair accessible restroom</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>

            {/* Popular For */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                    <img 
                      src="/menu/popular-for.jpg" 
                      alt="Popular For" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRkVEN0ExIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNEMTZCMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlBvcHVsYXIgRm9yPC90ZXh0Pgo8c3RhciBjeD0iMjAwIiBjeT0iMTAwIiBmaWxsPSIjRDE2QjIxIi8+CjxzdGFyIGN4PSIxNzAiIGN5PSIxMjAiIGZpbGw9IiNEMTJCMjEiLz4KPHN0YXIgY3g9IjIzMCIgY3k9IjEyMCIgZmlsbD0iI0QxMkIyMSIvPgo8c3RhciBjeD0iMjAwIiBjeT0iODAiIGZpbGw9IiNEMTJCMjEiLz4KPC9zdmc+';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Popular For</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Lunch</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Dinner</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span>Solo dining</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>

            {/* Offerings */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <img 
                      src="/menu/offerings.jpg" 
                      alt="Offerings" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjREZFRURCIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiMyMkM1NUIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk9mZmVyaW5nczwvdGV4dD4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTAwIiByPSIzMCIgZmlsbD0iIzIyQzU1QiIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxMDAiIHI9IjMwIiBmaWxsPSIjMjJDNTVCIi8+CjxjaXJjbGUgY3g9IjI1MCIgY3k9IjEwMCIgcj0iMzAiIGZpbGw9IiMyMkM1NUIiLz4KPC9zdmc+';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Offerings</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Alcohol</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Beer</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Cocktails</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Coffee</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>

            {/* Atmosphere */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                    <img 
                      src="/menu/atmosphere.jpg" 
                      alt="Atmosphere" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNFRkZGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5MzMzRUEiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkF0bW9zcGhlcmU8L3RleHQ+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIyMCIgZmlsbD0iIzkzMzNFQSIvPgo8Y2lyY2xlIGN4PSIxNTAiIGN5PSI2MCIgcj0iMTUiIGZpbGw9IiM5MzMzRUEiLz4KPGNpcmNsZSBjeD0iMjAwIiBjeT0iNzAiIHI9IjE4IiBmaWxsPSIjOTMzM0VBIi8+CjxjaXJjbGUgY3g9IjI1MCIgY3k9IjUwIiByPSIxMiIgZmlsbD0iIzkzMzNFQSIvPgo8Y2lyY2xlIGN4PSIzMDAiIGN5PSI4MCIgcj0iMjAiIGZpbGw9IiM5MzMzRUEiLz4KPC9zdmc+';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Atmosphere</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Casual</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Cozy</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>

            {/* Service Options */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                    <img 
                      src="/menu/service-options.jpg" 
                      alt="Service Options" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRkVFRkVGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNEMjI2MjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlcnZpY2UgT3B0aW9uczwvdGV4dD4KPHJlY3QgeD0iMTUwIiB5PSI4MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI2MCIgZmlsbD0iI0QyMjYyNiIvPgo8cmVjdCB4PSIxNjAiIHk9IjkwIiB3aWR0aD0iODAiIGhlaWdodD0iNDAiIGZpbGw9IiNGRkZGRkYiLz4KPC9zdmc+';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Service Options</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>Outdoor seating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>Takeout</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>Dine-in</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <ThreeDCard>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center">
                    <img 
                      src="/menu/highlights.jpg" 
                      alt="Highlights" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRkZGRjAwIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNGRkE1MDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkhpZ2hsaWdodHM8L3RleHQ+CjxzdGFyIGN4PSIyMDAiIGN5PSIxMDAiIGZpbGw9IiNGRkE1MDAiLz4KPHN0YXIgY3g9IjE3MCIgY3k9IjEyMCIgZmlsbD0iI0ZGQTUwMCIvPgo8c3RhciBjeD0iMjMwIiBjeT0iMTIwIiBmaWxsPSIjRkZBNTAwIi8+CjxzdGFyIGN4PSIyMDAiIGN5PSI4MCIgZmlsbD0iI0ZGQTUwMCIvPgo8L3N2Zz4=';
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Highlights</h3>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Great coffee</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Dessert</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Great wine list</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Rooftop seating</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ThreeDCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Ready for an Authentic Italian Experience?</h2>
            <p className="text-xl mb-8 opacity-90">Join us for a memorable dining experience</p>
            <Button size="lg" variant="secondary" className="px-8 py-3 text-lg">
              Reserve Your Table Now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">La Meyrinoise</h3>
              <p className="text-gray-400">Authentic Italian cuisine in the heart of Meyrin since 1998.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Chem. Antoine-Verchère 1, 1217 Meyrin</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>022 782 19 30</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Opens 9:30 AM</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <a href="/menu" className="block text-gray-400 hover:text-white transition-colors">Menu</a>
                <a href="/reservations" className="block text-gray-400 hover:text-white transition-colors">Reservations</a>
                <a href="/reviews" className="block text-gray-400 hover:text-white transition-colors">Reviews</a>
                <a href="/contact" className="block text-gray-400 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-gray-400">
  <div className="flex flex-col md:flex-row md:justify-between md:items-center text-center md:text-left gap-4">
    
    <p className="text-sm">
      © 2024 La Meyrinoise. All rights reserved.
    </p>

    <span className="text-sm">
      Developed and maintained with ❤️ by{" "}
      <strong>
        <a
          href="https://ai.hridx.tech/"
          className="text-amber-400 underline underline-offset-4"
        >
          HridxAI
        </a>
      </strong>
    </span>

  </div>
</div>

          </div>
        </div>
      </footer>
    </div>
  )
}