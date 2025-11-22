import React from 'react';
import { motion } from 'framer-motion';

const StatItem = ({ value, text, delay }) => (
  <motion.div
    initial={{ scale: 0.5, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: delay, type: "spring", stiffness: 100 }}
    style={{ textAlign: 'center' }}
  >
    <h2 style={{ 
      fontSize: '4rem', 
      fontWeight: 'bold', 
      background: 'linear-gradient(to right, #fff, #888)', 
      WebkitBackgroundClip: 'text', 
      WebkitTextFillColor: 'transparent',
      margin: 0 
    }}>
      {value}
    </h2>
    <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginTop: '-10px' }}>{text}</p>
  </motion.div>
);

const Stats = () => {
  return (
    <div style={{ 
      padding: '4rem 0', 
      display: 'flex', 
      justifyContent: 'space-around', 
      flexWrap: 'wrap', 
      background: 'black',
      borderTop: '1px solid #222',
      borderBottom: '1px solid #222'
    }}>
      <StatItem value="1500+" text="STUDENȚI" delay={0.1} />
      <StatItem value="4" text="ANI DE INGINERIE" delay={0.3} />
      <StatItem value="100%" text="PASIUNE" delay={0.5} />
    </div>
  );
};

export default Stats;