import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0A0A16]">
      {/* Minimalist Sky Illustration */}
      <div className="absolute inset-0 z-0">
        {/* Sky Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1B4B] via-[#4C1D95] to-[#DB2777] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F472B6]/20 via-transparent to-transparent" />
        
        {/* Celestial Glow */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full h-[60%] bg-[#8B5CF6]/10 blur-[120px] rounded-full" />

        {/* Small Vector Stars */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: Math.random() }}
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute bg-white rounded-full"
              style={{
                top: `${Math.random() * 70}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                boxShadow: '0 0 4px rgba(255,255,255,0.8)',
              }}
            />
          ))}
        </div>

        {/* Shooting Stars - Moving from top to bottom behind text */}
        {[1, 2, 3].map((id) => (
          <motion.div
            key={`shooting-star-${id}`}
            initial={{ x: '100%', y: '-10%', opacity: 0 }}
            animate={{ 
              x: ['100%', '-20%'], 
              y: ['-10%', '110%'], 
              opacity: [0, 1, 1, 0] 
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              delay: id * 4,
              repeat: Infinity,
              repeatDelay: Math.random() * 8 + 5,
              ease: "linear"
            }}
            className="absolute w-[1px] h-[150px] bg-gradient-to-t from-transparent via-white to-white blur-[1px] rotate-[35deg] pointer-events-none"
            style={{
              left: `${Math.random() * 80 + 10}%`,
              zIndex: 5
            }}
          />
        ))}

        {/* Flat Mountain Silhouettes */}
        <div className="absolute bottom-0 w-full h-[35%] z-10">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full preserve-3d" preserveAspectRatio="none">
            {/* Back Mountain Range */}
            <path 
              fill="#1e1b4b" 
              fillOpacity="1" 
              d="M0,224L80,202.7C160,181,320,139,480,144C640,149,800,203,960,208C1120,213,1280,171,1360,149.3L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
              className="opacity-40"
            ></path>
            {/* Front Mountain Range */}
            <path 
              fill="#110e2e" 
              fillOpacity="1" 
              d="M0,288L120,266.7C240,245,480,203,720,208C960,213,1200,267,1320,293.3L1440,320L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
            ></path>
          </svg>
        </div>
      </div>

      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-serif italic text-[clamp(60px,12vw,150px)] leading-none mb-4 tracking-tighter glass-chrome-text">
            P
            <span className="relative inline-flex items-center justify-center">
              O
              {/* The "Landing" Shooting Star */}
              <motion.div
                initial={{ x: '100vw', y: '-100vh', opacity: 0, scale: 0.5 }}
                animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.16, 1, 0.3, 1], // Custom cinematic ease
                  delay: 1 
                }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                {/* The "Star" that remains/glows - Now a Star shape */}
                <motion.div 
                  initial={{ rotate: -45 }}
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.9, 1, 0.9],
                    rotate: [-45, -30, -45],
                    filter: [
                      'drop-shadow(0 0 8px rgba(255,255,255,0.8))',
                      'drop-shadow(0 0 20px rgba(255,255,255,1))',
                      'drop-shadow(0 0 8px rgba(255,255,255,0.8))'
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-white relative top-[-0.05em]"
                >
                  <Star fill="white" size={32} className="w-[1.8rem] h-[1.8rem] md:w-[3rem] md:h-[3rem] lg:w-[5rem] lg:h-[5rem]" />
                </motion.div>
              </motion.div>
            </span>
            RTFOLIO 2026
          </h1>
          <p className="font-mono text-cyan-glow text-sm md:text-base tracking-[0.5em] mb-12 uppercase">
            Visual Strategist // Brand Architect
          </p>
        </motion.div>
      </div>
    </section>
  );
}
