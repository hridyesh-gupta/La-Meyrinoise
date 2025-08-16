'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Star, ThumbsUp, MessageCircle, Clock, MapPin, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import Navigation from '@/components/Navigation'

const reviews = [
  {
    id: 1,
    name: "Dwane Almeida",
    role: "Local Guide",
    reviews: 59,
    photos: 190,
    rating: 5,
    date: "4 months ago",
    text: "A great place to dine in with friends or colleagues for lunch. The restaurant offers lots of options for authentic pizzas, pastas and a variety of other dishes. The staff is friendly and welcoming. Shaded terrace sitting options available.",
    helpful: 15
  },
  {
    id: 2,
    name: "Sean Huckstep",
    role: "Customer",
    reviews: 2,
    photos: 0,
    rating: 5,
    date: "2 weeks ago",
    text: "A Night We'll Never Forget - We showed up at this restaurant around 10:30pm, knowing they closed at 11—and they welcomed us with open arms. Incredible service! The food was amazing, and the atmosphere was perfect for a late-night dinner.",
    helpful: 8
  },
  {
    id: 3,
    name: "Kami Huckstep",
    role: "Customer",
    reviews: 4,
    photos: 0,
    rating: 5,
    date: "2 weeks ago",
    text: "Stumbled upon La Meyrinoise late at night and so glad we did - super friendly staff, delicious and flavorful food! The pizza was perfectly cooked and the pasta was incredible.",
    helpful: 6
  },
  {
    id: 4,
    name: "Paulo Benfica",
    role: "Local Guide",
    reviews: 19,
    photos: 61,
    rating: 5,
    date: "8 years ago",
    text: "Excellent restaurant to appreciate Italian food. Very friendly staff, nice atmosphere with a terrace outside to enjoy a nice meal with friends or family. Strongly recommended! We had a pasta trilogy that was absolutely delicious! Want to come back again!",
    helpful: 23
  },
  {
    id: 5,
    name: "Abdullah Alkhowaiter",
    role: "Local Guide",
    reviews: 377,
    photos: 2029,
    rating: 5,
    date: "3 years ago",
    text: "Really a very good Italian restaurant, I have been eating Italian food for so long, it's one of the best around here. The authentic flavors and warm atmosphere make it a must-visit.",
    helpful: 18
  },
  {
    id: 6,
    name: "Adrian de la Haye",
    role: "Customer",
    reviews: 9,
    photos: 0,
    rating: 5,
    date: "6 months ago",
    text: "Loved it. Great Food. The restaurant was busy, so that created a good atmosphere, staff were friendly and who can say no to a limencello 😉",
    helpful: 12
  },
  {
    id: 7,
    name: "Elizaveta Cherepanova",
    role: "Local Guide",
    reviews: 237,
    photos: 612,
    rating: 5,
    date: "5 years ago",
    text: "This place is really nice! I've visited it with my colleagues and we spent great time here. I ordered pizza Esotica with pineapples and ham. That was big for me, but so delicious!",
    helpful: 14
  },
  {
    id: 8,
    name: "Fam M Y",
    role: "Local Guide",
    reviews: 98,
    photos: 163,
    rating: 5,
    date: "2 years ago",
    text: "The staff here do not seem to speak English generally, except for a male waiter who was very friendly and acrobatic in his style of serving - we can see that he enjoys and finds joy in his work. The waiter was friendly and helpful.",
    helpful: 9
  },
  {
    id: 9,
    name: "Ellis Kay",
    role: "Local Guide",
    reviews: 24,
    photos: 0,
    rating: 5,
    date: "3 years ago",
    text: "My favourite pizzeria to go to in the area, because the service is fast and very friendly. The atmosphere is always relaxed, even when the restaurant is busy. For this reason, it's an excellent place to take friends, even in large groups. I've even taken my dog before, and he wasn't stressed by the environment at all.",
    helpful: 16
  },
  {
    id: 10,
    name: "Fikirte Gobezie",
    role: "Customer",
    reviews: 9,
    photos: 0,
    rating: 5,
    date: "6 years ago",
    text: "The staff are Amazing!! very kind! We have been going there for a while and they always greet us very well. They make sure we have what we want. The food is amazing and not at all overpriced. I would say this is the best pizza restaurant in Geneva!!",
    helpful: 11
  },
  {
    id: 11,
    name: "Bob Spilnt",
    role: "Local Guide",
    reviews: 53,
    photos: 23,
    rating: 5,
    date: "9 months ago",
    text: "I've been twice here, and it's been always a great pleasure; when I feel nostalgia for italian flavours, this is the place.",
    helpful: 7
  },
  {
    id: 12,
    name: "Latchezar Betev",
    role: "Local Guide",
    reviews: 216,
    photos: 798,
    rating: 5,
    date: "5 months ago",
    text: "Super friendly staff, great pizza, pasta and deserts. Invariably good quality food and service over many years. The limoncello is a must. Very good for group visits.",
    helpful: 13
  },
  {
    id: 13,
    name: "Oliver Robins",
    role: "Local Guide",
    reviews: 34,
    photos: 1,
    rating: 5,
    date: "7 years ago",
    text: "Extensive pizza selection of the thin crust variety. Very good food and service, especially if you don't speak much French. The quality is evident as the place was fairly busy even on Wednesday night, but we never felt rushed or unwelcome.",
    helpful: 10
  },
  {
    id: 14,
    name: "Etienne Dreyer",
    role: "Local Guide",
    reviews: 27,
    photos: 15,
    rating: 5,
    date: "6 years ago",
    text: "The friendly staff have accommodated 6-12 of us there three times now and each experience has been very positive. I found the pizzas to be a good size and they didn't keep us waiting long.",
    helpful: 8
  },
  {
    id: 15,
    name: "James Natoli",
    role: "Local Guide",
    reviews: 114,
    photos: 42,
    rating: 5,
    date: "7 years ago",
    text: "This restaurant is colloquially known as R4, because so many CERN employees go there. Make reservations because it is almost always crowded. The food is incredible, very authentic, great location right off of the 18 and 14 trams.",
    helpful: 19
  },
  {
    id: 16,
    name: "Simon Conway",
    role: "Local Guide",
    reviews: 309,
    photos: 41,
    rating: 5,
    date: "2 months ago",
    text: "It gets very busy but had another brilliant visits staff are excellent 👏 👍",
    helpful: 14
  },
  {
    id: 17,
    name: "Marios",
    role: "Local Guide",
    reviews: 421,
    photos: 5770,
    rating: 5,
    date: "6 years ago",
    text: "Great italian restaurants with the big variety of options and huge portions. The prices are reasonable and the atmosphere especially when seating outside in summer is amazing. The service is also very fast and the staff very friendly.",
    helpful: 22
  },
  {
    id: 18,
    name: "Nikolas Rizos",
    role: "Customer",
    reviews: 15,
    photos: 0,
    rating: 5,
    date: "5 years ago",
    text: "1. Very nice authentic Italian pizza (I had the tartufata with truffle), 2. Great service 3. Fantastic Tiramisu!!!! :)",
    helpful: 12
  },
  {
    id: 19,
    name: "Maria João Saldanha",
    role: "Customer",
    reviews: 9,
    photos: 0,
    rating: 5,
    date: "6 years ago",
    text: "A comfortable and informal restaurant to have a nice pizza and pasta. We love the atmosphere and the welcoming staff. The newly covered esplanade seems to work well.",
    helpful: 7
  },
  {
    id: 20,
    name: "Ole Gunnar Sveen",
    role: "Local Guide",
    reviews: 55,
    photos: 74,
    rating: 5,
    date: "6 years ago",
    text: "Great food and even greater atmosphere! Be it on the terrace in summer or in the cozy basement in winter, La Meyrinoise is our number one preference for a get-together among colleagues and friends.",
    helpful: 11
  },
  {
    id: 21,
    name: "Mark Kovacs",
    role: "Local Guide",
    reviews: 51,
    photos: 91,
    rating: 5,
    date: "5 years ago",
    text: "Always very good food and very kind staff. They have their style. Excellent octopus salad and pizza.",
    helpful: 9
  },
  {
    id: 22,
    name: "Simao Campos Neto",
    role: "Local Guide",
    reviews: 234,
    photos: 1295,
    rating: 5,
    date: "2 years ago",
    text: "Very authentic Italian restaurant with good food, 'family & friends' ambiance and friendly service. Plus a lemoncello on the house at the end...",
    helpful: 15
  },
  {
    id: 23,
    name: "George Pipilis",
    role: "Local Guide",
    reviews: 19,
    photos: 3,
    rating: 5,
    date: "7 years ago",
    text: "The best pizza place in the Geneva area. Low prices (compared to the rest of Switzerland), very friendly staff and a wide selection of meals.",
    helpful: 13
  },
  {
    id: 24,
    name: "Benedikt Würkner",
    role: "Local Guide",
    reviews: 34,
    photos: 127,
    rating: 5,
    date: "8 years ago",
    text: "Amazing food and a very nice waiter made our visit a really enjoyable one. Réservation recommended",
    helpful: 8
  },
  {
    id: 25,
    name: "Léon van Riesen",
    role: "Local Guide",
    reviews: 20,
    photos: 0,
    rating: 5,
    date: "1 year ago",
    text: "Always great service, atmosphere, quality and quantity of food.",
    helpful: 10
  },
  {
    id: 26,
    name: "Youssef Kerbic",
    role: "Customer",
    reviews: 3,
    photos: 0,
    rating: 5,
    date: "6 years ago",
    text: "Seek no further! Authentic Italian Italian cuisine in great welcoming and relaxing atmosphere",
    helpful: 6
  },
  {
    id: 27,
    name: "Reid Pinkham",
    role: "Local Guide",
    reviews: 128,
    photos: 358,
    rating: 5,
    date: "8 years ago",
    text: "Great pizza and great staff! We were in a big group and had prompt service with a very friendly waiter.",
    helpful: 11
  },
  {
    id: 28,
    name: "Friederike Bock",
    role: "Customer",
    reviews: 16,
    photos: 0,
    rating: 5,
    date: "6 years ago",
    text: "Really nice pizzeria. Good and friendly staff. Always feel welcome when I am there.",
    helpful: 7
  },
  {
    id: 29,
    name: "Doug White",
    role: "Local Guide",
    reviews: 180,
    photos: 571,
    rating: 5,
    date: "7 years ago",
    text: "Nice atmosphere and great service!",
    helpful: 8
  },
  {
    id: 30,
    name: "Vittorio Corrò",
    role: "Local Guide",
    reviews: 13,
    photos: 2,
    rating: 5,
    date: "8 years ago",
    text: "This is an amazing Italian restaurant in Meyrin. We were served quickly even if there were a lot of people and the Pizza was very good.",
    helpful: 9
  },
  {
    id: 31,
    name: "Carsten Burgard",
    role: "Local Guide",
    reviews: 124,
    photos: 16,
    rating: 5,
    date: "6 years ago",
    text: "Nice pizza place, super friendly service, good food, quite inexpensive for Geneva standards!",
    helpful: 12
  },
  {
    id: 32,
    name: "Boris Betev",
    role: "Customer",
    reviews: 2,
    photos: 0,
    rating: 5,
    date: "5 years ago",
    text: "One of the best pizzerias in Geneva. Excellent pizzas, and the tiramisu and limoncello are must tries.",
    helpful: 10
  },
  {
    id: 33,
    name: "Razvan Nica",
    role: "Local Guide",
    reviews: 31,
    photos: 0,
    rating: 5,
    date: "6 years ago",
    text: "Very nice terrace and restaurant, good pizzas and excellent wine. Very nice service.",
    helpful: 8
  },
  {
    id: 34,
    name: "Stefan Stancu",
    role: "Local Guide",
    reviews: 27,
    photos: 27,
    rating: 5,
    date: "2 years ago",
    text: "Good (and huge) pizza, quick service. Kindly offered limoncello on the house.",
    helpful: 9
  },
  {
    id: 35,
    name: "César Carpinteiro",
    role: "Local Guide",
    reviews: 94,
    photos: 24,
    rating: 5,
    date: "8 years ago",
    text: "This restaurant serves good pasta and pizzas at a fair price. The staff is always very friendly.",
    helpful: 11
  },
  {
    id: 36,
    name: "Sascha Mehlhase",
    role: "Local Guide",
    reviews: 421,
    photos: 231,
    rating: 5,
    date: "7 years ago",
    text: "Nice place, good food, works for groups (if you make a reservation)",
    helpful: 9
  },
  {
    id: 37,
    name: "Iker Loic de Icaza Astiz",
    role: "Local Guide",
    reviews: 28,
    photos: 28,
    rating: 5,
    date: "7 years ago",
    text: "Tasty pizzas and amusing service. A great place to have dinner if you're at CERN",
    helpful: 8
  },
  {
    id: 38,
    name: "Yngve Valskår",
    role: "Local Guide",
    reviews: 22,
    photos: 10,
    rating: 5,
    date: "6 years ago",
    text: "Good authentic Italian food. Good price and complementary digestive shot",
    helpful: 7
  },
  {
    id: 39,
    name: "Radoslav Marchevsky",
    role: "Local Guide",
    reviews: 107,
    photos: 52,
    rating: 5,
    date: "6 years ago",
    text: "Best restaurant in Meyrin!!! The staff is amazing and the penne calabrese are out of this world!!",
    helpful: 14
  },
  {
    id: 40,
    name: "Marco Pezzetti",
    role: "Customer",
    reviews: 8,
    photos: 0,
    rating: 5,
    date: "2 years ago",
    text: "The authentic place of good pasta and pizza!",
    helpful: 6
  }
]

