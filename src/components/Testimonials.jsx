import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star, TrendingUp, Trophy, Award, Users } from 'lucide-react'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "David Rodriguez",
      title: "FIDE Master",
      rating: "2380",
      quote: "The Apex Chess Academy transformed my understanding of the game. The personalized coaching and cutting-edge analysis tools helped me achieve my FM title in just 18 months.",
      achievement: "Gained 400 rating points",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600"
    },
    {
      name: "Emma Thompson", 
      title: "National Champion",
      rating: "2150",
      quote: "The tactical training program here is unmatched. My pattern recognition improved dramatically, and I won my first national tournament within a year of joining.",
      achievement: "Won National Championship",
      icon: Trophy,
      color: "from-yellow-500 to-orange-600"
    },
    {
      name: "Alex Kim",
      title: "Candidate Master",
      rating: "2050",
      quote: "From a complete beginner to CM level - the structured curriculum and supportive environment at Apex made this incredible journey possible.",
      achievement: "0 to 2050 rating in 2 years",
      icon: Star,
      color: "from-blue-500 to-cyan-600"
    },
    {
      name: "Maria Santos",
      title: "WIM",
      rating: "2280",
      quote: "The psychological training component sets Apex apart. Learning to manage time pressure and maintain focus under stress was game-changing for my tournament performance.",
      achievement: "Women's International Master",
      icon: Award,
      color: "from-purple-500 to-pink-600"
    }
  ]

  const stats = [
    { number: "95%", label: "Rating Improvement", icon: TrendingUp, color: "text-purple-400", border: "border-purple-500/30" },
    { number: "50+", label: "Titled Players", icon: Award, color: "text-cyan-400", border: "border-cyan-500/30" },
    { number: "200+", label: "Tournament Wins", icon: Trophy, color: "text-purple-400", border: "border-purple-500/30" },
    { number: "4.9/5", label: "Student Rating", icon: Star, color: "text-cyan-400", border: "border-cyan-500/30" }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section className="bg-black py-20 px-4 relative overflow-hidden font-sans">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
          <div 
              className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJ0cmFuc3BhcmVudCI+PC9yZWN0PjxwYXRoIGQ9Ik0gMTAsMCAwLDEwIDEwLDIwIDIwLDEwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+PC9zdmc+')] opacity-20"
              style={{ backgroundSize: '20px 20px' }}
          ></div>
      </div>


      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center"
            animate={{
              textShadow: [
                '0 0 10px rgba(0, 212, 255, 0.5)',
                '0 0 20px rgba(0, 212, 255, 0.8)',
                '0 0 10px rgba(0, 212, 255, 0.5)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Users className="w-12 h-12 mr-4 text-cyan-400" />
            SUCCESS <span className="text-cyan-400">STORIES</span>
          </motion.h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hear from our students who have achieved remarkable success through 
            our innovative training methodology and expert guidance.
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div 
          className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8 md:p-12 mb-8 relative overflow-hidden"
           whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)' }}
          transition={{ duration: 0.3 }}
        >
          {/* Background Gradient */}
          <AnimatePresence>
            <motion.div 
              className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${testimonials[currentTestimonial].color} opacity-10`}
              key={currentTestimonial}
              initial={{ opacity: 0, scale: 1.5 }}
              animate={{ opacity: 0.1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.7 }}
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div 
              key={currentTestimonial}
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Quote Icon */}
              <motion.div 
                className="flex justify-center mb-6"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Quote className="w-16 h-16 text-cyan-400 opacity-50" />
              </motion.div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed italic">
                {testimonials[currentTestimonial].quote}
              </blockquote>

              {/* Student Info */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="text-center md:text-left">
                  <h4 className="font-orbitron text-xl font-bold text-white flex items-center justify-center md:justify-start">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-cyan-400 font-semibold flex items-center justify-center md:justify-start">
                    <Star className="w-4 h-4 mr-1" />
                    {testimonials[currentTestimonial].title}
                  </p>
                  <p className="text-gray-400">
                    Rating: {testimonials[currentTestimonial].rating}
                  </p>
                </div>
                
                <motion.div 
                  className={`bg-gradient-to-r ${testimonials[currentTestimonial].color} bg-opacity-20 border border-cyan-400 rounded-lg px-4 py-2 flex items-center`}
                  whileHover={{ scale: 1.05 }}
                >
                  {React.createElement(testimonials[currentTestimonial].icon, { className: "w-4 h-4 mr-2 text-cyan-400" })}
                  <div className="text-sm text-cyan-400 font-semibold">
                    {testimonials[currentTestimonial].achievement}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center space-x-3 mb-8">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial 
                  ? 'bg-cyan-400 scale-125' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div 
                key={index}
                className={`bg-black/50 border ${stat.border} rounded-lg p-4`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 10px 25px rgba(0, 212, 255, 0.2)'
                }}
              >
                <motion.div 
                  className={`text-3xl font-orbitron font-bold ${stat.color} flex items-center justify-center mb-2`}
                  animate={{
                    textShadow: [
                      '0 0 8px currentColor',
                      '0 0 16px currentColor',
                      '0 0 8px currentColor'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                >
                  <IconComponent className="w-6 h-6 mr-2" />
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials;
