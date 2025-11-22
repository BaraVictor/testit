// src/components/LatestArticles.jsx
import React from 'react';
import { motion } from 'framer-motion';

const articles = [
  {
    title: "Cum să treci de Rezistența Materialelor fără restanță",
    category: "Ghid Supraviețuire",
    date: "20 Nov 2025",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Top 5 limbaje de programare pentru roboți industriali",
    category: "Tech",
    date: "18 Nov 2025",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Practică la Renault vs. Internship în IT: Ce alegi?",
    category: "Carieră",
    date: "15 Nov 2025",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80"
  }
];

const LatestArticles = () => {
  return (
    <section style={{ padding: '6rem 10%', background: '#0a0a0a' }}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        style={{ fontSize: '3rem', marginBottom: '3rem' }}
      >
        Ultimele <span style={{ borderBottom: '3px solid var(--primary)' }}>Noutăți</span>
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {articles.map((article, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10 }}
            style={{
              background: '#111',
              borderRadius: '15px',
              overflow: 'hidden',
              border: '1px solid #222',
              cursor: 'pointer'
            }}
          >
            <div style={{ height: '200px', overflow: 'hidden' }}>
              <img 
                src={article.image} 
                alt={article.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <span style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 'bold' }}>{article.category}</span>
              <h3 style={{ margin: '10px 0', fontSize: '1.4rem' }}>{article.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.9rem', marginTop: '20px' }}>
                <span>{article.date}</span>
                <span style={{ color: 'white' }}>Citește </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button style={{ padding: '12px 30px', background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', borderRadius: '30px', cursor: 'pointer' }}>
              Vezi Arhiva Completă
          </button>
      </div>
    </section>
  );
};

export default LatestArticles;