export default function ReviewsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const filteredReviews = reviews.filter(review => {
    if (selectedFilter === 'all') return true
    if (selectedFilter === '5') return review.rating === 5
    if (selectedFilter === '4') return review.rating === 4
    return true
  })

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'newest') {
      // Simple sort by date (in real app, would parse dates properly)
      return b.id - a.id
    }
    if (sortBy === 'highest') {
      return b.rating - a.rating
    }
    if (sortBy === 'helpful') {
      return b.helpful - a.helpful
    }
    return 0
  })

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const totalReviews = reviews.length
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / totalReviews) * 100
  }))

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Customer Reviews</h1>
            <p className="text-xl text-gray-700">See what our customers have to say about their dining experience</p>
          </motion.div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Overall Rating */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-6xl font-bold text-gray-900 mb-2">{averageRating.toFixed(1)}</div>
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-lg text-gray-700 mb-2">Based on {totalReviews} reviews</p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <Award className="w-4 h-4" />
                  <span>Excellent Restaurant</span>
                </div>
              </div>
            </motion.div>

            {/* Rating Distribution */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Rating Distribution</h3>
                <div className="space-y-3">
                  {ratingDistribution.map(({ rating, count, percentage }) => (
                    <div key={rating} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-16">
                        <span className="text-sm font-medium">{rating}</span>
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      </div>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600 w-12 text-right">
                        {count}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters and Sorting */}
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('all')}
              >
                All Reviews
              </Button>
              <Button
                variant={selectedFilter === '5' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('5')}
              >
                5 Stars
              </Button>
              <Button
                variant={selectedFilter === '4' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('4')}
              >
                4 Stars
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border rounded px-3 py-1 text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="highest">Highest Rating</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews List */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <AnimatePresence>
              {sortedReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback>
                            {review.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{review.name}</h3>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span>{review.role}</span>
                                {review.reviews > 0 && (
                                  <span>• {review.reviews} reviews</span>
                                )}
                                {review.photos > 0 && (
                                  <span>• {review.photos} photos</span>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex gap-1 mb-1">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                                ))}
                              </div>
                              <div className="text-sm text-gray-500">{review.date}</div>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-4 leading-relaxed">{review.text}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <button className="flex items-center gap-1 hover:text-red-600 transition-colors">
                              <ThumbsUp className="w-4 h-4" />
                              <span>Helpful ({review.helpful})</span>
                            </button>
                            <button className="flex items-center gap-1 hover:text-red-600 transition-colors">
                              <MessageCircle className="w-4 h-4" />
                              <span>Comment</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Write Review CTA */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Share Your Experience</h2>
            <p className="text-lg text-gray-700 mb-8">Help others discover the authentic taste of Italy at La Meyrinoise</p>
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
              Write a Review
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}