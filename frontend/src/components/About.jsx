import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    const [scrollY, setScrollY] = useState(0);

    // Track scroll position to subtly shift the background colors
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="about-wrapper">

            {/* Ambient Animated Background (Replaces the 3D Canvas) */}
            <div className="ambient-background">
                <div
                    className="glow-orb orb-1"
                    style={{ transform: `translateY(${scrollY * 0.2}px)` }}
                />
                <div
                    className="glow-orb orb-2"
                    style={{ transform: `translateY(${scrollY * -0.1}px)` }}
                />
                <div
                    className="glow-orb orb-3"
                    style={{ transform: `translateY(${scrollY * 0.15}px)` }}
                />
            </div>

            {/* Scrolling Content */}
            <div className="scroll-content">

                {/* 1. Intro */}
                <section className="story-step center-align">
                    <div className="step-content no-bg">
                        <h1 className="hero-title">🌍 Rewriting How AI Sees History</h1>
                        <p className="hero-subtitle">It started with a simple question...</p>
                    </div>
                </section>

                {/* 2. The Pattern of Bias */}
                <section className="story-step left-align">
                    <div className="step-content glass-panel">
                        <h2 className="highlight-red">"What does a 5th-century mathematician look like?"</h2>
                        <p>
                            When we asked AI, the answer looked familiar—but wrong. A European figure. A stone temple. A story that didn’t belong.
                        </p>
                        <p style={{ marginTop: '1rem' }}>
                            That moment revealed something bigger. Not just an error—but a pattern. AI wasn’t just generating images. <strong>It was repeating bias.</strong>
                        </p>
                    </div>
                </section>

                {/* 3. The Problem */}
                <section className="story-step right-align">
                    <div className="step-content glass-panel">
                        <h2>🚨 The Problem</h2>
                        <p>Modern AI tools are powerful—but they often default to a narrow view of the world.</p>
                        <p style={{ marginTop: '1rem' }}>
                            Histories become simplified. Cultures become generalized. And entire civilizations are reduced to stereotypes—or erased completely.
                        </p>
                        <p className="highlight-red" style={{ marginTop: '1rem', fontWeight: 'bold' }}>
                            For educators, creators, and learners, this isn’t just inaccurate. It’s harmful.
                        </p>
                    </div>
                </section>

                {/* 4. The Idea */}
                <section className="story-step center-align">
                    <div className="step-content glass-panel border-indigo">
                        <h2 className="highlight-indigo">💡 Our Idea</h2>
                        <p className="large-text">What if AI could understand culture before it creates?</p>
                        <p style={{ marginTop: '1rem' }}>What if every prompt carried the weight of real history? That’s where HeritageWeave began.</p>
                    </div>
                </section>

                {/* 5. What We Do */}
                <section className="story-step left-align">
                    <div className="step-content glass-panel">
                        <h2>🧠 What We Do</h2>
                        <p>We built a system that sits between your idea and the AI. It listens. It questions. It corrects.</p>
                        <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>When you enter a prompt, HeritageWeave:</p>
                        <ul className="modern-list">
                            <li><span className="icon">🔍</span> Detects hidden bias</li>
                            <li><span className="icon">🏛️</span> Adds cultural and historical context</li>
                            <li><span className="icon">📝</span> Rewrites it with accuracy</li>
                            <li><span className="icon">✨</span> Generates a more truthful result</li>
                        </ul>
                        <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#94a3b8' }}>Not just better images—but better understanding.</p>
                    </div>
                </section>

                {/* 6. Why It Matters */}
                <section className="story-step right-align">
                    <div className="step-content glass-panel border-emerald">
                        <h2 className="highlight-emerald">⚖️ Why It Matters</h2>
                        <p>History is not one story. It is thousands of voices, places, and perspectives woven together.</p>
                        <p style={{ marginTop: '1rem' }}>When AI gets it wrong, those voices fade. We exist to make sure they don’t.</p>
                    </div>
                </section>

                {/* 7. Vision */}
                <section className="story-step left-align">
                    <div className="step-content glass-panel">
                        <h2>🚀 Our Vision</h2>
                        <p>We imagine a future where:</p>
                        <ul className="modern-list">
                            <li>AI respects every culture</li>
                            <li>Education is globally accurate</li>
                            <li>Creativity is informed, not biased</li>
                        </ul>
                        <p style={{ marginTop: '1rem' }}>
                            From classrooms to museums, from design tools to digital worlds—we want HeritageWeave to be everywhere AI creates history.
                        </p>
                    </div>
                </section>

                {/* 8. Built With Purpose / Final CTA */}
                <section className="story-step center-align">
                    <div className="step-content no-bg">
                        <h2 className="hero-title" style={{ fontSize: '2.5rem' }}>History is not one story.</h2>
                        <p className="hero-subtitle">We make sure AI doesn’t treat it like one.</p>
                    </div>
                </section>

            </div>

            {/* Internal CSS for the Scrollytelling & Ambient Effects */}
            <style>{`
        .about-wrapper {
          background-color: #020617;
          color: #f8fafc;
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', system-ui, sans-serif;
        }

        /* Ambient Background Orbs */
        .ambient-background {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100vh;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.5;
          animation: float 10s ease-in-out infinite alternate;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: #4f46e5; /* Indigo */
          top: -10%; left: -10%;
        }
        .orb-2 {
          width: 600px; height: 600px;
          background: #ef4444; /* Red */
          bottom: -20%; right: -10%;
          animation-delay: -5s;
        }
        .orb-3 {
          width: 400px; height: 400px;
          background: #10b981; /* Emerald */
          top: 40%; left: 40%;
          animation-delay: -2s;
        }

        @keyframes float {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.1) translate(30px, 50px); }
        }

        /* Scrollytelling Content Layout */
        .scroll-content {
          position: relative;
          z-index: 10;
        }
        .story-step {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 0 5vw;
        }
        .center-align { justify-content: center; text-align: center; }
        .left-align { justify-content: flex-start; }
        .right-align { justify-content: flex-end; }

        /* Glassmorphism Cards */
        .step-content {
          max-width: 650px;
          width: 100%;
        }
        .glass-panel {
          background: rgba(15, 23, 42, 0.65);
          padding: 3rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: transform 0.3s ease;
        }
        .glass-panel:hover {
          transform: translateY(-5px);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .no-bg {
          background: transparent;
          border: none;
          box-shadow: none;
          backdrop-filter: none;
        }

        /* Typography & Colors */
        h2 { font-size: 2.5rem; margin-bottom: 1.5rem; letter-spacing: -0.02em; }
        p { font-size: 1.25rem; line-height: 1.7; color: #cbd5e1; }
        .hero-title { font-size: 4.5rem; font-weight: 800; line-height: 1.1; margin-bottom: 1rem; }
        .hero-subtitle { font-size: 1.8rem; color: #94a3b8; }
        .large-text { font-size: 1.5rem; font-weight: 500; color: #f8fafc; }
        
        .highlight-red { color: #f87171; }
        .highlight-indigo { color: #818cf8; }
        .highlight-emerald { color: #34d399; }
        
        .border-indigo { border-left: 4px solid #4f46e5; }
        .border-emerald { border-left: 4px solid #10b981; }

        /* Lists & Buttons */
        .modern-list {
          list-style: none;
          padding: 0;
          margin-top: 1.5rem;
        }
        .modern-list li {
          font-size: 1.25rem;
          color: #cbd5e1;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .icon { font-size: 1.5rem; }

        .button-group {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          margin-top: 3rem;
        }
        .btn-modern {
          padding: 1rem 2.5rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          transition: all 0.2s ease;
          display: inline-block;
        }
        .btn-outline {
          background: transparent;
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.8);
        }
        .btn-outline:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }
        .btn-solid {
          background: #4f46e5;
          color: white;
          border: 2px solid #4f46e5;
          box-shadow: 0 4px 14px 0 rgba(79, 70, 229, 0.39);
        }
        .btn-solid:hover {
          background: #4338ca;
          border-color: #4338ca;
          transform: translateY(-2px);
        }

        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .story-step { padding: 0 1rem; }
          .glass-panel { padding: 2rem; }
          h2 { font-size: 2rem; }
          .button-group { flex-direction: column; width: 100%; }
          .btn-modern { width: 100%; text-align: center; }
        }
      `}</style>
        </div>
    );
};

export default About;