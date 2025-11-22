import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
// import SmartFactory from './components/SmartFactory'; // O scoatem
// import RobotShowcase3D from './components/RobotShowcase3D'; // O scoatem pe aia buguita
import RobotPresentation from './components/RobotPresentation'; // <--- ASTA NOUA
import TechShowcase from './components/TechShowcase';
import LatestArticles from './components/LatestArticles';
import Footer from './components/Footer';
import About from"./components/About";
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <RobotPresentation />
      <Timeline />
      <TechShowcase />
      <LatestArticles />
      <Footer />
    </div>
  );
}

export default App;