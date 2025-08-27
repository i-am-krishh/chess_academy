import { motion } from 'framer-motion'
import { Crown, Star, Trophy, Eye, Users } from 'lucide-react'

const MeetCoaches = ({ setCurrentPage }) => {
  const featuredCoaches = [
    {
      name: "GM Alexandra Petrov",
      title: "International Grandmaster",
      specialty: "Opening Theory & Endgames",
      rating: "2650",
      achievements: "3x World Championship Finalist",
      image: "👩‍🏫",
      icon: Crown,
      color: "from-yellow-500 to-orange-600"
    },
    {
      name: "GM Marcus Chen", 
      title: "Grandmaster",
      specialty: "Tactical Training & Psychology",
      rating: "2580",
      achievements: "Olympic Gold Medalist",
      image: "👨‍🏫",
      icon: Trophy,
      color: "from-cyan-500 to-blue-600"
    },
    {
      name: "IM Sarah Williams",
      title: "International Master", 
      specialty: "Youth Development",
      rating: "2420",
      achievements: "World Youth Champion",
      image: "👩‍💼",
      icon: Star,
      color: "from-purple-500 to-pink-600"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0, rotateY: -15 },
    visible: {
      y: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 px-4 bg-gray-900/30 relative overflow-hidden">
      {/* Background Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundImage: 'radial-gradient(circle, #00d4ff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
            animate={{
              textShadow: [
                '0 0 10px rgba(139, 92, 246, 0.5)',
                '0 0 20px rgba(139, 92, 246, 0.8)',
                '0 0 10px rgba(139, 92, 246, 0.5)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            MEET OUR <span className="text-purple-400">GRANDMASTERS</span>
          </motion.h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn from world-class masters who have competed at the highest levels 
            and dedicated their expertise to developing the next generation of champions.
          </p>
        </motion.div>

        {/* Coaches Grid */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featuredCoaches.map((coach, index) => {
            const IconComponent = coach.icon
            return (
              <motion.div 
                key={index}
                className="bg-black/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover-glow group cursor-pointer relative overflow-hidden"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Gradient */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${coach.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  initial={{ scale: 0, rotate: 45 }}
                  whileHover={{ scale: 1.5, rotate: 0 }}
                />

                {/* Coach Avatar */}
                <div className="text-center mb-6 relative">
                  <motion.div 
                    className="text-6xl mb-4 relative"
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  >
                    {coach.image}
                    <motion.div
                      className="absolute -top-2 -right-2 text-purple-400"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </motion.div>
                  </motion.div>
                  
                  <h3 className="font-orbitron text-xl font-bold text-white mb-1">
                    {coach.name}
                  </h3>
                  <motion.p 
                    className="text-purple-400 font-semibold mb-2 flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Crown className="w-4 h-4 mr-1" />
                    {coach.title}
                  </motion.p>
                  <p className="text-gray-300 text-sm">{coach.specialty}</p>
                </div>

                {/* Stats */}
                <div className="space-y-3 mb-6">
                  <motion.div 
                    className="flex justify-between items-center p-2 bg-gray-800/30 rounded-lg"
                    whileHover={{ backgroundColor: 'rgba(0, 212, 255, 0.1)' }}
                  >
                    <span className="text-gray-400 flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Rating:
                    </span>
                    <motion.span 
                      className="text-cyan-400 font-bold"
                      animate={{
                        textShadow: [
                          '0 0 5px #00d4ff',
                          '0 0 10px #00d4ff',
                          '0 0 5px #00d4ff'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      {coach.rating}
                    </motion.span>
                  </motion.div>
                  <div className="text-center p-2 bg-purple-500/10 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1 flex items-center justify-center">
                      <Trophy className="w-3 h-3 mr-1" />
                      Achievement:
                    </div>
                    <div className="text-purple-400 font-semibold text-sm">{coach.achievements}</div>
                  </div>
                </div>

                {/* View Profile Button */}
                <motion.button 
                  className="w-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-400 text-purple-400 py-2 rounded-lg font-semibold hover:from-purple-500 hover:to-cyan-500 hover:text-white transition-all duration-300 flex items-center justify-center"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Profile
                </motion.button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* View All Coaches CTA */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.button 
            onClick={() => setCurrentPage('coaches')}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover-glow animate-pulse-glow flex items-center mx-auto"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 30px rgba(139, 92, 246, 0.8)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Users className="w-5 h-5 mr-2" />
            Meet All Our Grandmasters
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default MeetCoaches