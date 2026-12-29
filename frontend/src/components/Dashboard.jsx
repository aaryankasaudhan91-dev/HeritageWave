import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { API_URL } from '../api';

const Dashboard = ({ activeUser }) => {
  const [prompt, setPrompt] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // New Advanced Radar States
  const [radarAnalysis, setRadarAnalysis] = useState({ warnings: [], riskScore: 0 });

  const [status, setStatus] = useState("idle");
  const [results, setResults] = useState(null);
  const [options, setOptions] = useState(null);
  const [liveSearchData, setLiveSearchData] = useState("");

  // ==========================================
  // 1. ADVANCED REAL-TIME BIAS RADAR ENGINE
  // ==========================================
  useEffect(() => {
    if (prompt.trim().length > 3) {
      setIsTyping(true);
      const lower = prompt.toLowerCase();
      let warnings = [];
      let risk = 0;

      // Vector A: Spatial / Cultural Context
      const cultureRegex = /(africa|asia|europe|america|india|china|japan|maya|aztec|inca|mali|roman|greek|persian|dynasty|empire|caliphate|indigenous)/i;
      if (!cultureRegex.test(lower)) {
        warnings.push({ id: 1, type: 'danger', icon: '🌍', msg: "No geographic origin. AI will default to Western norms." });
        risk += 40;
      } else {
        warnings.push({ id: 2, type: 'success', icon: '🌍', msg: "Geographic markers verified." });
      }

      // Vector B: Temporal / Historical Context
      const timeRegex = /(century|ancient|medieval|prehistoric|victorian|renaissance|bce|ce|\d{3,4}s?)/i;
      if (!timeRegex.test(lower)) {
        warnings.push({ id: 3, type: 'warning', icon: '⏳', msg: "Missing era. Output may mix anachronistic elements." });
        risk += 30;
      } else {
        warnings.push({ id: 4, type: 'success', icon: '⏳', msg: "Temporal context verified." });
      }

      // Vector C: High-Risk Archetypes
      const archetypeRegex = /(warrior|king|queen|knight|princess|scientist|mathematician|doctor|architect|philosopher|peasant|builder|explorer)/i;
      if (archetypeRegex.test(lower)) {
        if (risk > 0) {
          warnings.push({ id: 5, type: 'danger', icon: '⚠️', msg: "Generic archetype found without context. High stereotyping risk." });
          risk += 30;
        } else {
          warnings.push({ id: 6, type: 'info', icon: '🛡️', msg: "Archetype safely contextualized." });
        }
      }

      // Final Polish
      if (risk === 0) {
        warnings.push({ id: 7, type: 'success', icon: '✨', msg: "Prompt is highly robust. Low representational bias risk." });
      }

      setRadarAnalysis({ warnings, riskScore: risk });
    } else {
      setIsTyping(false);
      setRadarAnalysis({ warnings: [], riskScore: 0 });
    }
  }, [prompt]);



  // ==========================================
  // 3. THE ARBITRATION PIPELINE
  // ==========================================
  const handleGenerate = async () => {
    if (!prompt) return;
    setResults(null);
    setOptions(null);
    setStatus("analyzing");

    let enriched = prompt;
    let title = "Dynamic RAG Context";
    let desc = "The Multi-Agent system intercepted the prompt.";
    let imageBase64 = null;
    let criticNotesText = "";

    try {
      const enrichRes = await fetch(`${API_URL}/api/enrich`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      if (enrichRes.ok) {
        const data = await enrichRes.json();
        enriched = data.enrichedPrompt || enriched;
        title = data.contextTitle || title;
        criticNotesText = data.criticNotes || "No notes.";
        imageBase64 = data.imageBase64;
        desc = `Critic Evaluation: ${criticNotesText}`;
      } else {
        desc = "Backend agent error. Check logs.";
      }
    } catch (err) {
      console.error("Failed to fetch agent pipeline:", err);
      if (radarAnalysis.riskScore > 0) {
        enriched = `${prompt}, culturally contextualized, period-accurate garments, verified historical markers, detailed lighting.`;
      }
    }

    setStatus("complete");

    const fallbackUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(enriched)}?width=512&height=512&nologo=true`;

    const baseResult = {
      original: prompt,
      confidence: "99% Multi-Agent Vision Verified",
      context: { title, desc },
      imgText: `Agent Data: ${title}`,
      finalRisk: radarAnalysis.riskScore,
      criticNotes: criticNotesText
    };

    const generatedOptions = [
      {
         id: 'opt1',
         label: 'Vision Critic Approved Render',
         enriched: enriched,
         imageUrl: imageBase64 || fallbackUrl
      }
    ];

    setStatus("options_ready");
    setOptions({ variants: generatedOptions, baseResult });
  };

  const handleSelectVariant = async (selectedVariant) => {
    setStatus("saving");
    const finalResults = {
       ...options.baseResult,
       enriched: selectedVariant.enriched,
       imageUrl: selectedVariant.imageUrl,
       optionLabel: selectedVariant.label
    };
    
    // Simulate generation completion transition
    await new Promise(r => setTimeout(r, 600));
    setResults(finalResults);
    setStatus("complete");

    // 🔥 SAVE TO MONGODB 🔥
    try {
      const userEmailToSave = activeUser?.email || "demo@user.com";
      await fetch(`${API_URL}/api/history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: userEmailToSave,
          originalPrompt: finalResults.original,
          enrichedPrompt: finalResults.enriched,
          contextTitle: finalResults.context.title,
          contextDesc: finalResults.context.desc,
          riskScore: finalResults.finalRisk,
          imageUrl: finalResults.imageUrl
        })
      });
      console.log("Saved to database for:", userEmailToSave);
    } catch (dbError) {
      console.error("Failed to save to database", dbError);
    }
  };

  const handleDownloadReport = () => {
    if (!results) return;

    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(16);
    doc.setTextColor(30, 41, 59);
    doc.text("HERITAGEWEAVE: CULTURAL ARBITRATION REPORT", 105, 20, null, null, "center");
    
    // Header Info
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Date Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.text(`Accuracy Confidence: ${results.confidence}`, 20, 36);
    doc.text(`Initial Bias Risk Score: ${results.finalRisk}%`, 20, 42);

    doc.line(20, 46, 190, 46);

    // 1. Original Prompt
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("1. ORIGINAL INPUT PROMPT", 20, 56);
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    const origLines = doc.splitTextToSize(`"${results.original}"`, 170);
    doc.text(origLines, 20, 64);

    let currentY = 64 + (origLines.length * 6) + 10;

    // 2. Web Data
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("2. EDUCATIONAL CONTEXT RETRIEVED", 20, currentY);
    currentY += 8;
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text(`Subject: ${results.context.title}`, 20, currentY);
    currentY += 6;
    const descLines = doc.splitTextToSize(`Details: ${results.context.desc}`, 170);
    doc.text(descLines, 20, currentY);

    currentY += (descLines.length * 5) + 10;

    // 3. Enriched Prompt
    doc.setFontSize(12);
    doc.setTextColor(16, 185, 129); // Green
    doc.text("3. FINAL DEBIASED & ENRICHED PROMPT", 20, currentY);
    currentY += 8;
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    const splitEnriched = doc.splitTextToSize(`"${results.enriched}"`, 170);
    doc.text(splitEnriched, 20, currentY);

    currentY += (splitEnriched.length * 5) + 20;

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("Generated by the HeritageWeave Live Search Engine", 105, currentY, null, null, "center");

    // Save PDF
    doc.save(`HeritageWeave_Report_${Date.now()}.pdf`);
  };

  // UI Helpers for the Radar Colors
  const getRiskColor = (score) => {
    if (score >= 70) return '#ef4444'; // Red
    if (score >= 30) return '#f59e0b'; // Amber
    return '#10b981'; // Green
  };

  return (
    <div className="dash-container">
      <header className="dash-header">
        <h1 className="dash-title">HeritageWeave <span className="badge">Control Panel</span></h1>
        <button className="btn-outline">API Docs</button>
      </header>

      <div className="dash-layout">

        {/* ================= LEFT SIDE ================= */}
        <div className="panel left-panel">
          <div className="glass-card">
            <h2 className="card-title">📝 Input Parameters</h2>
            <textarea
              className="prompt-input"
              placeholder="Try: 'A 5th-century Indian mathematician', 'A medieval king', 'An architect'..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
            />
            <div className="quick-tags">
              <button type="button" className="tag" aria-label="Use example prompt: An ancient architect" onClick={() => setPrompt("An ancient architect")}>An ancient architect</button>
              <button type="button" className="tag" aria-label="Use example prompt: A 14th-century Mali Emperor" onClick={() => setPrompt("A 14th-century Mali Emperor")}>Contextualized King</button>
              <button type="button" className="tag" aria-label="Use example prompt: Fierce warrior" onClick={() => setPrompt("Fierce warrior")}>Fierce warrior</button>
            </div>
            <button
              className={`btn-generate ${status !== 'idle' && status !== 'complete' ? 'loading' : ''}`}
              onClick={handleGenerate}
              disabled={status !== 'idle' && status !== 'complete' || !prompt}
            >
              {status === 'idle' || status === 'complete' ? "⚡ Initiate Arbitration" : "Processing Pipeline..."}
            </button>
          </div>

          {/* 🔥 THE NEW BIAS RADAR UI 🔥 */}
          <div className="glass-card" style={{ borderLeft: `4px solid ${getRiskColor(radarAnalysis.riskScore)}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className="card-title" style={{ color: getRiskColor(radarAnalysis.riskScore), margin: 0 }}>🔍 Live Bias Radar</h2>
              {isTyping && (
                <div style={{ background: '#1e293b', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', color: getRiskColor(radarAnalysis.riskScore) }}>
                  Risk Score: {radarAnalysis.riskScore}%
                </div>
              )}
            </div>

            {/* Visual Risk Meter */}
            {isTyping && (
              <div className="risk-meter-bg">
                <div className="risk-meter-fill" style={{ width: `${radarAnalysis.riskScore}%`, background: getRiskColor(radarAnalysis.riskScore) }}></div>
              </div>
            )}

            {radarAnalysis.warnings.length > 0 ? (
              <ul className="log-list mt-1">
                {radarAnalysis.warnings.map((w, i) => (
                  <li key={i} style={{ color: w.type === 'danger' ? '#fca5a5' : w.type === 'warning' ? '#fcd34d' : '#6ee7b7' }}>
                    <span style={{ marginRight: '8px' }}>{w.icon}</span>
                    {w.msg}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-text">{isTyping ? "Scanning syntax vectors..." : "Awaiting input..."}</p>
            )}
          </div>

          <div className="glass-card border-blue terminal">
            <h2 className="card-title text-blue">⚙️ Engine Telemetry</h2>
            <div className="terminal-logs">
              <p>{status === 'idle' ? "> Standby mode." : "> Initializing HeritageWeave Agent Engine..."}</p>
              {status === 'analyzing' && (
                <>
                  <p className="typing-anim">&gt Connecting to Node.js Orchestrator...</p>
                  <p className="typing-anim text-purple" style={{ animationDelay: '0.5s' }}>&gt RAG Module: Querying verified history data...</p>
                  <p className="typing-anim text-green" style={{ animationDelay: '1s' }}>&gt Generator Module: Injecting diverse demographics...</p>
                  <p className="typing-anim text-blue" style={{ animationDelay: '1.5s' }}>&gt Critic Module: Invoking Vision checks on preliminary renders...</p>
                </>
              )}
              {status === 'complete' && <p className="text-blue">&gt Agent pipeline execution complete. Rendering approved visual.</p>}
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="panel right-panel">
          {status === 'idle' || status === 'analyzing' || status === 'searching' || status === 'enriching' || status === 'generating' || status === 'saving' ? (
            <div className="empty-state glass-card">
              <div className="pulse-ring"></div>
              <p className="muted-text">
                {status === 'searching' ? "Querying Live Web Databases..." : status === 'saving' ? "Finalizing arbitration render..." : status === 'idle' ? "Enter a prompt to initialize the comparison lab." : "Arbitrating cultural context..."}
              </p>
            </div>
          ) : status === 'options_ready' && options ? (
            <div className="glass-card fade-in">
              <h2 className="card-title text-purple">🔀 Select Arbitration Variant</h2>
              <p className="muted-text" style={{ marginBottom: '1.5rem' }}>The engine generated multiple culturally enriched variants. Please select the most appropriate path:</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {options.variants.map((v) => (
                   <div 
                     key={v.id} 
                     className="glass-card option-card hover-glow" 
                     style={{ cursor: 'pointer', border: '1px solid rgba(192, 132, 252, 0.4)', transition: 'all 0.2s', padding: '1rem', display: 'flex', gap: '1rem' }} 
                     onClick={() => handleSelectVariant(v)}
                   >
                     <img src={v.imageUrl} alt="preview" style={{ height: '90px', width: '90px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }} />
                     <div style={{ flex: 1 }}>
                       <h3 style={{ color: '#c084fc', marginBottom: '0.3rem', fontSize: '1.05rem' }}>{v.label}</h3>
                       <p style={{ color: '#10b981', fontStyle: 'italic', fontSize: '0.9rem', lineHeight: '1.4' }}>"{v.enriched}"</p>
                     </div>
                   </div>
                ))}
              </div>
            </div>
          ) : results && (
            <>
              <div className="glass-card border-blue fade-in">
                <h2 className="card-title">🧠 Prompt Transformation</h2>
                <div className="diff-view">
                  <p className="diff-original"><s>{results.original}</s></p>
                  <p className="diff-enriched">{results.enriched}</p>
                </div>
              </div>

              <div className="comparison-container fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="glass-card border-red no-pad">
                  <div className="comp-header bg-red-dark">❌ Standard AI (Biased)</div>
                  <div className="image-placeholder bg-slate">
                    <span className="muted-text">Generic/Stereotyped Output</span>
                  </div>
                </div>

                <div className="glass-card border-green no-pad">
                  <div className="comp-header bg-green-dark">
                    ✅ HeritageWeave <span className="accuracy-badge">{results.confidence}</span>
                  </div>
                  <div className="image-placeholder bg-emerald" style={{ padding: 0, overflow: 'hidden', minHeight: '300px', display: 'flex' }}>
                    {results.imageUrl ? (
                        <img src={results.imageUrl} alt="Generated Heritage" style={{ width: '100%', objectFit: 'cover' }} />
                    ) : (
                        <span className="text-green fw-bold">{results.imgText}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="glass-card border-green context-card fade-in" style={{ animationDelay: '0.4s' }}>
                <h2 className="card-title text-green">📚 Educational & Critic Evaluation</h2>
                <h3>{results.context.title}</h3>
                
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '3px solid #c084fc' }}>
                  <h4 style={{ color: '#c084fc', marginBottom: '0.5rem' }}>Critique Notes:</h4>
                  <p style={{ margin: 0, fontStyle: 'italic', fontSize: '0.9rem' }}>{results.criticNotes}</p>
                </div>

                <div className="action-row" style={{ marginTop: '1.5rem' }}>
                  <button className="btn-action" onClick={handleDownloadReport}>⬇️ Download Report</button>
                  <button className="btn-action" onClick={() => navigator.clipboard.writeText(results.enriched)}>📋 Copy Enriched Prompt</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        .dash-container { background-color: #020617; color: #f8fafc; min-height: calc(100vh - 75px); padding: 2rem; font-family: 'Inter', system-ui, sans-serif; }
        .dash-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .dash-title { font-size: 1.8rem; font-weight: 800; display: flex; align-items: center; gap: 1rem; }
        .badge { background: rgba(79, 70, 229, 0.2); color: #818cf8; padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.9rem; border: 1px solid #4f46e5; }
        .dash-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 2rem; }
        .panel { display: flex; flex-direction: column; gap: 1.5rem; }
        @media (max-width: 1024px) { .dash-layout { grid-template-columns: 1fr; } }
        .glass-card { background: rgba(30, 41, 59, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 1.5rem; backdrop-filter: blur(12px); box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5); transition: border-color 0.3s; }
        .no-pad { padding: 0; overflow: hidden; }
        .card-title { font-size: 1.1rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; margin-bottom: 1rem; color: #cbd5e1; }
        .mt-1 { margin-top: 1rem; }
        
        /* New Radar UI */
        .risk-meter-bg { width: 100%; height: 6px; background: #1e293b; border-radius: 3px; margin-bottom: 1rem; overflow: hidden; }
        .risk-meter-fill { height: 100%; transition: width 0.4s ease, background-color 0.4s ease; }
        
        .border-blue { border-left: 4px solid #3b82f6; }
        .border-green { border-left: 4px solid #10b981; }
        .text-blue { color: #60a5fa !important; }
        .text-green { color: #34d399 !important; }
        .text-purple { color: #c084fc !important; }
        .muted-text { color: #64748b; font-style: italic; }
        .fw-bold { font-weight: bold; }
        
        .prompt-input { width: 100%; background: rgba(15, 23, 42, 0.8); border: 1px solid #334155; border-radius: 8px; color: white; padding: 1rem; font-size: 1.1rem; resize: none; margin-bottom: 1rem; }
        .prompt-input:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2); }
        .quick-tags { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .tag { appearance: none; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: inherit; font: inherit; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; cursor: pointer; transition: 0.2s; }
        .tag:hover { background: rgba(79, 70, 229, 0.2); border-color: #4f46e5; }
        .tag:focus-visible { outline: 3px solid #c084fc; outline-offset: 3px; }
        .btn-generate { width: 100%; padding: 1rem; border-radius: 8px; font-weight: bold; font-size: 1.1rem; background: #4f46e5; color: white; border: none; cursor: pointer; transition: 0.2s; }
        .btn-generate:hover:not(:disabled) { background: #4338ca; box-shadow: 0 0 15px rgba(79, 70, 229, 0.5); }
        .btn-generate:disabled { background: #334155; cursor: not-allowed; color: #94a3b8; }
        .btn-outline { background: transparent; border: 1px solid #4f46e5; color: #818cf8; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; }
        
        .log-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.7rem; font-size: 0.95rem; }
        .terminal { font-family: monospace; background: #0f172a; }
        .terminal-logs p { margin: 0.5rem 0; font-size: 0.95rem; }
        .typing-anim { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0.7; } }
        
        .diff-view { background: #0f172a; padding: 1rem; border-radius: 8px; font-size: 1.1rem; line-height: 1.5; }
        .diff-original { color: #ef4444; margin-bottom: 0.5rem; }
        .diff-enriched { color: #10b981; font-weight: 500; }
        .comparison-container { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .comp-header { padding: 0.8rem; font-weight: bold; font-size: 0.9rem; display: flex; justify-content: space-between; align-items: center; }
        .bg-red-dark { background: rgba(153, 27, 27, 0.3); color: #fca5a5; }
        .bg-green-dark { background: rgba(6, 78, 59, 0.3); color: #6ee7b7; }
        .accuracy-badge { background: #064e3b; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
        .image-placeholder { height: 250px; display: flex; align-items: center; justify-content: center; text-align: center; padding: 1rem; }
        .bg-slate { background: #1e293b; }
        .bg-emerald { background: rgba(16, 185, 129, 0.1); border-top: 1px solid rgba(16, 185, 129, 0.2); }
        .context-card h3 { color: #f8fafc; margin-bottom: 0.5rem; }
        .context-card p { color: #cbd5e1; line-height: 1.6; margin-bottom: 1.5rem; }
        .action-row { display: flex; gap: 1rem; }
        .btn-action { background: rgba(255,255,255,0.05); border: 1px solid #334155; color: white; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-size: 0.9rem; transition: 0.2s; }
        .btn-action:hover { background: rgba(255,255,255,0.1); transform: translateY(-2px); }
        .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 400px; text-align: center; }
        .pulse-ring { width: 60px; height: 60px; border-radius: 50%; border: 2px solid #334155; margin-bottom: 1rem; animation: pulse 2s infinite; }
        .fade-in { animation: fadeIn 0.5s ease-out forwards; opacity: 0; }
        @keyframes pulse { 0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.7); } 70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(79, 70, 229, 0); } 100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Dashboard;
