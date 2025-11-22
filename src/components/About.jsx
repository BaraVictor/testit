import React from 'react';

// --- 1. STRUCTURA DE DATE A FACULTĂȚII (Integrată) ---
const FACULTY_DATA = {
    facultyName: "Facultatea de Inginerie Industrială și Robotică (FIIR)",
    motto: "Modelăm viitorul. Piesa cu piesă.",
    
    introSection: {
        title: "De la Ideea la Automatizare Completă",
        subtitle: "Suntem epicentrul inovației în Ingineria Industrială, Robotică și Inteligența Artificială aplicată în producție. La FIIR, nu doar înveți, ci construiești viitorul fabricilor inteligente.",
        points: [
            "Accent pe **Proiectare 3D** și **Simulare avansată**",
            "Experiență practică în **Laboratoare 4.0** (Digital Twin)",
            "Specializare în **Sisteme Cibernetice** și **Robotică Colaborativă (Cobots)**"
        ]
    },
    
    coreDomains: [
        {
            icon: "⚙️",
            title: "Mecatronică și Cinematică",
            description: "Înțelegerea profundă a mecanicii fine și a controlului electronic. Proiectare de la zero a sistemelor cu mai multe grade de libertate (DOF) și optimizarea traiectoriilor.",
        },
        {
            icon: "🧠",
            title: "Automatizări și IA Aplicată",
            description: "Programare PLC, SCADA și integrarea algoritmilor de Inteligență Artificială pentru viziune artificială (Vision) și decizii autonome pe liniile de producție.",
        },
        {
            icon: "🏭",
            title: "Inginerie Industrială 4.0",
            description: "Studiem managementul lanțului de aprovizionare, Lean Manufacturing și implementarea conceptului de Digital Twin pentru optimizarea proceselor industriale.",
        },
    ],
    
    careerPaths: {
        title: "Cariera Ta după FIIR",
        description: "Diploma noastră îți deschide ușa spre poziții de top, fiind recunoscută la nivel internațional pentru calitatea pregătirii practice.",
        roles: [
            "Inginer Proiectant Sisteme Robotice (R&D)",
            "Specialist Automatizări Industriale (PLC/SCADA)",
            "Inginer de Proces și Lean Manufacturing",
            "Arhitect Sisteme IIoT (Industrial Internet of Things)",
        ]
    },
    
    infrastructure: {
        title: "Laboratoarele Viitorului",
        details: [
            {
                name: "Fabrica Digitală (Digital Twin Lab)",
                desc: "Spațiu dotat cu echipamente de ultimă oră unde simulăm și optimizăm procese industriale complexe în mediu virtual, înainte de implementarea fizică.",
            },
            {
                name: "Centrul de Robotică",
                desc: "Acces la roboți industriali (ABB, Kuka, Fanuc) și la echipamente de control numeric (CNC) pentru programare directă și hands-on.",
            },
            {
                name: "Atelier de Prototipare Rapidă",
                desc: "Echipamente de printare 3D, scanare 3D și stații de lucru avansate pentru a transforma rapid conceptele în prototipuri fizice funcționale.",
            },
        ]
    }
};

// --- 2. STILURI DE BAZĂ (Inline CSS) ---
const styles = {
    container: {
        padding: '60px 5%',
        background: '#0a0a0a', 
        color: '#f0f0f0',
        fontFamily: 'Arial, sans-serif'
    },
    heading: {
        fontSize: '3rem',
        color: '#0070f3',
        borderBottom: '3px solid #0070f3',
        paddingBottom: '10px',
        marginBottom: '40px'
    },
    subHeading: {
        fontSize: '2rem',
        color: '#fff',
        marginBottom: '20px'
    },
    cardContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        margin: '40px 0'
    },
    card: {
        background: '#151515',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
        borderLeft: '4px solid #0070f3',
    },
    list: {
        listStyle: 'none',
        padding: 0
    },
};

// --- 3. COMPONENTA REACT (About.jsx) ---
const About = () => {
    const data = FACULTY_DATA;

    return (
        <div style={styles.container}>
            
            {/* --- SECTIUNEA 1: HERO/INTRO --- */}
            <header style={{ textAlign: 'center', padding: '40px 0', borderBottom: '1px dashed #333' }}>
                <h1 style={styles.heading}>{data.facultyName}</h1>
                <h2 style={{ fontSize: '1.5rem', color: '#0070f3' }}>"{data.motto}"</h2>
                <p style={{ maxWidth: '800px', margin: '20px auto', fontSize: '1.1rem', color: '#ccc' }}>
                    {data.introSection.subtitle}
                </p>
                
                <ul style={{ ...styles.list, display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '30px' }}>
                    {data.introSection.points.map((point, index) => (
                        <li key={index} style={{ borderBottom: '2px solid #0070f3', paddingBottom: '5px' }}>
                            {point}
                        </li>
                    ))}
                </ul>
            </header>

            <hr style={{ border: 'none', borderTop: '1px solid #222', margin: '60px 0' }} />

            {/* --- SECTIUNEA 2: DOMENII CHEIE (CORE DOMAINS) --- */}
            <section>
                <h2 style={styles.subHeading}>🚀 Domenii Fundamentale</h2>
                <div style={styles.cardContainer}>
                    {data.coreDomains.map((domain, index) => (
                        <div key={index} style={styles.card}>
                            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{domain.icon}</div>
                            <h3 style={{ color: '#0070f3', marginTop: 0 }}>{domain.title}</h3>
                            <p style={{ color: '#aaa' }}>{domain.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <hr style={{ border: 'none', borderTop: '1px solid #222', margin: '60px 0' }} />

            {/* --- SECTIUNEA 4: INFRASTRUCTURĂ ȘI ECHIPAMENTE --- */}
            <section>
                <h2 style={styles.subHeading}>🔬 {data.infrastructure.title}</h2>
                <div style={styles.cardContainer}>
                    {data.infrastructure.details.map((lab, index) => (
                        <div key={index} style={{ ...styles.card, borderLeft: '4px solid #ffaa00' }}>
                            <h3 style={{ color: '#ffaa00', marginTop: 0 }}>{lab.name}</h3>
                            <p style={{ color: '#aaa' }}>{lab.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <hr style={{ border: 'none', borderTop: '1px solid #222', margin: '60px 0' }} />
            
            {/* --- SECTIUNEA 3: PERSPECTIVE CARIERA --- */}
            <section>
                <h2 style={styles.subHeading}>💼 {data.careerPaths.title}</h2>
                <p style={{ color: '#ccc', marginBottom: '30px' }}>{data.careerPaths.description}</p>
                <div style={styles.cardContainer}>
                    {data.careerPaths.roles.map((role, index) => (
                        <div key={index} style={{ ...styles.card, borderLeft: '4px solid #00ffaa', padding: '20px' }}>
                            <h4 style={{ color: '#00ffaa', margin: 0 }}>{role}</h4>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;