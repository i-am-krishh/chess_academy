const Coaches = () => {
  const coaches = [
    {
      name: "GM Viktor Petrov",
      title: "Founder & Head Coach",
      rating: "2720",
      peakRating: "2745",
      specialty: "Opening Theory & Strategic Planning",
      achievements: [
        "Former World Championship Candidate",
        "3x National Champion",
        "Chess Olympiad Gold Medalist"
      ],
      experience: "25+ years",
      languages: ["English", "Russian", "German"],
      image: "👨‍🏫",
      bio: "Founder of Apex Chess Academy with over two decades of professional chess experience. Known for his innovative teaching methods and deep understanding of modern chess theory."
    },
    {
      name: "GM Alexandra Petrov", 
      title: "International Grandmaster",
      rating: "2650",
      peakRating: "2680",
      specialty: "Endgame Mastery & Tactical Training",
      achievements: [
        "Women's World Championship Finalist",
        "European Champion 2019",
        "Chess.com Speed Chess Champion"
      ],
      experience: "18+ years",
      languages: ["English", "Russian", "Spanish"],
      image: "👩‍🏫",
      bio: "Renowned for her exceptional endgame technique and ability to simplify complex positions. Specializes in developing tactical vision in students."
    },
    {
      name: "GM Marcus Chen",
      title: "Grandmaster & Sports Psychologist", 
      rating: "2580",
      peakRating: "2615",
      specialty: "Psychological Training & Tournament Preparation",
      achievements: [
        "Olympic Team Gold Medalist",
        "World Rapid Championship Semifinalist", 
        "PhD in Sports Psychology"
      ],
      experience: "15+ years",
      languages: ["English", "Mandarin", "Japanese"],
      image: "👨‍💼",
      bio: "Unique combination of chess mastery and psychological expertise. Helps students develop mental resilience and peak performance mindset."
    },
    {
      name: "IM Sarah Williams",
      title: "International Master & Youth Specialist",
      rating: "2420",
      peakRating: "2465",
      specialty: "Youth Development & Beginner Training",
      achievements: [
        "World Youth Champion U16",
        "National Scholastic Coach of the Year",
        "FIDE Trainer Certification"
      ],
      experience: "12+ years", 
      languages: ["English", "French"],
      image: "👩‍💼",
      bio: "Passionate about nurturing young talent and making chess accessible to beginners. Expert in age-appropriate teaching methodologies."
    },
    {
      name: "GM Dmitri Volkov",
      title: "Grandmaster & Opening Specialist",
      rating: "2630",
      peakRating: "2670",
      specialty: "Opening Preparation & Computer Analysis",
      achievements: [
        "European Individual Champion",
        "Opening Theory Author",
        "ChessBase Contributor"
      ],
      experience: "20+ years",
      languages: ["English", "Russian", "Ukrainian"],
      image: "👨‍🔬",
      bio: "Leading expert in modern opening theory and computer-assisted analysis. Helps students build comprehensive opening repertoires."
    },
    {
      name: "WGM Elena Rodriguez",
      title: "Women's Grandmaster",
      rating: "2480",
      peakRating: "2520", 
      specialty: "Positional Play & Game Analysis",
      achievements: [
        "Women's Continental Champion",
        "Chess Olympiad Team Captain",
        "International Arbiter"
      ],
      experience: "16+ years",
      languages: ["English", "Spanish", "Portuguese"],
      image: "👩‍⚖️",
      bio: "Master of positional chess with exceptional analytical skills. Specializes in helping students understand complex strategic concepts."
    }
  ]

  const getTitleColor = (title) => {
    if (title.includes('Founder')) return 'text-yellow-400'
    if (title.includes('Grandmaster') && !title.includes('Women')) return 'text-cyan-400'
    if (title.includes('Women\'s Grandmaster')) return 'text-purple-400'
    if (title.includes('International Master')) return 'text-green-400'
    return 'text-gray-400'
  }

  const getTitleBorder = (title) => {
    if (title.includes('Founder')) return 'border-yellow-500/30'
    if (title.includes('Grandmaster') && !title.includes('Women')) return 'border-cyan-500/30'
    if (title.includes('Women\'s Grandmaster')) return 'border-purple-500/30'
    if (title.includes('International Master')) return 'border-green-500/30'
    return 'border-gray-500/30'
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-orbitron text-5xl md:text-6xl font-bold text-white mb-8">
            OUR <span className="text-cyan-400">GRANDMASTERS</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
            Learn from world-class masters who have competed at the highest levels and dedicated 
            their expertise to developing the next generation of chess champions.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-black/50 border border-cyan-500/30 rounded-lg p-4">
              <div className="text-2xl font-orbitron font-bold text-cyan-400">15</div>
              <div className="text-gray-400">Expert Coaches</div>
            </div>
            <div className="bg-black/50 border border-purple-500/30 rounded-lg p-4">
              <div className="text-2xl font-orbitron font-bold text-purple-400">8</div>
              <div className="text-gray-400">Grandmasters</div>
            </div>
            <div className="bg-black/50 border border-cyan-500/30 rounded-lg p-4">
              <div className="text-2xl font-orbitron font-bold text-cyan-400">2650+</div>
              <div className="text-gray-400">Avg Rating</div>
            </div>
            <div className="bg-black/50 border border-purple-500/30 rounded-lg p-4">
              <div className="text-2xl font-orbitron font-bold text-purple-400">150+</div>
              <div className="text-gray-400">Years Combined</div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaches Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {coaches.map((coach, index) => (
              <div 
                key={index}
                className={`bg-black/50 backdrop-blur-sm border ${getTitleBorder(coach.title)} rounded-2xl p-8 hover-glow group`}
              >
                {/* Coach Header */}
                <div className="flex items-start gap-6 mb-6">
                  <div className="text-6xl group-hover:animate-pulse">
                    {coach.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-orbitron text-2xl font-bold text-white mb-2">
                      {coach.name}
                    </h3>
                    <p className={`${getTitleColor(coach.title)} font-semibold mb-3`}>
                      {coach.title}
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Current Rating:</span>
                        <div className="text-cyan-400 font-bold">{coach.rating}</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Peak Rating:</span>
                        <div className="text-purple-400 font-bold">{coach.peakRating}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specialty */}
                <div className="mb-6">
                  <div className="text-sm text-gray-400 mb-2">Specialty</div>
                  <div className="bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-400 rounded-lg px-4 py-2">
                    <div className="text-cyan-400 font-semibold">{coach.specialty}</div>
                  </div>
                </div>

                {/* Bio */}
                <div className="mb-6">
                  <p className="text-gray-300 leading-relaxed">{coach.bio}</p>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="font-orbitron text-lg font-bold text-white mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {coach.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div>
                    <div className="text-gray-400 mb-1">Experience</div>
                    <div className="text-white font-semibold">{coach.experience}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 mb-1">Languages</div>
                    <div className="text-white">{coach.languages.join(', ')}</div>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-400 text-cyan-400 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-600 hover:text-white transition-all duration-300">
                  Book Session with {coach.name.split(' ')[1]}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Philosophy */}
      <section className="py-16 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-orbitron text-4xl font-bold text-center text-white mb-12">
            OUR COACHING <span className="text-purple-400">PHILOSOPHY</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black/50 border border-cyan-500/30 rounded-xl p-6 text-center hover-glow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-orbitron text-xl font-bold text-white mb-3">Personalized Approach</h3>
              <p className="text-gray-300">
                Every student receives a customized training plan based on their unique strengths, 
                weaknesses, and goals.
              </p>
            </div>
            <div className="bg-black/50 border border-purple-500/30 rounded-xl p-6 text-center hover-glow">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="font-orbitron text-xl font-bold text-white mb-3">Holistic Development</h3>
              <p className="text-gray-300">
                We focus not just on chess skills, but also on mental resilience, 
                time management, and competitive psychology.
              </p>
            </div>
            <div className="bg-black/50 border border-cyan-500/30 rounded-xl p-6 text-center hover-glow">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-orbitron text-xl font-bold text-white mb-3">Continuous Innovation</h3>
              <p className="text-gray-300">
                Our coaches stay at the forefront of chess theory and training methodologies, 
                incorporating the latest insights and technology.
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover-glow animate-pulse-glow">
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Coaches