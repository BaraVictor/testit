// src/components/RobotPresentation.jsx

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, RoundedBox, Cylinder } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// --- MATERIALE ---
// Vopsesc metalul într-un gri închis periat
const darkMetal = new THREE.MeshStandardMaterial({
  color: "#222", 
  roughness: 0.4, // Mai multă rugozitate pentru look periat
  metalness: 0.7,
});

// Articulații/Pistoane (Crom)
const chrome = new THREE.MeshStandardMaterial({
  color: "#cccccc",
  roughness: 0.05,
  metalness: 1,
});

// Accente Neon
const neonBlue = new THREE.MeshStandardMaterial({
  color: "#0070f3",
  emissive: "#0070f3",
  emissiveIntensity: 1.5,
  toneMapped: false
});

// --- ROBOTUL CU FIZICĂ SIMULATĂ (Inerție & Secundary Motion) ---
const IndustrialRobot = ({ scrollY }) => {
  const baseRef = useRef();
  const arm1Ref = useRef();
  const arm2Ref = useRef();
  const wristRef = useRef();
  const clawRef = useRef();
  const pistonRef = useRef(); // Referință pentru pistonul hidraulic

  // Variabile pentru a stoca țintele de rotație
  const targetRotations = useRef({ base: 0, arm1: 0, arm2: 0, wrist: 0, secondary: 0 });

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dampFactor = delta * 5; // Viteză de mișcare puțin mai mare pentru fluiditate
    
    // --- CALCULUL ȚINTELOR ---
    targetRotations.current.base = (scrollY * 0.0015) + Math.sin(t * 0.2) * 0.3;

    // Limite fizice (evită suprapunerea pieselor)
    let targetA1 = Math.sin(t * 0.25) * 0.2 - 0.2;
    targetRotations.current.arm1 = THREE.MathUtils.clamp(targetA1, -0.4, 0.1); 

    let targetA2 = Math.cos(t * 0.25) * 0.3 + 0.6 - (scrollY * 0.0005);
    targetRotations.current.arm2 = THREE.MathUtils.clamp(targetA2, 0.2, 1.2); 

    targetRotations.current.wrist = t * 1.5;
    
    // --- SIMULAREA FIZICII ---
    
    // 1. Aplica Lerp (Inertie)
    baseRef.current.rotation.y = THREE.MathUtils.lerp(baseRef.current.rotation.y, targetRotations.current.base, dampFactor);
    
    // 2. Secondary Motion (Mișcare Secundară/Overshoot)
    // Când Arm1 se mișcă, mișcările pe Arm2 și Wrist au o mică întârziere (simularea greutății)
    const currentA1Rot = arm1Ref.current.rotation.z;
    const currentA2Rot = arm2Ref.current.rotation.z;
    
    arm1Ref.current.rotation.z = THREE.MathUtils.lerp(currentA1Rot, targetRotations.current.arm1, dampFactor);
    arm2Ref.current.rotation.z = THREE.MathUtils.lerp(currentA2Rot, targetRotations.current.arm2, dampFactor);
    wristRef.current.rotation.x = THREE.MathUtils.lerp(wristRef.current.rotation.x, targetRotations.current.wrist, dampFactor);
    
    // 3. PISTONUL HIDRAULIC (Vizual)
    // Lungimea și poziția pistonului se ajustează în funcție de rotația brațului 1 (Arm1)
    if(pistonRef.current) {
        // Calculează un unghi bazat pe rotația brațului 1 (fără fizică, doar vizual)
        const rotZ = arm1Ref.current.rotation.z;
        pistonRef.current.rotation.x = -rotZ; // Rotația pistonului
        pistonRef.current.position.y = 0.5 + Math.sin(rotZ) * 0.2; // Extinderea vizuală
    }
  });
  
  // Componentă pentru a crea vizual șuruburi
  const Bolt = (props) => (
      <Cylinder args={[0.1, 0.1, 0.05, 6]} material={chrome} {...props} />
  )

  return (
    <group ref={baseRef} position={[0, -3.7, 0]} scale={0.6}>
      
      {/* BAZA INDUSTRIALĂ */}
      <group>
        <Cylinder args={[1.4, 1.6, 0.3, 32]} material={darkMetal} position={[0, 0.15, 0]} />
        <Cylinder args={[1, 1, 0.8, 32]} material={darkMetal} position={[0, 0.7, 0]} />
        <Cylinder args={[1.02, 1.02, 0.1, 32]} material={neonBlue} position={[0, 1.05, 0]} />
      </group>

      {/* ARTICULAȚIE UMĂR (Axa 1 & 2) */}
      <group position={[0, 1.4, 0]}>
         <RoundedBox args={[1.3, 1.3, 1.3]} radius={0.15} material={darkMetal} />
         <Cylinder args={[0.5, 0.5, 1.4, 32]} rotation={[0, 0, Math.PI/2]} material={chrome} />

         {/* PISTON HIDRAULIC UMĂR (Detaliu vizual important) */}
         <group ref={pistonRef} position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            {/* Cilindrul exterior (Fix) */}
            <Cylinder args={[0.15, 0.15, 1.5]} position={[0.75, 0, 0]} material={darkMetal} />
            {/* Tijă interioară (Telescopică) */}
            <Cylinder args={[0.08, 0.08, 1.8]} position={[1.5, 0, 0]} material={chrome} />
         </group>
         
         {/* Șuruburi pe umăr */}
         <Bolt position={[0.4, 0.4, 0.66]} />
         <Bolt position={[-0.4, 0.4, 0.66]} />
         
         {/* --- BRAȚUL 1 (Inferior) --- */}
         <group ref={arm1Ref} position={[0, 0, 0]}>
            {/* Structura principală - mai robustă */}
            <mesh position={[0, 2.5, 0]}>
                <boxGeometry args={[1, 5, 1]} />
                <primitive object={darkMetal} />
            </mesh>
            
            {/* Tije de ranforsare laterale (cu aspect de grilă) */}
            <mesh position={[0.4, 2.5, 0.4]}>
                <boxGeometry args={[0.1, 4.8, 0.1]} />
                <primitive object={darkMetal} />
            </mesh>
            <mesh position={[-0.4, 2.5, -0.4]}>
                <boxGeometry args={[0.1, 4.8, 0.1]} />
                <primitive object={darkMetal} />
            </mesh>

            {/* ARTICULAȚIE COT & BRAȚUL 2 */}
            <group position={[0, 5, 0]} ref={arm2Ref}>
                <Cylinder args={[0.7, 0.7, 1.3, 32]} rotation={[0, 0, Math.PI/2]} material={chrome} />
                <Cylinder args={[0.75, 0.75, 0.2, 32]} rotation={[0, 0, Math.PI/2]} material={neonBlue} />

                {/* Brațul Superior */}
                <group position={[0, 1.8, 0]}>
                    <Cylinder args={[0.4, 0.7, 3.6, 16]} material={darkMetal} />
                    
                    {/* Cablaj extern (mai gros) */}
                    <mesh position={[0.45, 0, 0.1]}>
                        <cylinderGeometry args={[0.08, 0.08, 3.4]} />
                        <meshStandardMaterial color="#444" roughness={0.9} />
                    </mesh>
                </group>

                {/* ÎNCHEIETURA & GHEARA */}
                <group position={[0, 3.8, 0]} ref={wristRef}>
                    <RoundedBox args={[0.7, 0.5, 0.7]} radius={0.1} material={darkMetal} />
                    
                    {/* Baza Ghearei */}
                    <group position={[0, 0.5, 0]}>
                        <Cylinder args={[0.6, 0.6, 0.3, 32]} material={chrome} />
                        
                        {/* Gheara cu 3 puncte (mai realist) */}
                        <group ref={clawRef}>
                            {/* Deget 1 */}
                            <mesh position={[-0.4, 0.6, 0]} rotation={[0, 0, 0.1]}>
                                 <boxGeometry args={[0.15, 1, 0.3]} />
                                 <primitive object={darkMetal} />
                            </mesh>
                            {/* Deget 2 */}
                            <mesh position={[0.4, 0.6, 0]} rotation={[0, 0, -0.1]}>
                                 <boxGeometry args={[0.15, 1, 0.3]} />
                                 <primitive object={darkMetal} />
                            </mesh>
                            {/* Deget 3 (Central) */}
                            <mesh position={[0, 0.6, 0.4]} rotation={[-0.1, 0, 0]}>
                                 <boxGeometry args={[0.3, 1, 0.15]} />
                                 <primitive object={darkMetal} />
                            </mesh>
                        </group>
                    </group>
                </group>
            </group>
         </group>
      </group>
    </group>
  );
};

