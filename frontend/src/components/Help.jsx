import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { API_URL } from '../api';

const Help = ({ activeUser }) => {
    // --- STATE MANAGEMENT ---

    // Chatbot State
    const [chatMessages, setChatMessages] = useState([
        { sender: 'bot', text: 'Hello! I am WeaveBot, your Heritage Assistant. How can I help you debias history today?' },
        { sender: 'bot', text: 'Try asking: "Why is my output biased?" or type a generic prompt like "Ancient king" to see how I fix it.' }
    ]);
    const [chatInput, setChatInput] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);
    const chatEndRef = useRef(null);

    // Help Topics Search State
    const [searchQuery, setSearchQuery] = useState('');

    // Contribution Form State
    const [reportStatus, setReportStatus] = useState('idle'); // idle, submitting, success, error
    const [formData, setFormData] = useState({
        issueType: 'Historical Inaccuracy',
        description: '',
        suggestion: ''
    });

    // Auto-scroll chat to bottom
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages, isBotTyping]);

    // --- CHATBOT LOGIC (WeaveBot) ---
    const handleChatSubmit = (e, overrideText = null) => {
        if (e) e.preventDefault();
        const message = overrideText || chatInput;
        if (!message.trim()) return;

        // Add user message
        setChatMessages(prev => [...prev, { sender: 'user', text: message }]);
        setChatInput('');
        setIsBotTyping(true);

        // Simulate AI Processing time
        setTimeout(() => {
            const lowerMsg = message.toLowerCase();
            let botReply = '';

            // Smart Keyword Responses
            if (lowerMsg.includes('ancient king') || lowerMsg.includes('warrior') || lowerMsg.includes('scientist')) {
                botReply = `You typed a generic archetype. ⚠️ Try specifying a region and era for better accuracy! For example: "Mansa Musa, 14th-century Emperor of Mali."`;
            }
            else if (lowerMsg.includes('bias') || lowerMsg.includes('wrong')) {
                botReply = `Representational bias happens when AI defaults to Western or stereotyped imagery because of unbalanced training data. Our Engine intercepts your prompt and injects historical context to fix this!`;
            }
            else if (lowerMsg.includes('fix') || lowerMsg.includes('prompt')) {
                botReply = `Sure! Just type your generic prompt into the Dashboard, and the HeritageWeave Engine will automatically enrich it with verified cultural markers before generating the image.`;
            }
            else if (lowerMsg.includes('api')) {
                botReply = `Our API allows developers to route text-to-image prompts through our Arbitration Engine. Check the Developer settings in your Profile for your API Key!`;
            }
            else {
                botReply = `I'm analyzing your request. Since I am in Demo Mode, I recommend checking the "Understanding Bias" articles on the left, or trying the Engine on the Dashboard!`;
            }

            setChatMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
            setIsBotTyping(false);
        }, 1200);
    };

    const handleGuidedAction = (actionText) => {
        handleChatSubmit(null, actionText);
    };

    // --- CONTRIBUTION FORM LOGIC ---
    const handleReportSubmit = async (e) => {
        e.preventDefault();
        setReportStatus('submitting');
        
        try {
            const userEmailToSave = activeUser?.email || "demo@user.com";
            const response = await fetch(`${API_URL}/api/tickets`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userEmail: userEmailToSave,
                    issueType: formData.issueType,
                    description: formData.description,
                    suggestion: formData.suggestion
                })
            });

            if (response.ok) {
                setReportStatus('success');
                setFormData({ issueType: 'Historical Inaccuracy', description: '', suggestion: '' });
            } else {
                setReportStatus('error');
            }
        } catch (error) {
            console.error(error);
            setReportStatus('error');
        } finally {
            setTimeout(() => setReportStatus('idle'), 3000);
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div className="help-container">
            <header className="help-header">
                <h1 className="dash-title">Community & Support Hub</h1>
                <p className="muted-text">Improve AI. Contribute to Culture. Get Help Instantly.</p>
            </header>

            <div className="help-grid">
                {/* ================= LEFT: HELP TOPICS ================= */}
                <motion.aside variants={fadeInUp} initial="hidden" animate="visible" className="help-panel glass-card border-blue">
                    <h2 className="panel-title">📚 Knowledge Base</h2>

                    <input
                        type="text"
                        className="input-modern mb-1"
                        placeholder="Search help articles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <div className="topic-group">
                        <h3 className="topic-header">📘 Getting Started</h3>
                        <ul className="topic-list">
                            <li>How to use the dashboard</li>
                            <li>Your first enriched prompt</li>
                        </ul>
                    </div>

                    <div className="topic-group">
                        <h3 className="topic-header text-red">🧠 Understanding Bias</h3>
                        <ul className="topic-list">
                            <li>What is representational bias?</li>
                            <li>Why AI gets history wrong</li>
                        </ul>
                    </div>

                    <div className="topic-group">
                        <h3 className="topic-header text-green">⚙️ Features Guide</h3>
                        <ul className="topic-list">
                            <li>Reading Context Cards</li>
                            <li>Using the API</li>
                        </ul>
                    </div>
                </motion.aside>

                {/* ================= CENTER: WEAVEBOT CHAT ================= */}
                <motion.main variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="help-panel glass-card chat-panel">
                    <div className="chat-header">
                        <div className="bot-avatar">🤖</div>
                        <div>
                            <h2 className="panel-title" style={{ marginBottom: 0 }}>WeaveBot</h2>
                            <span className="bot-status">🟢 Online | Heritage Assistant</span>
                        </div>
                    </div>

                    <div className="chat-window">
                        {chatMessages.map((msg, idx) => (
                            <div key={idx} className={`chat-bubble-wrapper ${msg.sender === 'user' ? 'user' : 'bot'}`}>
                                <div className={`chat-bubble ${msg.sender === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isBotTyping && (
                            <div className="chat-bubble-wrapper bot">
                                <div className="chat-bubble bubble-bot typing-indicator">
                                    <span>.</span><span>.</span><span>.</span>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    <div className="guided-actions">
                        <button onClick={() => handleGuidedAction("Explain bias")} className="btn-guided">Explain bias</button>
                        <button onClick={() => handleGuidedAction("Ancient king")} className="btn-guided">"Ancient king"</button>
                        <button onClick={() => handleGuidedAction("How to use API?")} className="btn-guided">API Help</button>
                    </div>

                    <form onSubmit={handleChatSubmit} className="chat-input-area">
                        <input
                            type="text"
                            className="input-modern chat-input"
                            placeholder="Ask WeaveBot anything..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                        />
                        <button type="submit" className="btn-send" disabled={!chatInput.trim() || isBotTyping}>
                            📤
                        </button>
                    </form>
                </motion.main>

                {/* ================= RIGHT: COMMUNITY CONTRIBUTION ================= */}
                <motion.aside variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="help-panel glass-card border-green">
                    <h2 className="panel-title text-green">🌍 Help Us Improve</h2>
                    <p className="muted-text mb-1" style={{ fontSize: '0.9rem' }}>
                        AI learns from us. Report inaccuracies to help build a better cultural dataset.
                    </p>

                    <form onSubmit={handleReportSubmit} className="report-form">
                        <div className="form-group">
                            <label>Issue Type</label>
                            <select 
                                className="input-modern"
                                value={formData.issueType}
                                onChange={(e) => setFormData({...formData, issueType: e.target.value})}
                            >
                                <option>Historical Inaccuracy</option>
                                <option>Cultural Stereotype</option>
                                <option>Anachronistic Clothing</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Description of Issue</label>
                            <textarea
                                className="input-modern"
                                rows="3"
                                placeholder="E.g., AI generated a European castle for an Aztec prompt..."
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                            />
                        </div>

                        <div className="form-group">
                            <label>Suggested Correction (Optional)</label>
                            <textarea
                                className="input-modern"
                                rows="2"
                                placeholder="E.g., It should be the Templo Mayor..."
                                value={formData.suggestion}
                                onChange={(e) => setFormData({...formData, suggestion: e.target.value})}
                            />
                        </div>

                        <button
                            type="submit"
                            className={`btn-modern btn-full ${reportStatus === 'success' ? 'bg-green' : 'bg-red'}`}
                            disabled={reportStatus !== 'idle'}
                            style={{ backgroundColor: reportStatus === 'success' ? '#10b981' : '#ef4444' }}
                        >
                            {reportStatus === 'idle' ? '🚨 Report Bias & Submit' : reportStatus === 'submitting' ? 'Uploading...' : '✅ Successfully Submitted!'}
                        </button>
                    </form>

                    <div className="rate-output mt-2">
                        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#cbd5e1' }}>⭐ Rate Engine Accuracy</h3>
                        <div className="stars" style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer', fontSize: '1.5rem' }}>
                            <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span style={{ opacity: 0.3 }}>⭐</span>
                        </div>
                    </div>
                </motion.aside>

            </div>

            <style>{`
        .help-container { background-color: #020617; color: #f8fafc; min-height: calc(100vh - 75px); padding: 2rem; font-family: 'Inter', system-ui, sans-serif; }
        .help-header { margin-bottom: 2rem; text-align: center; }
        .dash-title { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
        .muted-text { color: #94a3b8; }
        .mb-1 { margin-bottom: 1rem; } .mt-2 { margin-top: 2rem; }
        
        .help-grid { display: grid; grid-template-columns: 1fr 1.5fr 1fr; gap: 1.5rem; height: calc(100vh - 200px); min-height: 600px; }
        @media (max-width: 1024px) { .help-grid { grid-template-columns: 1fr; height: auto; } }

        .help-panel { display: flex; flex-direction: column; overflow: hidden; }
        .glass-card { background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 1.5rem; backdrop-filter: blur(12px); box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5); }
        .panel-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 1px; color: #cbd5e1; }
        
        .border-blue { border-top: 4px solid #3b82f6; }
        .border-green { border-top: 4px solid #10b981; }
        .text-blue { color: #60a5fa !important; }
        .text-green { color: #34d399 !important; }
        .text-red { color: #f87171 !important; }

        /* Left: Topics */
        .topic-group { margin-bottom: 1.5rem; }
        .topic-header { font-size: 1rem; margin-bottom: 0.8rem; color: #94a3b8; }
        .topic-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .topic-list li { padding: 0.5rem 0.8rem; background: rgba(255,255,255,0.03); border-radius: 6px; cursor: pointer; font-size: 0.9rem; transition: 0.2s; border-left: 2px solid transparent; }
        .topic-list li:hover { background: rgba(255,255,255,0.1); border-left: 2px solid #4f46e5; color: white; }

        /* Center: Chatbot */
        .chat-panel { padding: 0; border: 1px solid #334155; }
        .chat-header { padding: 1.5rem; background: rgba(2, 6, 23, 0.8); border-bottom: 1px solid #1e293b; display: flex; align-items: center; gap: 1rem; }
        .bot-avatar { font-size: 2.5rem; background: #1e293b; padding: 0.5rem; border-radius: 50%; box-shadow: 0 0 15px rgba(59, 130, 246, 0.3); }
        .bot-status { font-size: 0.8rem; color: #10b981; font-weight: 600; }
        
        .chat-window { flex: 1; padding: 1.5rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; background: rgba(15, 23, 42, 0.3); }
        .chat-bubble-wrapper { display: flex; width: 100%; }
        .chat-bubble-wrapper.user { justify-content: flex-end; }
        .chat-bubble-wrapper.bot { justify-content: flex-start; }
        
        .chat-bubble { max-width: 80%; padding: 0.8rem 1.2rem; border-radius: 16px; font-size: 0.95rem; line-height: 1.5; }
        .bubble-user { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); color: white; border-bottom-right-radius: 4px; box-shadow: 0 4px 10px rgba(79, 70, 229, 0.2); }
        .bubble-bot { background: #1e293b; color: #e2e8f0; border-bottom-left-radius: 4px; border: 1px solid #334155; }
        
        .typing-indicator span { animation: blink 1.4s infinite both; font-size: 1.5rem; line-height: 0.5; display: inline-block; }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink { 0% { opacity: 0.2; } 20% { opacity: 1; } 100% { opacity: 0.2; } }

        .guided-actions { padding: 0.8rem 1.5rem; display: flex; gap: 0.5rem; overflow-x: auto; border-top: 1px solid #1e293b; background: rgba(2, 6, 23, 0.5); }
        .btn-guided { white-space: nowrap; padding: 0.4rem 0.8rem; border-radius: 12px; font-size: 0.8rem; background: transparent; border: 1px solid #4f46e5; color: #818cf8; cursor: pointer; transition: 0.2s; }
        .btn-guided:hover { background: rgba(79, 70, 229, 0.2); }

        .chat-input-area { padding: 1rem 1.5rem; background: rgba(2, 6, 23, 0.8); display: flex; gap: 0.8rem; }
        .chat-input { flex: 1; }
        .btn-send { background: #4f46e5; color: white; border: none; width: 45px; height: 45px; border-radius: 10px; font-size: 1.2rem; cursor: pointer; transition: 0.2s; display: flex; align-items: center; justify-content: center; }
        .btn-send:hover:not(:disabled) { background: #4338ca; transform: scale(1.05); }
        .btn-send:disabled { opacity: 0.5; cursor: not-allowed; }

        /* Right: Form */
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.2rem; }
        .form-group label { color: #cbd5e1; font-size: 0.9rem; font-weight: 500; }
        .input-modern { width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid #334155; color: white; background: rgba(2, 6, 23, 0.5); outline: none; font-family: inherit; }
        .input-modern:focus { border-color: #4f46e5; }
        textarea.input-modern { resize: vertical; }
        .btn-modern { padding: 0.9rem; border-radius: 8px; font-weight: 600; cursor: pointer; border: none; color: white; transition: 0.3s; }
        .btn-full { width: 100%; }
        
      `}</style>
        </div>
    );
};

export default Help;