import React from 'react';
import { motion } from 'framer-motion';
import { FaAtom } from 'react-icons/fa'; // Iconiță mișto

const Navbar = () => {
  const navContainerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: '1.5rem 3rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(12px)', // Efect de sticlă
    background: 'rgba(10, 10, 10, 0.7)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
  };

  const logoStyle = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    background: 'var(--gradient-main)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const menuStyle = {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none'
  };

  return (
    <motion.nav 
      style={navContainerStyle}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, type: 'spring' }}
    >
      <div style={logoStyle}>
        <FaAtom style={{ color: '#00e5ff', fontSize: '1.5rem' }} /> FIIR<span style={{color: 'white', WebkitTextFillColor: 'white'}}>EVO</span>
      </div>
      <ul style={menuStyle}>
        {['Home', 'Despre', 'Studenți', 'Contact'].map((item) => (
          <motion.li 
            key={item}
            whileHover={{ scale: 1.1, color: 'var(--accent)', textShadow: "0px 0px 8px var(--accent)" }}
            style={{ cursor: 'pointer', fontWeight: '500' }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;