// --- COMPONENTA PRINCIPALĂ (Canvas/Layout) ---

const RobotPresentation = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const content = [
    { title: "Sisteme Hidraulice & Pneumatice", text: "Studiem transferul de forță cu pistoane și presiune, optimizând puterea și eficiența fiecărui grad de libertate.", color: "#2979ff" },
    { title: "Modelare Cinematică Avansată", text: "Aplicăm Inverse Kinematics (IK) și Dynamic Motion Control pentru ca robotul să se miște cu greutate, inerție și fără coliziuni.", color: "#00e5ff" },
    { title: "Control în Timp Real (RTOS)", text: "Implementăm algoritmi de control care gestionează viteza, accelerația și stoparea de urgență, esențială pentru operațiuni sigure.", color: "#ffffff" }
  ];

  return (
    <section style={{ position: 'relative', background: '#050505' }}>
      <div style={{ display: 'flex', flexDirection: 'row-reverse', minHeight: '300vh' }}>
        
        {/* ZONA 3D */}
        <div style={{ 
          flex: 1.2, 
          height: '100vh', 
          position: 'sticky', 
          top: 0, 
          zIndex: 10,
          background: 'radial-gradient(circle at 60% 50%, #1a1a1a 0%, #000000 80%)',
          overflow: 'hidden',
          borderLeft: '1px solid #222'
        }}>
           {/* Camera setată mai departe și mai sus pentru perspectivă de ansamblu */}
          <Canvas camera={{ position: [9, 5, 12], fov: 28 }} shadows> 
            <color attach="background" args={['#050505']} />
            
            <ambientLight intensity={0.4} />
            {/* Lumini de contur albastre pentru efect high-tech */}
            <spotLight position={[15, 15, 5]} angle={0.3} penumbra={1} intensity={3} castShadow color="#2979ff" /> 
            <pointLight position={[-10, -5, -10]} intensity={2} color="#ff0055" />
            
            <Environment preset="warehouse" />

            <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
                <IndustrialRobot scrollY={scrollY} />
            </Float>

            {/* Shadow mai mare */}
            <ContactShadows position={[0, -3.8, 0]} opacity={0.8} scale={18} blur={4} far={5} color="black" />
          </Canvas>
        </div>

        {/* ZONA TEXT */}
        <div style={{ flex: 0.8, padding: '0 5%', position: 'relative', zIndex: 11 }}>
          <div style={{ height: '40vh' }}></div>
          {content.map((item, index) => (
            <div key={index} style={{ height: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{
                  background: 'rgba(15, 15, 15, 0.8)',
                  borderTop: `3px solid ${item.color}`,
                  padding: '2.5rem',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                  borderRadius: '0 20px 20px 0'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1rem' }}>
                    <span style={{ color: item.color, fontSize: '1.5rem' }}>0{index + 1}.</span>
                    <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'white' }}>{item.title}</h2>
                </div>
                <p style={{ fontSize: '1.1rem', color: '#bbb', lineHeight: '1.7', margin: 0 }}>{item.text}</p>
                
                <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: item.color, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    AFLĂ DETALII <span style={{ fontSize: '1.2rem' }}>→</span>
                </div>
              </motion.div>
            </div>
          ))}
          <div style={{ height: '10vh' }}></div>
        </div>
      </div>
    </section>
  );
};

export default RobotPresentation;