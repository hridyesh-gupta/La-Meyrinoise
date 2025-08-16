'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Star, Leaf, ChefHat, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Navigation from '@/components/Navigation'

const menuItems = {
  appetizers: [
    {
      name: "Grilled Eggplant Salad",
      description: "Fresh grilled eggplant with mixed greens and Mediterranean herbs",
      price: "CHF 16",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/grilled-eggplant-salad.jpg"
    },
    {
      name: "Fritto Misto",
      description: "Assorted fried seafood and vegetables with lemon aioli",
      price: "CHF 22",
      vegetarian: false,
      popular: true,
      image: "/menu/dishes/fritto-misto.jpg"
    },
    {
      name: "Salade de Poulpe",
      description: "Fresh octopus salad with cherry tomatoes and arugula",
      price: "CHF 24",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/salade-de-poulpe.jpg"
    },
    {
      name: "Champignons Au Four Avec Frites",
      description: "Baked mushrooms with herbs served with crispy fries",
      price: "CHF 18",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/champignons-au-four.jpg"
    }
  ],
  pizzas: [
    {
      name: "Pizza Estate",
      description: "Summer pizza with fresh tomatoes, mozzarella, and basil",
      price: "CHF 22",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/pizza-estate.jpg"
    },
    {
      name: "Pizza Meyrinoise",
      description: "House specialty with local ingredients and secret recipe",
      price: "CHF 24",
      vegetarian: false,
      popular: true,
      image: "/menu/dishes/pizza-meyrinoise.jpg"
    },
    {
      name: "Pizza Quattro Formaggi",
      description: "Four cheese pizza with mozzarella, gorgonzola, parmesan, and goat cheese",
      price: "CHF 23",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/pizza-quattro-formaggi.jpg"
    },
    {
      name: "Pizza Capriciosa",
      description: "Classic pizza with ham, mushrooms, artichokes, and olives",
      price: "CHF 21",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/pizza-capriciosa.jpg"
    },
    {
      name: "Calzone",
      description: "Folded pizza with ricotta, ham, and mushrooms",
      price: "CHF 20",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/calzone.jpg"
    }
  ],
  pastas: [
    {
      name: "Tagliatelle Au Saumon",
      description: "Fresh tagliatelle with salmon in cream sauce",
      price: "CHF 26",
      vegetarian: false,
      popular: true,
      image: "/menu/dishes/tagliatelle-au-saumon.jpg"
    },
    {
      name: "Tagliatelles",
      description: "Fresh tagliatelle with your choice of sauce",
      price: "CHF 22",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/tagliatelles.jpg"
    },
    {
      name: "Risotto Aux Morilles",
      description: "Creamy risotto with morel mushrooms and parmesan",
      price: "CHF 28",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/risotto-aux-morilles.jpg"
    },
    {
      name: "파스타",
      description: "Assorted pasta dishes with authentic Italian sauces",
      price: "CHF 24",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/pasta.jpg"
    }
  ],
  desserts: [
    {
      name: "Tiramisù",
      description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
      price: "CHF 12",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/tiramisu.jpg"
    },
    {
      name: "Tiramisu Maison",
      description: "House special tiramisu with unique twist",
      price: "CHF 14",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/tiramisu-maison.jpg"
    },
    {
      name: "Limoncello",
      description: "Traditional Italian lemon liqueur, served chilled",
      price: "CHF 6",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/limoncello.jpg"
    }
  ],
  main_courses: [
    {
      name: "Filets de Perche",
      description: "Fresh perch fillets with lemon butter sauce",
      price: "CHF 32",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/filets-de-perche.jpg"
    },
    {
      name: "Escalope Viennoise",
      description: "Breaded veal cutlet with lemon and parsley",
      price: "CHF 28",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/escalope-viennoise.jpg"
    },
    {
      name: "Steak Au Poivre Vert",
      description: "Steak with green peppercorn sauce",
      price: "CHF 38",
      vegetarian: false,
      popular: false,
      image: "/menu/dishes/steak-au-poivre-vert.jpg"
    }
  ],
  beverages: [
    {
      name: "Cappuccino",
      description: "Italian coffee with steamed milk foam",
      price: "CHF 5",
      vegetarian: true,
      popular: false,
      image: "/menu/dishes/cappuccino.jpg"
    },
    {
      name: "Limoncello",
      description: "Traditional Italian lemon liqueur, served chilled",
      price: "CHF 6",
      vegetarian: true,
      popular: true,
      image: "/menu/dishes/limoncello.jpg"
    }
  ]
}

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('pizzas')

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-red-50 to-orange-50 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/menu/restaurant-interior.jpg" 
            alt="La Meyrinoise Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Menu</h1>
            <p className="text-xl md:text-2xl text-gray-100">Authentic Italian flavors crafted with passion</p>
          </motion.div>
        </div>
        
        {/* Decorative chef image */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-0 right-0 w-64 h-64 hidden lg:block"
        >
          <img 
            src="/menu/chef-cooking.jpg" 
            alt="Italian Chef"
            className="w-full h-full object-cover rounded-tl-full opacity-80"
          />
        </motion.div>
      </section>

      {/* Menu Content */}
      <section className="py-16 relative">
        {/* Decorative floating images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-10 left-10 w-24 h-24 rounded-full overflow-hidden hidden lg:block"
        >
          <img 
            src="/menu/pizza.jpg" 
            alt="Pizza decoration"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
          className="absolute bottom-10 right-10 w-32 h-32 rounded-full overflow-hidden hidden lg:block"
        >
          <img 
            src="/menu/pasta.jpg" 
            alt="Pasta decoration"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-6 mb-12">
              <TabsTrigger value="appetizers">Appetizers</TabsTrigger>
              <TabsTrigger value="pizzas">Pizzas</TabsTrigger>
              <TabsTrigger value="pastas">Pastas</TabsTrigger>
              <TabsTrigger value="main_courses">Main Courses</TabsTrigger>
              <TabsTrigger value="desserts">Desserts</TabsTrigger>
              <TabsTrigger value="beverages">Beverages</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {menuItems[selectedCategory as keyof typeof menuItems].map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-all duration-300 overflow-hidden group">
                        <div className="aspect-video bg-gray-100 relative overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                            <div className="flex items-center gap-2">
                              {item.vegetarian && (
                                <Leaf className="w-4 h-4 text-green-600" />
                              )}
                              {item.popular && (
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              )}
                            </div>
                          </div>
                          <p className="text-gray-600 mb-4 text-sm leading-relaxed">{item.description}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-red-600">{item.price}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Special Offers</h2>
            <p className="text-lg text-gray-700">Enjoy our daily specials and promotions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Lunch Special",
                description: "Pizza or Pasta + Drink + Coffee",
                price: "CHF 25",
                time: "11:30 AM - 2:30 PM",
                image: "/menu/lunch-special.jpg"
              },
              {
                title: "Family Deal",
                description: "2 Large Pizzas + 4 Drinks + Dessert",
                price: "CHF 85",
                time: "All Day",
                image: "/menu/family-dining.jpg"
              },
              {
                title: "Happy Hour",
                description: "Selected Drinks & Appetizers",
                price: "20% OFF",
                time: "5:00 PM - 7:00 PM",
                image: "/menu/happy-hour.jpg"
              }
            ].map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="text-center overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={offer.image} 
                      alt={offer.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600">
                      <ChefHat className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{offer.title}</h3>
                    <p className="text-gray-600">{offer.description}</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{offer.time}</span>
                    </div>
                    <p className="text-2xl font-bold text-red-600">{offer.price}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Restaurant Information</h2>
            <p className="text-lg text-gray-700">Everything you need to know about La Meyrinoise</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Accessibility */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/accessibility.jpg" 
                    alt="Accessibility Features"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Accessibility</h3>
                  <div className="space-y-2">
                    {[
                      "Wheelchair-accessible car park",
                      "Wheelchair-accessible entrance",
                      "Wheelchair-accessible seating",
                      "Wheelchair-accessible toilet"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Service Options */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/outdoor-seating.jpg" 
                    alt="Outdoor Seating"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Options</h3>
                  <div className="space-y-2">
                    {[
                      "Outdoor seating",
                      "Takeaway",
                      "Dine-in"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/rooftop-seating.jpg" 
                    alt="Rooftop Seating"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Highlights</h3>
                  <div className="space-y-2">
                    {[
                      "Great coffee",
                      "Great dessert",
                      "Great wine list",
                      "Rooftop seating"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Popular For */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/lunch-scene.jpg" 
                    alt="Popular Dining Scenes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Popular For</h3>
                  <div className="space-y-2">
                    {[
                      "Lunch",
                      "Dinner",
                      "Solo dining"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Offerings */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/offerings.jpg" 
                    alt="Restaurant Offerings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Offerings</h3>
                  <div className="space-y-2">
                    {[
                      "Alcohol",
                      "Beer",
                      "Cocktails",
                      "Coffee",
                      "Late-night food",
                      "Organic dishes",
                      "Wine"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Atmosphere */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video">
                  <img 
                    src="/menu/atmosphere.jpg" 
                    alt="Restaurant Atmosphere"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Atmosphere</h3>
                  <div className="space-y-2">
                    {[
                      "Casual",
                      "Cosy"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/menu/restaurant-interior.jpg" 
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex justify-center mb-8">
              <img 
                src="/menu/chef-cooking.jpg" 
                alt="Italian Chef"
                className="w-32 h-32 rounded-full border-4 border-red-600 shadow-lg"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Taste Italy?</h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Book your table and enjoy our authentic cuisine in the heart of Meyrin
            </p>
            <Button size="lg" variant="secondary" className="px-8 py-3 text-lg bg-red-600 hover:bg-red-700 text-white">
              Make a Reservation
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}