// src/components/Hero.jsx
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// O componentă SVG animată pentru fundal (circuite)
const BlueprintBackground = () => {
  const pathVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: { 
      opacity: 0.4, 
      pathLength: 1, 
      transition: { duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" } 
    }
  };

  return (
    <svg width="100%" height="100%" viewBox="0 0 800 600" style={{ position: 'absolute', top: 0, left: 0, zIndex: 0, opacity: 0.3 }}>
      <motion.path
        d="M50,50 L200,50 L200,200 L350,200 L350,50 L500,50"
        stroke="var(--accent)" strokeWidth="2" fill="none"
        variants={pathVariants} initial="hidden" animate="visible"
      />
      <motion.path
        d="M100,550 L100,400 L250,400 L250,250 L400,250"
        stroke="var(--primary)" strokeWidth="2" fill="none"
        variants={pathVariants} initial="hidden" animate="visible" transition={{ delay: 1 }}
      />
       <motion.circle cx="200" cy="200" r="10" fill="var(--accent)" animate={{ scale: [1, 1.5, 1] }} transition={{duration: 2, repeat: Infinity}} />
       <motion.circle cx="250" cy="250" r="10" fill="var(--primary)" animate={{ scale: [1, 1.5, 1] }} transition={{duration: 2, repeat: Infinity, delay: 1}} />
    </svg>
  );
};

const Hero = () => {
  // Folosim hook-uri pentru efecte la scroll (parallax fin)
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]); // Textul se mișcă puțin mai încet decât scroll-ul

  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      // Un gradient mai dramatic
      background: 'radial-gradient(circle at 50% 30%, rgba(0, 229, 255, 0.1) 0%, rgba(10, 10, 10, 1) 60%)'
    }}>
      
      <BlueprintBackground />

      {/* Conținutul principal, afectat de parallax */}
      <motion.div style={{ zIndex: 2, y: y1, padding: '0 20px' }}>
        <motion.h3
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.2 }}
           style={{ color: 'var(--accent)', letterSpacing: '4px', marginBottom: '1rem' }}
        >
          BINE AI VENIT LA
        </motion.h3>
        
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
          style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', // Se adaptează la ecran
            fontWeight: '800',
            lineHeight: '1.1',
            marginBottom: '20px',
            background: 'var(--gradient-main)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}
        >
          FIIR EVO
        </motion.h1>

        {/* AICI E NUMELE COMPLET CERUT */}
        <motion.h2
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 0.8 }}
           style={{ 
             fontSize: 'clamp(1.2rem, 3vw, 2rem)',
             color: 'white', 
             fontWeight: '300',
             maxWidth: '800px',
             borderBottom: '2px solid var(--primary)',
             paddingBottom: '20px',
             marginBottom: '30px'
            }}
        >
          Facultatea de Inginerie Industrială și Robotică
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: '1.2rem', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto 2rem auto' }}
        >
          Platforma neoficială care aduce ingineria în secolul 21.
        </motion.p>

        {/* Buton animat "Scroll Down" */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '30px', left: '50%', marginLeft: '-15px', color: 'var(--accent)', fontSize: '2rem' }}
        >
          ↓
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;