// src/components/TechShowcase.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaRobot, FaCogs, FaMicrochip } from 'react-icons/fa';

const ShowcaseItem = ({ icon, text, color }) => {
  return (
    <div style={{
      minWidth: '300px',
      height: '400px',
      background: `linear-gradient(to top right, var(--bg-card), ${color}22)`,
      border: `1px solid ${color}`,
      borderRadius: '30px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      margin: '0 20px',
      boxShadow: `0 10px 30px -10px ${color}66`
    }}>
      <div style={{ fontSize: '5rem', color: color, marginBottom: '2rem' }}>{icon}</div>
      <h3 style={{fontSize: '1.5rem', textAlign: 'center'}}>{text}</h3>
    </div>
  )
}

const TechShowcase = () => {
  const targetRef = useRef(null);
  // Asta e magia: luam progresul scroll-ului pe containerul curent
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transformam scroll-ul vertical (0 -> 1) in miscare orizontala (1% -> -95%)
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  return (
    <section ref={targetRef} style={{ height: "300vh", position: 'relative' }}>
      <div style={{ 
          position: 'sticky', 
          top: 0, 
          height: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          overflow: 'hidden',
          background: 'var(--bg-dark)'
      }}>
        <h2 style={{ 
            position: 'absolute', 
            top: '50px', 
            left: '10%', 
            fontSize: '3rem', 
            zIndex: 2,
            textShadow: '0 0 10px black'
        }}>
            Tehnologii <span style={{color: 'var(--accent)'}}>Avansate</span>
        </h2>
        
        <motion.div style={{ x, display: "flex", paddingLeft: '10vw' }}>
          <ShowcaseItem icon={<FaRobot />} text="Brațe Robotice Industriale (KUKA, ABB)" color="#ff2979" />
          <ShowcaseItem icon={<FaCogs />} text="Proiectare CAD/CAM (Siemens NX, Catia)" color="#2979ff" />
          <ShowcaseItem icon={<FaMicrochip />} text="Sisteme Embedded & IoT" color="#00e5ff" />
          <ShowcaseItem icon={<FaRobot />} text="Inteligență Artificială în Producție" color="#ff9900" />
          <ShowcaseItem icon={<FaCogs />} text="Manufactură Aditivă (Printare 3D)" color="#00ff29" />
        </motion.div>
      </div>
    </section>
  );
};

export default TechShowcase;