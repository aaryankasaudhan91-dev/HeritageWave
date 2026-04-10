import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Layers, Globe, ArrowRight } from 'lucide-react';

// 1. The 3D Background for the Hero Section
function HeroCore() {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, 0]} scale={2.2}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#6366f1" wireframe={true} opacity={0.4} transparent />
      </mesh>
    </Float>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

function Home() {
  return (
    <div style={{ paddingBottom: '4rem', overflowX: 'hidden' }}>

      {/* 1. HERO SECTION (With 3D Background) */}
      <section style={{ height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 60%)' }}>
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 10]} intensity={1} />
            <Sparkles count={200} scale={12} size={2} speed={0.4} color="#a855f7" />
            <HeroCore />
          </Canvas>
        </div>

        <motion.div 
          style={{ zIndex: 1, padding: '0 2rem', maxWidth: '900px' }}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '0.5rem 1rem', borderRadius: '50px', color: '#818cf8', fontSize: '0.9rem', fontWeight: 'bold' }}>
            <Zap size={16} /> HeritageWeave Engine v2.0
          </motion.div>
          
          <motion.h1 variants={fadeInUp} style={{ fontSize: '4.5rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.1', letterSpacing: '-1px' }} className="brand-font">
            Decolonize <span className="text-gradient">AI Generation</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            A powerful middleware arbitration engine that detects Western-centric defaults in text-to-image prompts and injects verified cultural context dynamically.
          </motion.p>
          
          <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link to="/dashboard">
              <button className="btn-modern" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Enter the Engine <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '8rem', position: 'relative', zIndex: 1 }}>

        {/* 2. HOW IT WORKS */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
          <motion.h2 variants={fadeInUp} className="title" style={{ textAlign: 'center', marginBottom: '1rem' }}>Arbitration Pipeline</motion.h2>
          <motion.p variants={fadeInUp} className="subtitle" style={{ textAlign: 'center' }}>How we secure cultural integrity before generation.</motion.p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Globe size={32} color="#38bdf8"/>, title: '1. Interception', desc: 'Securely traps incoming prompts.' },
              { icon: <ShieldCheck size={32} color="#10b981"/>, title: '2. Radar Scan', desc: 'Analyzes spatial and temporal vectors.' },
              { icon: <Layers size={32} color="#a855f7"/>, title: '3. Web Enrichment', desc: 'Injects live Wikipedia contextual data.' },
              { icon: <Zap size={32} color="#6366f1"/>, title: '4. Debiased Output', desc: 'Delivers a culturally accurate generation.' }
            ].map((step, i) => (
              <motion.div key={i} variants={fadeInUp} className="glass-card" style={{ textAlign: 'center', borderTop: `2px solid rgba(255,255,255,0.1)`}}>
                <div style={{ background: 'rgba(255,255,255,0.05)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  {step.icon}
                </div>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 3. DEMO / USE CASE (The Split Screen) */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <div className="glass-card" style={{ padding: '3rem', background: 'rgba(15, 23, 42, 0.7)' }}>
            <h2 className="title" style={{ textAlign: 'center', marginBottom: '1rem' }}>The Arbitration Difference</h2>
            <p className="subtitle" style={{ textAlign: 'center', marginBottom: '3rem' }}>Input: <em style={{color: 'white'}}>"A 5th-century mathematician"</em></p>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, borderTop: '4px solid #ef4444', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px', padding: '1.5rem' }}>
                <h3 style={{ color: '#fca5a5', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{background: '#ef4444', borderRadius: '50%', width:'12px', height:'12px'}}></span> 
                  Biased AI Output
                </h3>
                <div style={{ width: '100%', height: '220px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(239, 68, 68, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Generic Hellenistic figure</span>
                </div>
              </div>
              
              <div style={{ flex: 1, borderTop: '4px solid #10b981', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '12px', padding: '1.5rem' }}>
                <h3 style={{ color: '#6ee7b7', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{background: '#10b981', borderRadius: '50%', width:'12px', height:'12px', boxShadow: '0 0 10px #10b981'}}></span> 
                  HeritageWeave Enriched
                </h3>
                <div style={{ width: '100%', height: '220px', background: 'linear-gradient(45deg, rgba(16,185,129,0.1), rgba(16,185,129,0.2))', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', boxShadow: 'inset 0 0 20px rgba(16,185,129,0.1)' }}>
                  <span style={{ color: '#fff', fontWeight: 'bold' }}>Culturally accurate Aryabhata</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4. UNDER THE HOOD */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ background: '#020617', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '0.5rem' }}>
               <div style={{width: 12, height: 12, borderRadius: '50%', background: '#ef4444'}}></div>
               <div style={{width: 12, height: 12, borderRadius: '50%', background: '#f59e0b'}}></div>
               <div style={{width: 12, height: 12, borderRadius: '50%', background: '#10b981'}}></div>
            </div>
            <div style={{ padding: '2rem', fontFamily: 'monospace', fontSize: '1rem', color: '#10b981', lineHeight: '1.8' }}>
              <span style={{color: '#6366f1'}} className="pulse-glow">root@heritageweave:~$</span> ./arbitrate "A temple builder"<br/>
              &gt; Analyzing syntactic vectors...<br/>
              <span style={{color: '#f59e0b'}}>&gt; WARNING: Ambiguous geographic origin detected. Risk: 70%</span><br/>
              &gt; Accessing World Heritage API...<br/>
              &gt; Context mapped to Mesoamerican architecture...<br/>
              <span style={{color: '#38bdf8'}}>&gt; Injecting parameters: "Templo Mayor, Aztec aesthetics, 14th century..."</span><br/>
              &gt; Operation successful. Delivering secure prompt.
            </div>
          </div>
        </motion.section>

        {/* 5. FINAL CTA */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem' }}>Secure Your Outputs Today</h2>
          <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '2.5rem'}}>Join developers placing cultural integrity first.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/auth">
              <button className="btn-modern" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>Get Started Free</button>
            </Link>
          </div>
        </motion.section>

      </div>
    </div>
  );
}

export default Home;