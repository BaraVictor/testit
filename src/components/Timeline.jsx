// src/components/Timeline.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaCogs, FaBrain, FaIndustry, FaRocket } from 'react-icons/fa';

const timelineData = [
  { year: "Anul 1", title: "Fundamentele", desc: "Matematică, Fizică, Desen Tehnic. Baza pe care construiești totul. Aici înveți să gândești ca un inginer.", icon: <FaBrain /> },
  { year: "Anul 2", title: "Mecanisme & Tehnologie", desc: "Începi să înțelegi cum se mișcă lucrurile. Rezistența materialelor, mecanisme, primele proiecte CAD.", icon: <FaCogs /> },
  // AICI E GLUMA INGINEREASCĂ
  { year: "Anul 3", title: "Optimizare Industrială", desc: "Studiezi procese de fabricație atât de eficiente, încât fabricile din Asia devin geloase pe timpii tăi de producție. 😉", icon: <FaIndustry />, highlight: true },
  { year: "Anul 4", title: "Robotică & Licență", desc: "Programezi roboți industriali, proiectezi sisteme complexe și îți pregătești marea lansare în carieră.", icon: <FaRocket /> },
];

const TimelineItem = ({ data, index }) => {
    const isEven = index % 2 === 0;
    return (
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -100 : 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        style={{
          display: 'flex',
          justifyContent: isEven ? 'flex-start' : 'flex-end',
          marginBottom: '4rem',
          position: 'relative'
        }}
      >
        <div style={{
          background: data.highlight ? 'linear-gradient(135deg, #2979ff22 0%, #00e5ff22 100%)' : 'var(--bg-card)',
          border: `1px solid ${data.highlight ? 'var(--accent)' : '#333'}`,
          padding: '2rem',
          borderRadius: '20px',
          maxWidth: '500px',
          position: 'relative',
          boxShadow: data.highlight ? '0 0 30px rgba(0, 229, 255, 0.2)' : 'none'
        }}>
            {/* Iconita din stanga/dreapta */}
            <div style={{ 
                position: 'absolute', 
                top: '20px', 
                [isEven ? 'right' : 'left']: '-30px', 
                background: 'var(--bg-dark)', 
                border: '2px solid var(--primary)',
                borderRadius: '50%',
                width: '60px', height: '60px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', color: 'var(--accent)',
                zIndex: 2
            }}>
                {data.icon}
            </div>
            
            <h3 style={{color: 'var(--primary)', marginBottom: '10px'}}>{data.year}</h3>
            <h2 style={{marginBottom: '1rem'}}>{data.title}</h2>
            <p style={{color: 'var(--text-gray)'}}>{data.desc}</p>
        </div>
      </motion.div>
    );
  };

const Timeline = () => {
  return (
    <section style={{ padding: '5rem 10%', position: 'relative', overflow: 'hidden' }}>
      <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '4rem' }}>Roadmap-ul Tău <span style={{color: 'var(--primary)'}}>FIIR</span></h2>
      
      {/* Linia verticala din centru */}
      <div style={{ position: 'absolute', left: '50%', top: '15%', bottom: '10%', width: '4px', background: '#222', transform: 'translateX(-50%)' }} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {timelineData.map((item, i) => (
          <TimelineItem key={i} data={item} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Timeline;