import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ padding: '2rem', textAlign: 'center', background: '#050505', color: '#555' }}>
      <p>
        Creat cu <FaHeart style={{ color: 'red', verticalAlign: 'middle' }} /> de Victor Bâra
      </p>
      <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>© 2025 Toate drepturile rezervate</p>
    </footer>
  );
};

export default Footer;